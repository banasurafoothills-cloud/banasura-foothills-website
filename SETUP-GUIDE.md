# Banasura Foothills website – setup guide (browser only)

Everything happens in your web browser. You do not install anything on your computer.
GitHub stores the code and builds the site; Firebase Hosting puts it online.

This website is **separate** from the accounts app: its own GitHub repository and its own Firebase project.

> Use the same Google account everywhere (for example **banasurafoothills@gmail.com**).
> Screens on Google and GitHub sometimes change slightly; look for the closest button name.

---

## Step 1 – Put the code on GitHub

1. On your computer, **unzip** `banasura-foothills-website.zip` (right-click → *Extract All*).
2. Go to **github.com** and sign in (or *Sign up* with your Gmail).
3. Click **+** (top-right) → **New repository**.
   - Repository name: `banasura-foothills-website`
   - Choose **Private** or **Public** (either works).
   - Do **not** tick "Add a README".
   - Click **Create repository**.
4. On the new empty page, click the link **uploading an existing file**.
5. Open the unzipped `banasura-foothills-website` folder, press **Ctrl + A** to select **everything inside it**, and drag it all onto the GitHub page.
6. Wait until every file has finished uploading, then click **Commit changes**.
7. Check that you can see a folder called **`.github`** in the repository. If it is missing, see *Fix: the .github folder is missing* at the bottom.

## Step 2 – Create the Firebase project for the website

1. Go to **console.firebase.google.com** → **Create a project** (or *Add project*).
2. Name: `banasura-foothills-web` → Continue. You can turn **off** Google Analytics → **Create project**.
3. When it's ready, click the **gear icon → Project settings** and copy the **Project ID** (for example `banasura-foothills-web` or `banasura-foothills-web-1a2b3`). You need it in Step 4.
4. In the left menu open **Build → Hosting → Get started**. Click **Next** on each screen (you do **not** need to run the commands it shows) and finally **Continue to console**.

## Step 3 – Create a "deploy key" (service account)

This key lets GitHub upload the website to Firebase for you.

1. Go to **console.cloud.google.com/iam-admin/serviceaccounts**.
2. At the top, pick the project **banasura-foothills-web**.
3. Click **+ Create service account**.
   - Name: `github-deploy` → **Create and continue**.
   - Add these 4 roles (type each name in the *Role* box, then **+ Add another role**):
     - **Firebase Hosting Admin**
     - **Firebase Authentication Admin**
     - **Cloud Run Viewer**
     - **API Keys Viewer**
   - Click **Continue → Done**.
4. Click the new `github-deploy@…` account → **Keys** tab → **Add key → Create new key → JSON → Create**.
   A `.json` file downloads. **Treat it like a password.**

## Step 4 – Give the key to GitHub

1. In your GitHub repository click **Settings** → **Secrets and variables** → **Actions**.
2. **Secrets** tab → **New repository secret**
   - Name: `FIREBASE_SERVICE_ACCOUNT`
   - Secret: open the downloaded `.json` file with **Notepad**, press **Ctrl + A, Ctrl + C**, and paste everything here.
   - **Add secret**.
3. **Variables** tab → **New repository variable**
   - Name: `FIREBASE_PROJECT_ID`
   - Value: your Project ID from Step 2.3
   - **Add variable**.
4. Delete the `.json` file from your Downloads folder (and empty the Recycle Bin).

## Step 5 – Publish the website

1. In the repository click the **Actions** tab. If GitHub asks, click **I understand my workflows, go ahead and enable them**.
2. Click **Deploy website to Firebase Hosting** → **Run workflow** → **Run workflow**.
3. Wait about 2 minutes for the **green tick**.
4. Your website is live at **https://YOUR-PROJECT-ID.web.app**

From now on, **every change you commit on GitHub publishes the website automatically.**

---

## Changing things later

**Your details (WhatsApp, phone, map, Facebook, YouTube)**
Open `src/siteConfig.js` on GitHub → click the **pencil** ✏️ → edit the values between the quotes → **Commit changes**. The site updates in about 2 minutes.

- WhatsApp: digits only with country code, e.g. `'919876543210'`. The green WhatsApp buttons appear once this is filled in.
- Map: your plot's coordinates in decimal form, e.g. `'11.7080,75.9400'`. In Google Maps, right-click the plot and click the numbers at the top to copy them.

**Photos**
Open `public/images` → **Add file → Upload files** → upload a new photo with **exactly the same file name** as the one you want to replace (for example `hero.webp`). To turn a phone JPG into `.webp`, use the free site **squoosh.app** in your browser.

**Your own domain (e.g. banasurafoothills.com)**
Firebase console → **Hosting → Add custom domain** and follow the steps at your domain seller.

---

## Fix: the .github folder is missing

Some browsers skip folders that start with a dot. Create the file by hand:

1. In the repository click **Add file → Create new file**.
2. In the name box type exactly: `.github/workflows/deploy.yml`
3. Paste this and click **Commit changes**:

```yaml
name: Deploy website to Firebase Hosting

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - name: Install
        run: npm ci
      - name: Build
        run: npm run build
      - name: Deploy to Firebase Hosting
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          projectId: ${{ vars.FIREBASE_PROJECT_ID }}
          channelId: live
```

## If the Actions run turns red

Click the failed run and open the red step:

- **"FIREBASE_SERVICE_ACCOUNT" / "credentials"** → redo Step 4.2 and paste the whole JSON file.
- **"Permission denied" / "403"** → check the 4 roles in Step 3.3.
- **"Project not found"** → the `FIREBASE_PROJECT_ID` variable must match the Project ID exactly.
- **"Site not found" / "Hosting"** → do Step 2.4 (Hosting → Get started).

After fixing, go to **Actions → Deploy website to Firebase Hosting → Run workflow** again.
