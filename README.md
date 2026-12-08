# Angular Exercise ‚Äî Account Settings

About 25 minutes. Use whatever AI tooling you normally use. Share your screen and talk us through it.

## Run

```
npm install
npm run dev
```

App on http://localhost:4200 ¬∑ mock API on http://localhost:4300 (proxied at `/api`)

---

## Part A ‚Äî Angular (~15 min)

Build the **Account settings** form in `src/app/profile/`.

| Field                    | Rules                                        |
|--------------------------|----------------------------------------------|
| Full name                | required, max 80                             |
| Email                    | required, valid email                        |
| Phone                    | optional                                     |
| Preferred contact method | dropdown: Email / SMS / None                 |
| Marketing emails         | checkbox                                     |

1. On load, `GET /api/profile` and fill the form with what comes back.
2. On save, `PUT /api/profile` and tell the user whether it worked.

## Part B ‚Äî Node / Express (~10 min)

Open `mock/server.js` and look at what the browser receives when the save fails.
Make that safe.

---

Notes: this app is NgModule-style (`standalone: false`) on purpose. `PUT /api/profile`
fails about one time in three ‚Äî that is deliberate.
