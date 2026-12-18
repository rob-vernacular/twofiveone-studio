# 2355 // 2355studio.com

Static site. No build step. Named for Addis Ababa's altitude, 2,355 metres.

- `index.html` : studio site (2355 gate, Execution Index, No Bero, Archive, Access Terminal)
- `issue-01/index.html` : Issue 01, Concrete & Thread (old `/2355` path redirects here)
- `intro/index.html` : private introduction page (`/intro?from=Name`)
- `vercel.json` : clean URLs, headers, `/2355` redirect

Deploy: Vercel, framework preset "Other", no build command, output directory `.`
Gate code: 2355. Private VIP codes (four digits) go in the `ROUTES` map in `index.html`.
