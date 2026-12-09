# FindIt – Campus Lost & Found

## Project 1 proposal

FindIt is a mobile application for Haigazian University students. Students often lose wallets, keys, headphones, and student IDs on campus. Finding them usually means asking around, checking WhatsApp groups, or contacting university staff. FindIt gives students one place to report lost or found items and search existing reports.

- Use a predefined demo account to log in.
- Browse reports and search by item name. Filter by category or by lost or found status.
- Create a report with an item name, category, status, description, campus location, and contact details.
- Open a report, edit it, or delete it after confirmation.
- Save reports on the device and log out from Settings.

The seven screens are Welcome, Login, Home, Item Details, Report Item, Edit Report, and Settings.

```text
Welcome → Login → Home
Home → Item Details → Edit Report → Item Details
                                  → Confirm Delete → Home
Home → Report Item → Home
Home → Search and Filters
Home → Settings → Log Out → Login
```

Project 1 uses React Native, Expo Router, JavaScript, Zod, mock data, and AsyncStorage. Reports are local to each installation. Sharing reports between devices is a possible future step.

## Run in VS Code

In the VS Code terminal, run these commands from the project folder.

```sh
npm ci
npm run web
```

For a phone or emulator, use `npm start` and open the project with a client compatible with the class's Expo SDK 57. Use `npm run lint` and `npm run typecheck` to check the code.

Demo email `student@example.com` and password `password2026`.

The screen files are in `src/app`. Shared inputs, buttons, filters, report cards, and the report form are in `src/components`. Mock data, Zod schemas, and the shared report state are in `src/data`.

## Class demonstration

1. Open FindIt, press **Get Started**, and try logging in with an invalid email. Try a valid email with the wrong password, then sign in with the demo account.
2. Search for **wallet**, then try **Found** with **Wallets** to show the no-results message. Clear the filters.
3. Open **Report an Item** and try saving an empty form. Fill it out for a blue water bottle, save it, then open it from Home.
4. Edit the item's location and save. Reload the app and sign in again to see the updated location.
5. Open **Edit Report**, press **Delete Report**, and choose **Keep Report**. Start deletion again and confirm. Reload to check that the report stays deleted.
6. Delete the remaining reports to show **No reports yet**. Reload and sign in again to verify the collection stays empty.
7. Open **Settings** and press **Log Out** to return to Login.

The example locations come from the [Haigazian University campus directory](https://www.haigazian.edu.lb/about-haigazian/campus/). All sample reports and contact details are fictional.
