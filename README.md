# PasadaBook

A daily earnings logbook for tricycle drivers, for both boundary renters and unit owners.

## Run it

1. Install Node.js 22.13 or newer (the LTS version from nodejs.org).
2. In this folder:

       npm install
       npm start

3. Open http://localhost:3000 and create an account.

Run the tests with `npm test`. An "ExperimentalWarning" about SQLite is normal.
The database is saved in `data/pasadabook.db`. Delete that file to start over.

## Test checklist

- Register a renter, set a boundary and goal in Settings, then start today.
- Add fares and expenses, then use Undo last.
- Try a blank or negative amount: it should be rejected.
- End the day, then reopen it.
- Pick a past date and add a record, then check History and Summary.
- Register an owner: no boundary fields should appear.
- Log in as a second driver: the first driver's records must not show.

## Structure (MVC)

| Part | Browser | Server |
|---|---|---|
| Model | `public/js/models` | `server/models`, `server/db.js` |
| View | `public/js/views` | JSON responses |
| Controller | `public/js/controllers` | `server/controllers`, `server/routes.js` |

Shared pure functions are in `public/js/lib`.

## API

All routes start with `/api`. All except register, login and logout require login.

| Method | Route | Purpose |
|---|---|---|
| POST | /register, /login, /logout | Account access |
| GET | /me | Current user |
| PUT | /settings | Driver type, boundary, goal |
| GET | /days?from=&to= | History |
| GET | /days/date/:date | One day |
| POST | /days | Start a day |
| PATCH, DELETE | /days/:id | Edit, close or delete a day |
| POST | /days/:id/entries | Add a fare or expense |
| DELETE | /days/:id/entries/:entryId | Remove an entry |
| GET | /summary?from=&to= | Totals |

## Known limits

- Restarting the server logs everyone out.
- Made for local testing: no HTTPS or login attempt limit.
- No installment or operator features yet.
