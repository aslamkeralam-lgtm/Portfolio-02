# Portfolio Website Design

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Private access

Set `SITE_USER` and `SITE_PASS` in Netlify under **Site settings → Environment variables** before deploying. The Edge Function fails closed, so missing or empty values return `500 Auth not configured` and the site remains inaccessible.

For local testing, copy `.env.example` to `.env`, replace the placeholders with local credentials, and run `netlify dev`. Test `http://localhost:8888` with and without HTTP Basic credentials.

To remove the protection, delete the `[[edge_functions]]` block from `netlify.toml` and redeploy.
