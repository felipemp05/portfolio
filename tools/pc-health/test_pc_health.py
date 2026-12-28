import importlib.util
from pathlib import Path
import unittest
from unittest.mock import patch

MODULE = Path(__file__).resolve().parents[2] / "public/tools/pc-health.py"
spec = importlib.util.spec_from_file_location("pc_health", MODULE)
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)

class TestPCHealth(unittest.TestCase):
    def test_percent(self):
        self.assertEqual(tool.percent(1,4),25.0)
        for used,total in ((1,0),(-1,1),(2,1)):
            with self.assertRaises(ValueError): tool.percent(used,total)
    def test_cpu_delta(self):
        self.assertEqual(tool.cpu_delta((100,200),(160,300)),40.0)
        with self.assertRaises(ValueError): tool.cpu_delta((100,200),(100,200))
    def test_snapshot_linux(self):
        with patch.object(tool.platform,"system",return_value="Linux"), patch.object(tool,"linux_cpu",side_effect=[(100,200),(160,300)]), patch.object(tool,"linux_memory",return_value=55.8), patch.object(tool.shutil,"disk_usage",return_value=type("Disk",(),{"used":900,"total":1000})()), patch.object(tool.time,"sleep"):
            self.assertEqual(tool.snapshot(),{"schema":"pc-health/1","cpuPercent":40.0,"memoryPercent":55.8,"diskPercent":90.0})
    def test_snapshot_windows_routing(self):
        with patch.object(tool.platform,"system",return_value="Windows"), patch.dict(tool.os.environ,{"SystemDrive":"D:"}), patch.object(tool,"windows_cpu",side_effect=[(100,200),(160,300)]), patch.object(tool,"windows_memory",return_value=55.8), patch.object(tool.shutil,"disk_usage",return_value=type("Disk",(),{"used":900,"total":1000})()) as disk, patch.object(tool.time,"sleep"):
            self.assertEqual(tool.snapshot(),{"schema":"pc-health/1","cpuPercent":40.0,"memoryPercent":55.8,"diskPercent":90.0})
            disk.assert_called_once_with("D:\\")
    def test_unsupported(self):
        with patch.object(tool.platform,"system",return_value="Darwin"):
            with self.assertRaises(ValueError):tool.snapshot()

if __name__ == "__main__": unittest.main()
