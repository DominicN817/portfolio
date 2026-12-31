# Portfolio

Plain HTML pages published with GitHub Pages. Pushing to `main` updates the live site.

- `index.html` is the home page. Each project has its own page.
- `assets/site.css` holds the styling for every page. Colours are listed at the top.
- `assets/drive.js` turns the cycloidal drive on the actuator page.
- `assets/sections.js` marks the section being read in the left column.
- `assets/images` holds the original pictures. The pages load smaller copies from `assets/web`.
- `assets/share` holds the preview pictures shown when a link is shared.

To add or change a picture, put it in `assets/images`, then run:

    pip install pillow
    python tools/optimize-images.py

To add a project:

1. Copy an existing project page and change its content.
2. Copy one of the `<article class="tile">` blocks in `index.html`.
3. Add the project's name to the `rail-projects` list in every page.
4. Add a line for it under "Pointing at a name" in `assets/site.css`.
