# Shreyas Vaidyanath — Portfolio (`shreyas1701.github.io`)

Personal engineering portfolio, blog, and kitchen notes for **Shreyas Vaidyanath** (`@shreyas1701` / `tumultuous_shreyas`).

## Architecture & Tech Stack
- **Static GitHub Pages setup:** Semantic HTML5, CSS3 custom properties (Light + Dark mode), and Vanilla JS with zero build pipeline or runtime dependencies.
- **Preserved Legacy History:** The pre-rebuild 2018–2020 Jekyll Now site is preserved locally on the `archive/jekyll-2019` branch and in Git commit history.
- **Routes:**
  - `/` — Senior Data & AI Systems Engineer portfolio (`Focus`, `Projects`, `Experience`, `Tech Stack`, `Explore More`).
  - `/projects/` — 2027 synthetic-data roadmap builds + archived project write-ups (`HackathonCLT18`, `QVC-Data-Analysis`, `Tensorflow-Keras-Image-Classification`).
  - `/blog/` & `/blogs/.../` — All 6 original chronological posts with Disqus comments (`shreyas1701`).
  - `/foodpost/` & `/foodposts/.../` — Kitchen photo slider, recipe write-ups, Google Photos album link, and `Recent Threads (@tumultuous_shreyas)` sidebar powered by `data/threads.json`.
  - `/about/`, `/project/`, `/blogs/page2/` — Static redirects to `/`, `/projects/`, and `/blog/`.

## Local Preview
Serve directly from the repository root using Python:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Optional Resume & Automated Threads Sync
- **Resume:** Drop `resume.pdf` into `assets/resume.pdf` and uncomment the resume button hook in `index.html`.
- **Threads Sync:** `.github/workflows/sync-threads.yml` runs daily (or on manual dispatch) using Meta's free Threads API (`threads_basic` scope). Add `THREADS_ACCESS_TOKEN` under **Repo Settings → Secrets and variables → Actions** to populate `data/threads.json`.
