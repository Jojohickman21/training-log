# Training log

A static, device-local workout log. No accounts, backend, analytics, or uploaded workout data.

Open `index.html` through a local server or host this folder on an HTTPS static host. On iPhone, visit the hosted URL in Safari, choose Share → Add to Home Screen, and turn on Open as Web App. Open once while online to cache the app for offline use. A Mac-only localhost address is not a phone-accessible hosted URL.

Logs stay in the current browser or installed web app. Safari, an installed web app, and another device may have separate storage. Use Data → Back up all data and Restore backup when moving between them. Clearing website data removes local logs; keep periodic backups. The app contains no automatic cross-device sync.

## Review

The initial block is December 21, 2026–January 31, 2027, six full training weeks. Change it under Six-week review → Interval & reminder. Changing an in-app interval does not reschedule an external reminder.

Export review · JSON produces one file with the full interval’s sessions, exact sets, calendar, weekly summaries, first/latest exercise results, and optional measurements. It is also restorable as a partial backup. Sets · CSV exports the per-set data for spreadsheets. No export is sent anywhere automatically.

Attendance means scheduled slots with valid completed work divided by elapsed scheduled slots. Unlogged does not mean confirmed missed. Workout date and scheduled date remain separate; future actual workout dates are excluded from current analysis. Machine loads, dumbbell loads, and different exercises are not combined into a single strength score.

Friday uses cable crunches only (3 × 10–15). Any previously recorded decline sit-up history remains readable and exportable; it is not offered in new workouts.

Only these application files should be published. Never include exported backups, logs, or measurements in the hosting repository.
