# A Little Surprise For Sweta ❤️

## 📧 EmailJS Setup (to get notified at varunduvva@gmail.com)

You'll receive **2 emails**:
1. **Instantly** when Sweta clicks YES ❤️
2. **After** she finishes picking the date, time & activity

Follow these steps (free, takes ~5 minutes):

---

### Step 1 — Create a free EmailJS account
Go to https://www.emailjs.com and sign up (free tier: 200 emails/month).

---

### Step 2 — Add an Email Service
1. Dashboard → **Email Services** → **Add New Service**
2. Choose **Gmail**
3. Click **Connect Account** → sign in with `varunduvva@gmail.com`
4. Copy the **Service ID** (looks like `service_xxxxxxx`)

---

### Step 3 — Create an Email Template
1. Dashboard → **Email Templates** → **Create New Template**
2. Set it up exactly like this:

   - **To email:** `{{to_email}}`
   - **Subject:** `{{subject}}`
   - **Body (plain text):**
     ```
     {{message}}
     ```
3. Click **Save**
4. Copy the **Template ID** (looks like `template_xxxxxxx`)

---

### Step 4 — Get your Public Key
1. Dashboard → top-right avatar → **Account**
2. Copy your **Public Key** (looks like `AbCdEfGhIjKlMnOp`)

---

### Step 5 — Paste the keys into script.js
Open `script.js` and replace these 3 lines near the top:

```js
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← paste here
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← paste here
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← paste here
```

---

### Step 6 — Add sweta.jpg and deploy
1. Drop `sweta.jpg` into the folder
2. Push to GitHub
3. Import on https://vercel.com → click Deploy
4. Share the live URL with Sweta 💕

---

## 🌸 Page Flow
1. **index.html** → Welcome
2. **message.html** → Typewriter love message
3. **question.html** → Will you go on a date? (runaway NO button!)
4. **celebration.html** → YAYYYY 🎉
5. **date.html** → Pick a date
6. **time.html** → Pick a time
7. **activity.html** → Choose the activity
8. **summary.html** → Final date card ❤️ *(summary email sent here)*

---

Made with ❤️ by Varun
