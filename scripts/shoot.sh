#!/usr/bin/env bash
# 批量出 1440×900 截图。
# 用法：先 `npm run preview`（4173），再 `bash scripts/shoot.sh`
set -euo pipefail
CHROME="${CHROME:-$(command -v chromium || command -v chromium-browser || command -v google-chrome)}"
BASE="${BASE:-http://localhost:4173}"
OUT="${OUT:-shots}"
mkdir -p "$OUT"

# 注意 990：headless chromium 的窗口会吃掉约 85px 装饰，990 才等于 900 的视口。
# 出图后统一裁到 1440×900，保证四张图像素级可比。
for route in gallery reagle nova vitals floor; do
  echo "→ ${route}"
  timeout 60 "$CHROME" --headless=old --disable-gpu --hide-scrollbars \
    --window-size=1440,990 --screenshot="${OUT}/${route}.png" "${BASE}/#/${route}" >/dev/null 2>&1
  python3 - "$OUT/${route}.png" <<'PY'
import sys
from PIL import Image
p = sys.argv[1]
Image.open(p).crop((0, 0, 1440, 900)).save(p)
PY
done
echo "done → ${OUT}/"
