#!/usr/bin/env bash
set -euo pipefail

root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
public="$root/apps/web/public"

if ! command -v magick >/dev/null 2>&1; then
  echo "ImageMagick 7 (magick) is required to optimize images." >&2
  exit 1
fi

# Preserve source PNGs; regenerate only the optimized copies served by the site.
for width in 400 640 960 1200; do
  magick "$public/images/me/young_me.png" \
    -auto-orient -colorspace sRGB -resize "${width}x>" -strip \
    -quality 80 -define webp:method=6 \
    "$public/images/me/young_me-${width}.webp"
done

# Lossless WebP preserves fine text and UI details in project screenshots.
for source in "$public"/images/work/*/*.png; do
  magick "$source" -strip \
    -define webp:lossless=true -define webp:method=6 \
    "${source%.png}.webp"
done

# JPEG is widely supported by social-card crawlers. Preserve OG dimensions.
magick "$public/images/me/cover.png" \
  -auto-orient -colorspace sRGB -background white -alpha remove -alpha off \
  -strip -sampling-factor 4:4:4 -interlace Plane -quality 85 \
  "$public/images/me/cover.jpg"

magick "$public/logo-with-bg.png" \
  -colorspace sRGB -resize 32x32 -strip \
  -define png:compression-level=9 \
  "$public/favicon.png"

echo "Optimized hero images, project screenshots, social card, and favicon."
