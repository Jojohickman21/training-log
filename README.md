# Training log

A static workout log with local saves and optional backups to a private GitHub repository.

Open `index.html` through a local server or host this folder on an HTTPS static host. On iPhone, visit the hosted URL in Safari, choose Share → Add to Home Screen, and turn on Open as Web App. Open once while online to cache the app for offline use. A Mac-only localhost address is not a phone-accessible hosted URL.

Log entries save on the current device. Under **Data → GitHub backup**, connect a fine-grained token with **Contents: Read and write** access to only the private `training-log-backups` repository. Connect on the device and browser or installed app where you log. The token stays in that browser’s storage and goes to GitHub’s API. It is excluded from all backup files.

The app copies the whole log to GitHub when you tap **Finish session**. Offline saves queue locally. The latest queued snapshot includes all workouts recorded while offline and retries when the app is open and online. Check the result under **Data → GitHub backup**. To recover on another device, download the latest JSON backup for your log and choose **Data → Restore backup**. Manual exports also work without connecting GitHub.

## Progress

The Progress tab holds a weekly weight and waist table (Sunday check-ins, saved with the log and included in exports) and a photo log every 2 weeks from Dec 27, 2026: face, overall body and relaxed abs, with a first-vs-latest comparison. Photos are resized and stored in the browser's IndexedDB on the device. When GitHub backup is connected, each photo is also uploaded once as a JPEG to `photos/` in the private backup repo (a ☁ marks backed-up photos). Photos are not in the JSON exports, and removing one in the app does not delete it from GitHub. Keep originals in the Photos app.

## Review

The initial block is December 21, 2026–January 31, 2027, six full training weeks. Change it under Six-week review → Interval & reminder. Changing an in-app interval does not reschedule an external reminder.

Export review · JSON produces one file with the full interval’s sessions, exact sets, calendar, weekly summaries, first/latest exercise results, and optional measurements. It is also restorable as a partial backup. Sets · CSV exports the per-set data for spreadsheets. No export is sent anywhere automatically.

Attendance means scheduled slots with valid completed work divided by elapsed scheduled slots. Unlogged does not mean confirmed missed. Workout date and scheduled date remain separate; future actual workout dates are excluded from current analysis. Machine loads, dumbbell loads, and different exercises are not combined into a single strength score.

Friday uses cable crunches only (3 × 10–15). Any previously recorded decline sit-up history remains readable and exportable; it is not offered in new workouts.

Only these application files should be published. Never include exported backups, logs, or measurements in the hosting repository.
