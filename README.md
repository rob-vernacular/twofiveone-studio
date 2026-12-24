# Studio 2355 // studio2355.com

Static site. No build step.

- `index.html` : studio site, Altimeter (hero, two routes, work, team, ground, objects, Thin Air, introduction)
- `assets/site.css`, `assets/site.js` : site styles and behaviour
- `assets/ground.js` : ground engine, real Addis elevation (Terrain Tiles on AWS), draws the contours and the carved block
- `studio/`, `brand/`, `digital/`, `social/`, `coaching/`, `east-africa/`, `kenya/`, `tanzania/` : inner pages, styles in `assets/pages.css`
- `robots.txt`, `sitemap.xml`, `404.html` : add every new public page to the sitemap
- `img/*-sm.webp`, `img/*-lg.webp` : what browsers load, the `.jpg` files are the originals and the fallback
- `issue-01/index.html` : Thin Air Issue 01, Concrete & Thread (`/2355` redirects here)
- `intro/index.html` : private introduction page for referrals
- `vercel.json` : clean URLs, headers, redirects

Forms (objects, introduction) open a mail to hello@studio2355.com. No backend yet.
Photo credits sit on each frame. Renders are credited "Render // Studio 2355".

Deploy: Vercel, framework preset "Other", no build command, output directory `.`

## Search and AI answers

All copy lives in the HTML. AI crawlers do not run scripts, so never put copy in `site.js`: scripts only move what is already there. Every page needs its own title, description, canonical and JSON-LD.

The live address is https://www.studio2355.com (Vercel redirects the bare domain to www). Canonicals, sitemap and JSON-LD use www. If the primary domain changes in Vercel, change them together.
