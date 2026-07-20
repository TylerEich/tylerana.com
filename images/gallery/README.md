# Gallery photos

## Workflow

1. Drop your photographer's originals into `originals/` (gitignored — the big
   files never get committed).
2. Run `npm run photos`. It generates:
   - `thumbs/` — 800px-wide versions for the grid
   - `full/` — 1800px versions for the lightbox
     and prints a paste-ready `<button>` block for every photo.
3. Paste the blocks into the `#gallery` section of `index.html`, in the order
   of the day, and write a short `alt` text for each.
4. Commit `thumbs/` and `full/` along with `index.html`.

## Tips

- Add class `gallery-feature` to 2–3 favorites (first look, vows, the exit) to
  display them full-width, breaking the masonry grid. Landscape shots work best
  as features — a portrait at full width gets very tall.
- Optional: add `data-caption-en` / `data-caption-pt` on a button for a caption
  shown in the lightbox.
- `width`/`height` must be the thumb's real pixel size (the script prints the
  right values) — the masonry uses them to balance columns before images load.
- Until real photos are added, the example entries show a soft placeholder tile.
