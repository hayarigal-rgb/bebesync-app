# BébéSync v7: fresh repo + members-only baby profile

Zip contents
- site/    every file for the root of the NEW GitHub repo (upload the contents of this folder, not the folder itself)
- site/firestore.rules   the new rules (copy). Same text goes into the Firebase console.
- extras/  test scripts and the sync source. Not for upload.

Suggested repo name: bebesync   (site URL: https://<github-user>.github.io/bebesync/)

## Order (do not skip or reorder)

1. Gal: create the new repo and upload site/ files (steps A). Check the site loads (steps B). Tell us when it is live.
2. We (Instinct) verify the live site. Nothing in Firebase changes yet.
3. After Batia confirms timing: publish the new rules in the Firebase console (steps C). Batia's Google account owns the Firebase project, so Batia or Instinct (with her OK) does this. Gal does not need to.
4. Batia and Gal open the NEW link once. Their existing family keeps working and the baby profile is moved automatically on first open.
5. Only after step 4 works for both: make the old repo private or delete it (steps D).

Why this order: the new app can join and sync under the old rules, but the baby profile only syncs after the new rules are published. If the rules were published first, the old app's join and baby saving would break until the upload. Publishing right after the upload is safe.

## A. Gal: create the repo and upload (github.com)
1. Sign in to GitHub as hayarigal-rgb (or whichever account was agreed).
2. Top right, + , New repository.
3. Repository name: bebesync. Public. Do not tick README, .gitignore or license. Click Create repository.
4. On the empty repo page click "uploading an existing file".
5. Unzip the package. Open the site folder. Select everything INSIDE it (index.html, sw.js, sync-ui.js, sync.bundle.js, firebase-config.js, app-config.js, manifest.webmanifest, README.md, firestore.rules and the icons folder) and drag it into the browser window. If the icons folder does not upload by drag, open the repo, Add file, Upload files, drag the folder again.
6. Wait until all files show, commit message "Initial version", Commit directly to the main branch, Commit changes.
7. Repo Settings, Pages. Source: Deploy from a branch. Branch: main, folder: / (root). Save.
8. Wait 1 to 2 minutes. The page shows the site address (https://<user>.github.io/bebesync/).

## B. Check the site
Open the address. It should show the app with no personal details. Open the sync screen (the plus next to the sync line). It should say "Create a new family sync / Or join with a code". Do not create anything yet.

## C. Publish the rules (after Batia's OK)
1. console.firebase.google.com, project bebesync-family, Firestore Database, Rules tab.
2. Select all text in the editor, paste the full contents of site/firestore.rules, click Publish.
3. Test: open the app on one phone, change the baby profile, open it on the other phone and check it appears.

## D. After everything works: the old repo
1. Batia and Gal confirm the new link works on their phones (reinstall to the home screen from the new link; the old home-screen icon points to the old address and stops working when the old repo goes away).
2. Old repo, Settings, scroll to Danger Zone: Change visibility to private, or Delete this repository. Do this last.

## If the repo ends up under a different GitHub account
The site address host changes to <that-user>.github.io. Add it in Firebase, Authentication, Settings, Authorized domains, Add domain. Only hayarigal-rgb.github.io is authorized today. Without this, sync will not start on the new address.
Data does not live on GitHub, so the family and its data are unaffected. Each phone opens the new address and joins the existing family with the family code (shown in the sync screen of the old app) if it does not reconnect on its own.
