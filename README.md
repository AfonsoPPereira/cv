# CV

Source of my CV.

Run `npm install` and `npx playwright install chromium` once. Copy `.env.example` to `.env`, which git ignores, and set `PHONE_NUMBER`. You can also set it in the command, which wins over `.env`: `PHONE_NUMBER="..." node build.mjs <out.pdf>`. Then:

- `node build.mjs <out.pdf>` builds the full CV.
- `node build.mjs cv-public.pdf --public` leaves the phone number out and does not need `.env`. Copy that file to the site repository as `cv.pdf`.
- `npm run lint` checks the code style.
