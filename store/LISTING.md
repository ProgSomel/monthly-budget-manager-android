# Google Play — store listing & App content answers

Copy each block into the matching Play Console field. Character limits were
checked (see counts in brackets).

---

## Main store listing  (Grow users → Store presence → Main store listing)

**App name** [14 / 30]

```
Budget Manager
```

**Short description** [71 / 80]

```
Track income, expenses, savings and investments month by month. No ads.
```

**Full description** [1408 / 4000]

```
Budget Manager is a simple, private ledger for your monthly money. Record what comes in and what goes out, see where it went, and keep a running picture of everything you've set aside.

MONTH BY MONTH
• Log income and expenses with a category, date and note
• Step back and forth between months to compare
• See this month's income, expenses, savings and investments at a glance
• Expense breakdown by category, so the big spenders stand out
• See what share of your income you put aside each month

SAVINGS, INVESTMENTS AND LOSSES
• Keep all-time totals for savings, investments and financial losses
• Group entries by your own categories, with suggestions as you type
• Correct a total in one step when it drifts from your real balance

LENT AND BORROWED
• Track money you've lent to or borrowed from people
• Entries are grouped by person, with notes, so you always know who owes what

YOURS, ON EVERY DEVICE
• Sign in with email and your data syncs between your phone and the web version
• Choose your currency: BDT, USD, EUR, GBP or INR
• Edit or delete any entry at any time

PRIVATE BY DESIGN
• No ads, no tracking, no analytics
• Your data is only used to show your budget back to you, and is never sold or shared
• Delete your account and all of its data from inside the app whenever you like

Budget Manager is a tracking tool. It doesn't connect to your bank, move money, or give financial advice.
```

**Graphics**

| Field | File |
|---|---|
| App icon (512×512) | `store/play-icon-512.png` |
| Feature graphic (1024×500) | `store/feature-graphic-1024x500.png` |
| Phone screenshots (2–8) | `store/screenshots/1-…6-….png` (1080×1920, upload in numbered order) |

**Categorization** (Store settings)

- App or game: **App**
- Category: **Finance**
- Tags: Budget, Expense tracker, Personal finance (pick the closest offered)
- Contact email: *your support email* (shown publicly; required)
- Website: `https://monthly-budget-manager-weld.vercel.app`

---

## App content  (Policy and programs → App content)

**Privacy policy**

```
https://monthly-budget-manager-weld.vercel.app/privacy
```

**Ads**: No, my app does not contain ads.

**App access**: All or some functionality is restricted → add instructions:

- Name: `Reviewer account`
- Username / password: see `store/reviewer-account.txt` (gitignored; demo data already loaded)
- Instructions: `Log in with the credentials above. All features are available after login; no other setup needed.`

> Create this account in the app (or on the website) with an email you
> control, add a few sample entries so reviewers see real screens, and don't
> delete it while the app is in review.

**Content rating**: start the IARC questionnaire

- Category: **Utility, Productivity, Communication, or Other**
- Violence, sexuality, language, controlled substances, gambling: **No** to all
- Do users interact or exchange content with each other? **No**
- Shares user location? **No**. Allows digital purchases? **No**

→ Expected rating: Everyone / PEGI 3

**Target audience and content**

- Target age group: **18 and over**
- Appeals to children? **No**

**News app**: No  **Government app**: No  **COVID-19 app**: No
**Health apps**: none of the features apply

**Financial features**: the app only records numbers people type in. It doesn't
move money, offer loans, connect to bank accounts or trade assets, so choose
**"My app doesn't provide any financial features"** (or the closest
"none of the above" option offered). If Play later lists a "personal finance
tracking / budgeting" option, pick that instead.

---

## Data safety  (Policy and programs → App content → Data safety)

### Overview questions

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **Yes** |
| Is all of the user data collected by your app encrypted in transit? | **Yes** (all requests use HTTPS) |
| Which of the following methods of account creation does your app support? | **Username and password** (email + password) |
| Do you provide a way for users to request that their data is deleted? | **Yes** |
| Delete account URL | `https://monthly-budget-manager-weld.vercel.app/account/delete` |
| Can users request deletion of some data without deleting the account? | **Yes**: any entry can be deleted in the app |

### Data types: tick exactly these

| Category → Data type | Collected | Shared | Processed ephemerally | Required or optional | Purposes |
|---|---|---|---|---|---|
| Personal info → **Email address** | Yes | No | No | Required | **Account management**, App functionality |
| Financial info → **Other financial info** (income, expense, savings, investment, loss, lent/borrowed amounts and categories) | Yes | No | No | Required | **App functionality** |
| App activity → **Other user-generated content** (free-text notes, names of people entered under Lent/Borrowed) | Yes | No | No | Optional | **App functionality** |

Leave everything else **unticked**: location, contacts, photos, files, device or
other IDs, app interactions, crash logs, diagnostics, web browsing, purchase
history, payment info, credit score, health, messages, audio, calendar.

Why "Shared = No": data only goes to service providers that host it on your
behalf (Render, MongoDB Atlas, Vercel). Google's definition excludes those from
"sharing".

Passwords aren't a Data safety data type. They're stored only as bcrypt
hashes, as the privacy policy says.

### Security practices (shown on the listing)

- Data is encrypted in transit: ✅
- You can request that data be deleted: ✅
- Independent security review: leave unticked
- Committed to Play Families Policy: not applicable (18+ audience)

---

## Before submitting

- [ ] Phone screenshots uploaded (`store/screenshots/`, in numbered order)
- [ ] Reviewer account created and filled in under App access
- [ ] Support email set
- [ ] `app-release.aab` uploaded to **Testing → Closed testing**
- [ ] 12+ testers opted in, 14 days elapsed → apply for production access
- [ ] For each later update: bump `versionCode` in `android/app/build.gradle`, run `npm run aab:release`
