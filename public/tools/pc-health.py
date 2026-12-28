#!/usr/bin/env python3
"""PC Health / 0.1.0. One local, read-only diagnostic snapshot."""
from __future__ import annotations

import argparse
import json
import os
import platform
import shutil
import time


def percent(used: int | float, total: int | float) -> float:
    if total <= 0 or used < 0 or used > total:
        raise ValueError("Invalid resource counters")
    return round(100.0 * used / total, 1)


def cpu_delta(before: tuple[int, int], after: tuple[int, int]) -> float:
    idle = after[0] - before[0]
    total = after[1] - before[1]
    return percent(total - idle, total)


def linux_cpu() -> tuple[int, int]:
    with open("/proc/stat", encoding="ascii") as stream:
        fields = stream.readline().split()
    if fields[0] != "cpu":
        raise ValueError("CPU counters unavailable")
    # user, nice, system, idle, iowait, irq, softirq, steal.
    # Guest counters are already included in user/nice.
    counters = list(map(int, fields[1:9]))
    if len(counters) < 4:
        raise ValueError("CPU counters unavailable")
    idle = counters[3] + (counters[4] if len(counters) > 4 else 0)
    return idle, sum(counters)


def linux_memory() -> float:
    with open("/proc/meminfo", encoding="ascii") as stream:
        values = {line.split(":")[0]: int(line.split()[1]) for line in stream
                  if line.startswith(("MemTotal:", "MemAvailable:"))}
    total = values["MemTotal"]
    return percent(total - values["MemAvailable"], total)


def windows_cpu() -> tuple[int, int]:
    import ctypes
    from ctypes import wintypes
    kernel = ctypes.WinDLL("kernel32", use_last_error=True)
    get_times = kernel.GetSystemTimes
    get_times.argtypes = [ctypes.POINTER(wintypes.FILETIME)] * 3
    get_times.restype = wintypes.BOOL
    idle, kernel_time, user = (wintypes.FILETIME() for _ in range(3))
    if not get_times(ctypes.byref(idle), ctypes.byref(kernel_time), ctypes.byref(user)):
        raise OSError("CPU counters unavailable")
    def number(value):
        return (value.dwHighDateTime << 32) | value.dwLowDateTime
    # Windows kernel time includes idle time.
    return number(idle), number(kernel_time) + number(user)


def windows_memory() -> float:
    import ctypes
    from ctypes import wintypes

    class MemoryStatus(ctypes.Structure):
        _fields_ = [
            ("dwLength", wintypes.DWORD), ("dwMemoryLoad", wintypes.DWORD),
            ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
            ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
            ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong),
            ("ullAvailExtendedVirtual", ctypes.c_ulonglong),
        ]

    status = MemoryStatus()
    status.dwLength = ctypes.sizeof(status)
    query = ctypes.WinDLL("kernel32", use_last_error=True).GlobalMemoryStatusEx
    query.argtypes = [ctypes.POINTER(MemoryStatus)]
    query.restype = wintypes.BOOL
    if not query(ctypes.byref(status)):
        raise OSError("Memory counters unavailable")
    return percent(status.ullTotalPhys - status.ullAvailPhys, status.ullTotalPhys)


def snapshot() -> dict:
    system = platform.system()
    if system == "Windows":
        sample_cpu, sample_memory = windows_cpu, windows_memory
        drive = os.environ.get("SystemDrive", "C:")
        if len(drive) != 2 or not drive[0].isascii() or not drive[0].isalpha() or drive[1] != ":":
            raise ValueError("System drive unavailable")
        root = drive + "\\"
    elif system == "Linux":
        sample_cpu, sample_memory, root = linux_cpu, linux_memory, "/"
    else:
        raise ValueError("PC Health supports Windows and Linux")
    before = sample_cpu()
    time.sleep(0.75)
    after = sample_cpu()
    usage = shutil.disk_usage(root)
    return {
        "schema": "pc-health/1",
        "cpuPercent": cpu_delta(before, after),
        "memoryPercent": sample_memory(),
        "diskPercent": percent(usage.used, usage.total),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="Print a portable report instead of text")
    args = parser.parse_args()
    try:
        report = snapshot()
    except (OSError, ValueError, KeyError):
        parser.exit(1, "Unable to read local resource counters. No report was generated.\n")
    if args.json:
        print(json.dumps(report, separators=(",", ":")))
    else:
        print("PC Health 0.1.0 | Local snapshot")
        for label, key in (("CPU", "cpuPercent"), ("Memory", "memoryPercent"), ("System disk", "diskPercent")):
            print(f"{label:13} {report[key]:5.1f}%")
        print("No data was sent or saved. This is not a hardware diagnosis.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
