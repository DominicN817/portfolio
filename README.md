# Portfolio

Plain HTML pages published with GitHub Pages. Pushing to `main` updates the live site.

- `index.html` is the home page. Each project has its own page.
- `assets/site.css` holds the styling for every page. Colours are listed at the top.
- `assets/drive.js` turns the cycloidal drive on the home page.
- `assets/images` holds the original pictures. The pages load smaller copies from `assets/web`.
- `assets/share` holds the preview pictures shown when a link is shared.

To add or change a picture, put it in `assets/images`, then run:

    pip install pillow
    python tools/optimize-images.py

To add a project, copy an existing project page, then copy one of the `<article class="project">` blocks in `index.html`.
