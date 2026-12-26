#!/bin/sh
# Replaces photos with WebP versions: the same picture, usually far smaller.
# A photo that wouldn't get smaller is left alone. Update the import's extension for the ones it lists.
#   scripts/to-webp.sh src/assets/images/Cars/Small/2027.jpg [more files...]
#   QUALITY=75 scripts/to-webp.sh photo.jpg    (big grainy photos that stay over ~600 KB at 85)
#   LOSSLESS=1 scripts/to-webp.sh logo.png     (logos and line art: pixel-perfect)
# Needs cwebp: brew install webp
set -e
for file in "$@"; do
    out="${file%.*}.webp"
    # 2560px is enough for a full-screen photo; smaller photos keep their size.
    width=$(sips -g pixelWidth "$file" | awk '/pixelWidth/ { print $2 }')
    resize=""
    if [ "$width" -gt 2560 ]; then resize="-resize 2560 0"; fi
    cwebp -quiet -m 6 -metadata icc ${LOSSLESS:+-lossless} -q "${QUALITY:-85}" $resize "$file" -o "$out"
    if [ "$(stat -f %z "$out")" -lt "$(stat -f %z "$file")" ]; then
        rm "$file"
        echo "$out"
    else
        rm "$out"
        echo "kept $file (WebP was bigger)"
    fi
done
