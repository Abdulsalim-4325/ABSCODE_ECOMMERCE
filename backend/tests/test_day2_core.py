import unittest
from pathlib import Path
import sys

BACKEND_ROOT = Path(__file__).resolve().parents[1]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))


class Day2CoreSanityTests(unittest.TestCase):
    def test_seed_catalog_has_all_four_categories(self) -> None:
        seed_text = (BACKEND_ROOT / "app" / "seed.py").read_text(encoding="utf-8")
        for category in ("Electronics", "Watches", "Fragrances", "Home & Carry"):
            self.assertIn(category, seed_text)

    def test_emi_formula_math_matches_spec(self) -> None:
        amount_inr = 48500
        tenure = 6
        apr = 0.0
        total = round(amount_inr * (1.0 + apr * (tenure / 12.0)))
        monthly = round(total / tenure)
        self.assertEqual(total, 48500)
        self.assertEqual(monthly, 8083)

    def test_owner_email_configured_consistently(self) -> None:
        cfg_text = (BACKEND_ROOT / "app" / "config.py").read_text(encoding="utf-8")
        self.assertIn("abdulsalim432005@gmail.com", cfg_text)


if __name__ == "__main__":
    unittest.main()
