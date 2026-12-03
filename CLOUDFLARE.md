# Deploy Reboot Dubai on Cloudflare Pages

- Use `node build.mjs` as the build command and `dist` as the output folder.
- Set `SITE_URL` to the public site origin, for example `https://your-domain.com`, to generate canonical URLs, social URLs and the sitemap.
- For Direct Upload, run the build locally and upload the contents of `dist`.
- The contact form prepares a draft addressed to `rebootpcdubai@protonmail.com` in the visitor's email app. Visitors can also copy their message into webmail. No secret or server-side email configuration is required.
