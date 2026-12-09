# Smart Board Academy

Study website for NEET and JEE: topic-wise lectures, study materials, mind maps,
teacher-built NTA-style timed tests, results with ranks, and a parent view.

Built with **React + TypeScript (Vite)** and **Firebase** (Authentication + Cloud Firestore),
hosted on **GitHub Pages**. Everything is stored online, so the same login works on a
phone, tablet and computer, and changes (new lecture links, payment approvals,
test submissions, published results) show up on every device in real time.

## Firebase setup (one time, about 20 minutes)

1. **Create the project.** Go to <https://console.firebase.google.com>, *Add project*,
   name it (for example `smartboardacademy`). Google Analytics is optional.
2. **Add a web app.** Project overview → the `</>` (Web) icon → register the app.
   Firebase shows a `firebaseConfig` block. You need these six values:

   | Value in `firebaseConfig` | Name to use here |
   |---|---|
   | `apiKey` | `VITE_FIREBASE_API_KEY` |
   | `authDomain` | `VITE_FIREBASE_AUTH_DOMAIN` |
   | `projectId` | `VITE_FIREBASE_PROJECT_ID` |
   | `storageBucket` | `VITE_FIREBASE_STORAGE_BUCKET` |
   | `messagingSenderId` | `VITE_FIREBASE_MESSAGING_SENDER_ID` |
   | `appId` | `VITE_FIREBASE_APP_ID` |

   These are not secret (every visitor's browser receives them); the security rules
   below are what protect the data.
3. **Turn on sign-in.** Build → Authentication → Get started → Sign-in method:
   * enable **Phone** (SMS one-time codes),
   * enable **Email/Password** (backup for people without SMS).
   * Settings → **Authorized domains** → add `aruljesuraj.github.io`
     (and your own domain later, e.g. `smartboardacademy.com`).
   * Sending real SMS needs the project on the **Blaze (pay-as-you-go)** plan; India SMS
     is charged per message. While testing you can add *test phone numbers* with a fixed
     code under Phone → "Phone numbers for testing", which works on the free plan.
4. **Create the database.** Build → Firestore Database → Create database →
   *Production mode* → location `asia-south1 (Mumbai)`.
5. **Publish the security rules.** Firestore Database → Rules → replace everything with
   the contents of [`firestore.rules`](firestore.rules) → Publish.
   (Or from a computer: `npx firebase-tools login` then `npm run deploy:rules`.)
6. **Make yourself admin.**
   1. Open the site and sign in once (any role).
   2. Firebase console → Authentication → Users → copy your **User UID**.
   3. Firestore Database → Start collection `staff` → Document ID = your UID →
      fields `admin` (boolean) `true` and `teacher` (boolean) `true` → Save.
   4. Reload the site. You now see **Payments & members**.

   From then on you approve teachers and payments inside the site.

## Publish on GitHub Pages

1. Repository → Settings → Secrets and variables → Actions → **Variables** tab →
   add the six `VITE_FIREBASE_*` values from step 2.
2. Repository → Settings → Pages → *Build and deployment* → Source: **GitHub Actions**.
3. Push to `main` (or Actions → *Deploy to GitHub Pages* → Run workflow).
   The site appears at `https://aruljesuraj.github.io/smartboardacademy/`.

For a custom domain, set it under Settings → Pages and add the domain to Firebase
Authentication → Authorized domains.

## Who can do what

| | Visitor | Student / parent | Paid student | Approved teacher | Admin |
|---|---|---|---|---|---|
| Browse syllabus, tests, materials, mind maps | ✓ | ✓ | ✓ | ✓ | ✓ |
| First video of every lesson | | ✓ | ✓ | ✓ | ✓ |
| All lecture videos | | | ✓ | ✓ | ✓ |
| Take a test from a link, see own results | | ✓ | ✓ | ✓ | ✓ |
| Add lecture/material links, build papers, publish results | | | | ✓ | ✓ |
| See answer keys before results are published | | | | own papers | ✓ |
| Payment settings, approve payments and teachers | | | | | ✓ |

Rules are enforced by Firestore ([`firestore.rules`](firestore.rules)), not only hidden in
the page. Paid lecture URLs and answer keys never reach a browser that isn't allowed them.

**Scoring.** Because students never receive the answer key, a test is scored on the
teacher's screen (the results page updates live as students submit). Students see their
score, rank and answer review once the teacher presses *Publish results*. After
publishing, the test link closes to new attempts.

## Data (Firestore collections)

| Collection | What it holds |
|---|---|
| `users/{uid}` | name, chosen role, phone/email, parent's linked child number |
| `staff/{uid}` | `teacher` / `admin` rights (admin-written) |
| `settings/pay` | UPI ID, price, payment link |
| `payreq/{uid}` | a student's "I have paid" UTR reference |
| `access/{uid}` | payment approval (admin-written) |
| `linkMeta/{key}`, `links/{key}` | which topics have a link (public) / the URL (locked for paid lectures) |
| `papers/{id}` | question paper **without** answers |
| `paperKeys/{id}` | answer key |
| `attempts/{paperId}_{uid}` | a student's submitted answers, then their score |
| `results/{paperId}` | published rank list |

Syllabus (subjects, chapters, topics) and exam patterns live in
[`src/lib/content.ts`](src/lib/content.ts).

## Develop locally

```bash
npm install
cp .env.example .env.local   # fill in the six values
npm run dev                  # http://localhost:5173
```

Without a Firebase project you can run everything against local emulators (needs Java):

```bash
npm run emulators                       # terminal 1
VITE_USE_EMULATORS=1 npm run dev        # terminal 2 — SMS codes print in terminal 1
npm run test:rules                      # security-rule tests
```
