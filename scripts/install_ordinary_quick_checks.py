from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = {"100以内数的认识.html", "11到20的认识.html", "万以内数的认识.html", "位置.html", "公顷和平方千米.html", "图形的运动二.html", "数据收集整理.html", "表内乘法一.html", "表内乘法二.html", "认识图形一.html", "认识钟表.html"}
TAG = '<script src="../assets/ordinary-quick-check.js"></script>'

changed = 0
for name in FILES:
    path = ROOT / "小学" / name
    raw = path.read_text(encoding="utf-8", errors="ignore")
    if TAG not in raw:
        path.write_text(raw.replace("</body>", TAG + "\n</body>", 1), encoding="utf-8", newline="")
        changed += 1
print(f"installed={changed}")
