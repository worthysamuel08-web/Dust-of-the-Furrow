# Bean-head 2.5D test still

A separate look from the black-silhouette film: flat characters in an inked 3D world, 1080x1920.

    node bean-head/render-still.mjs out/bean-head-still.png

- `vendor/rick.js`: the characters, copied **unmodified** from the Ricks Clips Style Kit (MIT, see `vendor/LICENSE`). Do not redraw them; choose outfits, faces and poses through its options.
- `scene.js`: the set, lights, camera and cast. `textures.js`: painted textures. `post.js`: ink lines, then blur.
- Needs `npm install` and Playwright with Chromium.
