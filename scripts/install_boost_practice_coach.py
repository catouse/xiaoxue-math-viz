from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
TAG = '<script src="../assets/boost-practice-coach.js"></script>'


def main() -> None:
    changed = 0
    for path in sorted((ROOT / "拔高区").glob("*.html")):
        if path.name == "大厅.html":
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        if TAG in text:
            continue
        text = text.replace("</body>", f"{TAG}\n</body>", 1)
        path.write_text(text, encoding="utf-8", newline="")
        changed += 1
    print(f"installed={changed}")


if __name__ == "__main__":
    main()
