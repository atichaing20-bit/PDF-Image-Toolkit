# PDF & Image Studio (web build)

Built, static version of PDF & Image Studio, served with GitHub Pages.
Everything runs in the browser; files are never uploaded.
The source code is kept in a separate private repository.

`models/bg-removal/` holds the AI background-removal model (IMG.LY, AGPL-3.0), so the site loads it from itself and never calls a third-party CDN.
