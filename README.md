# CV

Source of my CV.

Run `npm install` and `npx playwright install chromium` once. Put the phone number in `phone.txt`, which git ignores. Then:

- `node build.mjs <out.pdf>` builds the full CV.
- `node build.mjs cv-public.pdf --public` leaves the phone number out and does not need `phone.txt`. Copy that file to the site repository as `cv.pdf`.
