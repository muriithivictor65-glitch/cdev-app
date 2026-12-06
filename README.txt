HOW TO PUT THE SITE ON GITHUB AND SHARE IT AS AN APP

1. Sign in at github.com, click New repository, name it e.g. cdev-notes, tick Public, click Create.
2. Click "uploading an existing file", drag in ALL 5 files from this folder
   (index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png), click Commit changes.
3. Go to Settings > Pages. Under Branch choose main and folder /(root), click Save.
4. Wait about a minute. Your link will be https://YOUR-USERNAME.github.io/cdev-notes/
5. Share that link. Students open it on their phone:
   - Android (Chrome): tap "Install app" in the page header, or Menu > Install app.
   - iPhone (Safari): Share button > Add to Home Screen.
6. To update later: upload the new index.html (replace the old one) and change VERSION in sw.js
   (for example cdev-v2) so phones pick up the new version.
