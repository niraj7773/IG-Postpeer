# PostPeer Instagram Connect Page (Netlify)

A small landing page with a "Connect Instagram account" button. Each click
calls a serverless function that asks PostPeer for a **fresh** OAuth link
and redirects there. Share one URL with as many clients as you want — every
visit/click gets its own valid, unused link.

## What this is

- `public/index.html` — the landing page. One button: "Connect Instagram
  account", linking to `/connect-instagram`.
- `netlify/functions/connect-instagram.js` — the serverless function.
  It calls PostPeer's `GET /v1/connect/instagram` with your secret API
  key (kept server-side, never exposed to visitors) and 302-redirects
  the visitor to the Instagram OAuth URL it returns.
- `netlify.toml` — publishes `public/` as the site, and maps the button's
  link to the function under a clean path: `/connect-instagram`

## Deploy steps

1. **Push this folder to a GitHub repo** (or drag-and-drop the folder
   into Netlify's dashboard under "Deploys" if you don't want to use git).

2. **In Netlify:** New site from Git → pick the repo → deploy.
   No special build command needed; Netlify will pick up `netlify.toml`
   automatically.

3. **Add your API key as an environment variable:**
   Site settings → Environment variables → Add variable
   - Key: `POSTPEER_API_KEY`
   - Value: your real PostPeer access key (from the PostPeer dashboard's
     Access Keys page)

   Never put the key directly in the code or commit it to git.

4. **Attach your domain** (if not already): Site settings → Domain
   management → Add custom domain, then follow Netlify's DNS instructions.

5. **Redeploy** after adding the environment variable (env vars only
   take effect on new deploys/function invocations after being set).

## The link you share

Once deployed, send clients to your site's homepage:

```
https://yourdomain.com/
```

They'll see a page with a "Connect Instagram account" button. Clicking it
sends them to `/connect-instagram`, which generates a brand-new Instagram
authorization link and redirects them there. After they approve, Instagram
redirects back through PostPeer's callback and the account shows up in your
PostPeer dashboard (and via `list_integrations` in the API).

You can also link directly to `/connect-instagram` if you'd rather skip the
landing page for a given client.

## Good to know

- **Instagram Business/Creator account required.** Personal IG accounts
  can't authorize — that's a Meta restriction, not PostPeer's.
- **You'll own publishing access** to every account that connects through
  this link, since they're all landing in your PostPeer project. Make
  sure that's the arrangement you and your clients expect.
- **Rate limits / abuse:** since this endpoint is public, anyone with the
  URL can trigger it. If you want to lock it down later (e.g. only your
  own clients), you could add a shared secret query param or a simple
  landing page in front of it — happy to add that if you want it.
- To identify which client connected, check `platformUserId` /
  `username` in the integrations list after they connect — PostPeer's
  public connect endpoint doesn't currently support tagging by profile
  in the request itself.
