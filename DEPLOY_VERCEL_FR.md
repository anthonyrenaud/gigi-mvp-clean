# Deploy Gigi MVP on Vercel — simple guide, no terminal

This guide assumes you have:

- a Vercel account;
- a GitHub account;
- the folder `gigi-mvp` on your computer.

The goal is to put the project on GitHub, then connect GitHub to Vercel.

---

## Step 1 — Create a GitHub repository

1. Go to GitHub.
2. Click the **+** button in the top right.
3. Click **New repository**.
4. Repository name: `gigi-mvp`.
5. Choose **Private** or **Public**.
   - Private is fine.
6. Do **not** tick "Add a README file".
7. Click **Create repository**.

You will arrive on a page that says something like:

> Quick setup

Stay on this page.

---

## Step 2 — Upload the Gigi files to GitHub

1. On the GitHub repository page, click **uploading an existing file**.
   - It is usually a blue link in the middle of the page.
2. Open the `gigi-mvp` folder on your computer.
3. Select **all files and folders inside `gigi-mvp`**.
   - Important: upload the contents of the folder, not the zip file itself.
   - You should upload folders such as `app`, and files such as `package.json`, `README.md`, `vercel.json`.
4. Drag and drop them into GitHub.
5. Wait until the upload is complete.
6. At the bottom, click **Commit changes**.

Your GitHub repository should now show files like:

- `app/`
- `package.json`
- `README.md`
- `vercel.json`

If you only see `gigi-mvp.zip`, it is wrong. You need to unzip it first and upload the files inside.

---

## Step 3 — Import the project in Vercel

1. Go to Vercel.
2. Click **Add New...**.
3. Click **Project**.
4. Under **Import Git Repository**, find `gigi-mvp`.
5. Click **Import**.

If you do not see the repository:

1. Click **Adjust GitHub App Permissions** or **Configure GitHub App**.
2. Allow Vercel to access the `gigi-mvp` repository.
3. Go back to Vercel and refresh the import page.

---

## Step 4 — Configure the project in Vercel

Vercel should detect the project automatically.

Check that the settings look like this:

- **Framework Preset**: Next.js
- **Root Directory**: `./`
- **Build Command**: leave default
- **Output Directory**: leave default
- **Install Command**: leave default

Then click **Deploy**.

---

## Step 5 — Open your live Gigi page

After 1–3 minutes, Vercel will show:

> Congratulations!

Click **Visit**.

You now have a public URL for Gigi, something like:

> `https://gigi-mvp.vercel.app`

You can send this link to someone for testing.

---

## Important note about OpenAI

This first MVP works with local search in the uploaded hotel, tip and destination files.

To make Gigi respond with a real AI model, you will later need to add an OpenAI API key in Vercel:

1. Open your Vercel project.
2. Go to **Settings**.
3. Go to **Environment Variables**.
4. Add:

```text
OPENAI_API_KEY=your_api_key_here
```

5. Click **Save**.
6. Go to **Deployments**.
7. Click the three dots on the latest deployment.
8. Click **Redeploy**.

For now, you can deploy the project first without doing this.

---

## Common problems

### I am on the Vercel "New Project" page but I cannot see my GitHub repository

This means Vercel does not yet have permission to access the repository.

Click **Configure GitHub App** or **Adjust GitHub App Permissions**, then allow access to the `gigi-mvp` repository.

---

### GitHub says the files are too large

Make sure you are not uploading the zip file.

You must unzip `gigi-mvp.zip` and upload the files inside the `gigi-mvp` folder.

---

### Vercel says "No Next.js project detected"

This usually means the files were uploaded inside an extra folder.

Your GitHub repository should directly contain:

- `app/`
- `package.json`
- `README.md`

If GitHub shows:

- `gigi-mvp/app/`
- `gigi-mvp/package.json`

then the folder is one level too deep. Move the files to the root of the repository.

---

### Vercel deployment fails

Open the failed deployment and check the error message.

The most common causes are:

- `package.json` is missing;
- files were uploaded in the wrong folder;
- Vercel is not using Next.js as the framework.

---

## What to do after deployment

Once the site is live, test it with prompts such as:

```text
I want a romantic hotel in Saint-Tropez in August.
```

```text
We are going to Venice for three nights and love food and boutique hotels.
```

```text
I want a quieter alternative to the Amalfi Coast in summer.
```

The goal of this MVP is not perfection. The goal is to prove that Gigi can search your Hotels, Tips and Destinations and recommend places like a travel advisor.
