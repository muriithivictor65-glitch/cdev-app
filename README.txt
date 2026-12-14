CDEV/24YR3 S1 CLASS SITE - EDITABLE VERSION (open this whole folder in VS Code)

WHICH FILE DOES WHAT
index.html      page layout (small). Opens everything else.
styles.css      all colours and design (change the --variables at the top).
app.js          notes list, deadlines, resources, Home tab, tabs.
features.js     slideshow, Revise flashcards, Timetable, Admin export, timer sound.
login.js        login / create account screen.
access.js       who can log in (scrambled registration numbers). Ask Claude to regenerate it.
official.js     OFFICIAL deadlines/resources everyone sees. Easy to edit by hand.
notes-data.js   all unit notes (long lines, edit with care).
photos.js       the Home slideshow photos (embedded).
manifest.webmanifest, sw.js, icon-*.png, pwa.js   make it an installable app.

PREVIEW IN VS CODE
Install the "Live Server" extension, right-click index.html, choose "Open with Live Server".
(Or double-click index.html to open it in your browser.)

PUT ON GITHUB
Upload EVERY file in this folder to a public repo, then Settings > Pages > Branch main, folder /(root).
When you change any file later, also change cdev-v2 to cdev-v3 in sw.js so phones refresh.

NEW IN THIS VERSION: HORT 311 notes (notes-data.js), class alarm (features.js, Timetable tab), About/careers section on Home (aboutHTML in features.js), Ask tab (renAsk in features.js).

VERSION 4: cream / ink / burnt orange theme (styles.css, top of file). Revise tab now works one unit at a time.
ADMIN UPLOADS: Admin tab > Add a note from a file (.docx .pptx .pdf .txt) > Publish to class. Publishing writes data.json in the
repository using the admin's GitHub token (see the Admin tab for the one-time steps). data.json is the shared file; upload it once
(it is in this folder) so the file exists. Students never need to touch GitHub.

VERSION 7: Library (past papers, assignments, videos), Quiz tab, exam countdown, today's classes with per-class alarm, deadline checkboxes.
When updating GitHub, upload every file EXCEPT data.json once admins have published.
