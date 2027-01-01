"""Run the R04 fictional exercises and a controlled regression, offline."""
import json
import subprocess
import sys
from pathlib import Path

LESSONS = json.loads(
    (Path(__file__).resolve().parent.parent / "content/academy-lessons.json")
    .read_text(encoding="utf-8")
)


def example(slug):
    lesson = next(item for item in LESSONS if item["slug"] == slug)
    code = next(section["code"] for section in lesson["sections"] if "code" in section)
    assert code["language"] == "python"
    return code["text"]


def run(code):
    return subprocess.run(
        [sys.executable, "-c", code], capture_output=True, text=True,
        timeout=15, check=False,
    )


sql = run(example("sql-relaciones-y-calidad"))
assert sql.returncode == 0, sql.stderr
assert sql.stdout.strip().splitlines() == [
    "[(1, 2), (2, 1), (3, 0)]", "(3, 2)"
], sql.stdout
print("SQL: teams with no tickets, reconciliation and duplicate joins checked.")

ci = example("automatizacion-ci-regresiones")
good = run(ci)
assert good.returncode == 0 and "Ran 2 tests" in good.stderr
before = ci.index("    if type(value)")
after = ci.index("\n\nclass DurationTests")
bad = run(ci[:before] + "    return value or 0" + ci[after:])
assert bad.returncode != 0 and "FAILED" in bad.stderr
print("CI: positive example passes; deliberate null-to-zero regression fails.")
