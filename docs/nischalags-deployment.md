# Deploy `nischalags.in`

This portfolio is ready for a Vercel deployment. The public site can deploy independently; the optional API is only needed for analytics and the protected admin area.

## 1. Publish the source

Create an empty GitHub repository, then run these commands from the portfolio folder:

```powershell
git init
git add .
git commit -m "Initial portfolio deployment"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/nischala-portfolio.git
git push -u origin main
```

Do not commit `.env` or `backend/.env`. They are ignored by the existing `.gitignore`.

## 2. Create the Vercel project

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New → Project**, then import `nischala-portfolio`.
3. Keep the detected framework as **Next.js** and leave the build command as `npm run build`.
4. Before deploying, add this environment variable for **Production**, **Preview**, and **Development**:

   ```text
   NEXT_PUBLIC_SITE_URL=https://nischalags.in
   ```

5. Deploy. Vercel will first give the project a `*.vercel.app` URL.

## 3. Attach the custom domain

In the Vercel project, open **Settings → Domains** and add both:

```text
nischalags.in
www.nischalags.in
```

Choose `nischalags.in` as the primary domain and redirect `www` to it. Vercel will show the exact DNS entries required by your domain registrar. In most cases they are:

| Host | Record | Value |
| --- | --- | --- |
| `@` | `A` | `76.76.21.21` |
| `www` | `CNAME` | `cname.vercel-dns.com` |

Use the values displayed in Vercel if they differ. Remove conflicting `@` or `www` records at the registrar. DNS and HTTPS certificate provisioning can take a few minutes to several hours.

## 4. Verify the public site

After the domain shows as **Valid Configuration** in Vercel, check:

```text
https://nischalags.in
https://www.nischalags.in
https://nischalags.in/sitemap.xml
https://nischalags.in/robots.txt
```

The `www` address should redirect to the root domain, and the browser should show a valid HTTPS certificate.

## 5. Optional API deployment

The portfolio still renders if the API is not deployed. Deploy the `backend` folder to Render or Railway only when you need analytics and `/admin`:

```text
DATABASE_URL=<managed PostgreSQL connection string>
JWT_SECRET=<long random secret>
ADMIN_EMAIL=<your email>
ADMIN_PASSWORD=<long unique password>
CORS_ORIGINS=https://nischalags.in,https://www.nischalags.in
COOKIE_SECURE=true
AUTO_CREATE_SCHEMA=false
```

Run `alembic upgrade head` during the API release. Then add this Vercel environment variable and redeploy the frontend:

```text
NEXT_PUBLIC_API_URL=https://YOUR-API-DOMAIN
```

## Release checklist

- `npm run typecheck` passes.
- `npm run build` passes.
- Both domain forms resolve over HTTPS.
- Navigation, project deployment links, résumé, email, LinkedIn, and GitHub links work.
- The first-visit launcher appears in a private/incognito browser window.
