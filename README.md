# FindIt · Campus Lost & Found

Students can post lost or found items at Haigazian University, search by name and filter by status or category. All signed-in users can read reports and their contact details. Only the author can edit or delete a report.

[Mobile source](src/) · [Express API](backend/) · [Screenshots](screenshots/) · [Captioned walkthrough](FindIt-demo.webm)

The submitted commit is identified by the [project-2-submission tag](https://github.com/ahmadmansour267/FindIt/commit/project-2-submission) on [main](https://github.com/ahmadmansour267/FindIt/tree/main). Run `git rev-parse project-2-submission^{commit}` in a clone to print its full SHA. The ZIP is a Git archive of this tag.

## Run locally

Use Node.js 24 with npm and a running PostgreSQL server. Commands below use PowerShell. Start both terminals at the repository root. If cloning, use `git clone --branch main https://github.com/ahmadmansour267/FindIt.git` and enter the FindIt directory.

### 1. Prepare PostgreSQL and Express

Create a dedicated empty database named `findit` using pgAdmin or `createdb -U postgres findit`. Use a database account with permission to create tables in it.

```powershell
Set-Location backend
npm ci
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

In `backend/.env`, replace the placeholders in DATABASE_URL with your PostgreSQL connection details. URL-encode special characters in the username or password. Paste the generated value into JWT_SECRET. Keep this file private. Leave PORT at 4000 and choose HOST from the table below. Copy each example only on first setup.

```powershell
npx prisma generate
npx prisma db push
npm start
```

Prisma creates the tables from [schema.prisma](backend/prisma/schema.prisma). No seed is required. Keep this terminal open.

### 2. Connect Expo

In the second terminal run `npm ci` and `Copy-Item .env.example .env`. Set EXPO_PUBLIC_API_URL in the root .env file. Only the public API address belongs there.

| Client | Backend HOST | EXPO_PUBLIC_API_URL |
| --- | --- | --- |
| Web on the same computer | 127.0.0.1 | http://127.0.0.1:4000 |
| Android Studio emulator | 127.0.0.1 | http://10.0.2.2:4000 |
| Physical phone on trusted Wi-Fi | 0.0.0.0 | http://192.168.1.20:4000 using your computer's actual LAN IP |

For a phone, find the computer's IPv4 address with `ipconfig`. Allow the API port on your private network and keep both devices on that network. Use test data over local HTTP. Use HTTPS for any deployment. Restart Express after changing HOST. Restart Expo with `npx expo start --clear` after changing the API address.

Run `npm start`. Press **w** for web or **a** with an Android emulator running. On a phone, scan the QR code with an Expo Go version compatible with SDK 57. Opening the API address followed by `/reports` in the device browser should return HTTP 401 and a login message before authentication.

## Test the user journey

1. Select **Get Started → Create Account**. Enter an invalid email, then register with a unique test email and a password of at least eight characters and at most 72 UTF-8 bytes. Try a wrong password before logging in successfully.
2. Post a lost wristwatch with a location, description, category and test contact. Search for a different name to see the empty state. Clear the filters, find the watch and edit its location.
3. Stop Express with Ctrl+C. Close the app, restart Express with `npm start` in backend, reopen the app and sign in again. Check that the edited location remains.
4. Log out in Settings and register a second account. Open the first user's report and verify that editing is unavailable. The second account can create and manage its own reports.
5. Return to the author account, confirm deletion and refresh. If this was the last report, the empty collection should remain empty.

With Express running, open another terminal in `backend` and run `npm test`. For a custom port set `$env:PORT` in the test terminal first. The integration test creates two random test accounts, which remain in the database. It checks invalid input, duplicate email, failed login, shared reading, denied updates and deletes (403), author changes, deletion and a subsequent 404. It removes its test report on success.

## Screen flow

```mermaid
flowchart TD
  W[Welcome] --> L[Login]
  L --> R[Register]
  R -->|Account created| L
  L -->|Successful login| H[Campus reports]
  H -->|Search or filter| H
  H --> N[Report an item]
  N -->|Save or cancel| H
  H --> D[Item details]
  D -->|Back| H
  D -->|Author only| E[Edit report]
  E -->|Save or cancel| D
  E -->|Confirm deletion| H
  H --> S[Settings]
  S -->|Back| H
  S -->|Log out| L
```

## Database relationship

```mermaid
erDiagram
  User ||--o{ Report : authors
  User {
    uuid id PK
    string email UK
    string passwordHash
  }
  Report {
    uuid id PK
    uuid ownerId FK
    string name
    string description
    string location
    string contact
    string category
    Status status
    datetime createdAt
    datetime updatedAt
  }
```

One user can own zero or more reports. Every report references one user. Express assigns ownerId from the verified JWT subject. Update and delete operations check the stored owner and include both report ID and owner ID in the Prisma write.

## API

Send JSON request bodies. Protected routes require `Authorization: Bearer <token>`. Responses use JSON objects with the keys below. Errors have an `error` message.

| Method | Path | Access | Success |
| --- | --- | --- | --- |
| POST | /auth/register | Public | 201 user |
| POST | /auth/login | Public | 200 user and token |
| GET | /reports | Signed in | 200 reports, newest first |
| GET | /reports/:id | Signed in | 200 report |
| POST | /reports | Signed in | 201 report |
| PUT | /reports/:id | Author | 200 report |
| DELETE | /reports/:id | Author | 200 deleted |

Both auth routes accept email and password. Registration stores a bcrypt hash using bcryptjs. Login compares the password and returns an eight-hour JWT. Middleware verifies the signature and expiry before any report route runs.

POST and PUT require the full set of fields below. Zod rejects unknown keys, including client-supplied ownership. Status is Lost or Found. Categories are Keys, Wallets, Electronics, Student IDs and Other.

```json
{
  "name": "Silver wristwatch",
  "status": "Lost",
  "category": "Other",
  "description": "Round dial with a brown leather strap.",
  "location": "Library entrance",
  "contact": "student@example.org"
}
```

Invalid requests return 400, missing or invalid authentication 401, denied changes 403, missing records 404, duplicate emails 409 and unexpected server errors 500.

## Verification and limitations

- The walkthrough shows Expo Web in Chrome at 412 × 915 on Windows. The test environment used cached Expo 57.0.21, Expo Router 57.0.20 and Zod 4.6.2 because registry access failed. A clean install of the exact frontend lockfile versions remains unverified.
- The integration test ran against Express and Prisma 6.19.3 with persistent embedded PostgreSQL (PGlite over a local socket). A standalone PostgreSQL installation was not tested. Android JavaScript export succeeded. Native Android and iOS execution remain unverified.
- SessionContext holds the user and token in memory. Restarting the app requires login. ReportsContext loads the shared feed and applies successful API changes. Details use the selected item from that feed. Use **Refresh reports** to see changes made by others.
- Registration does not verify university affiliation. Use fictional contact details for testing. The video is a silent, captioned recording of an automated walkthrough and includes output from the separate API test.

## AI assistance

OpenAI Codex generated and edited Project 2 frontend and backend code, tests and documentation, and automated the screenshots, walkthrough and packaging. The starting point was the supplied Project 1 application.
