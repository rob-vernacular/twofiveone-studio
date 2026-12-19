# Studio 2355 // studio2355.com

Static site. No build step.

- `index.html` : studio site, Altimeter (hero, two routes, work, team, ground, objects, Thin Air, introduction)
- `assets/site.css`, `assets/site.js` : site styles and behaviour
- `assets/ground.js` : ground engine, real Addis elevation (Terrain Tiles on AWS), draws the contours and the carved block
- `issue-01/index.html` : Thin Air Issue 01, Concrete & Thread (`/2355` redirects here)
- `intro/index.html` : private introduction page for referrals
- `vercel.json` : clean URLs, headers, redirects

Forms (objects, introduction) open a mail to hello@studio2355.com. No backend yet.
Photo credits sit on each frame. Renders are credited "Render // Studio 2355".

Deploy: Vercel, framework preset "Other", no build command, output directory `.`
