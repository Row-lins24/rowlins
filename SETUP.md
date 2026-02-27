# Jerry Rowlins Portfolio — Setup & Deployment Guide

## 📁 File Structure
```
portfolio/
├── index.html          ← Every page section lives here
├── css/
│   ├── style.css       ← All styling, layout, color palette
│   └── animations.css  ← All motion, reveals, keyframes
├── js/
│   └── main.js         ← All JavaScript interactions
└── SETUP.md            ← This file
```

---

## ✉️ STEP 1 — Set Up the Contact Form (2 minutes)

Your form uses **Formspree** — a free service that delivers form
submissions directly to your Gmail. No server or backend needed.

1. Go to **https://formspree.io**
2. Click **Get Started** → sign up with your Gmail
3. Click **+ New Form**
4. Name it "Portfolio Contact"
5. Set the email to `jerryrowlins24@gmail.com`
6. Click Create Form
7. **Copy your Form ID** — it looks like `xrgpkqnb`
8. Open `index.html` in VS Code
9. Find this line (around line 220):
   ```html
   action="https://formspree.io/f/YOUR_FORMSPREE_ID"
   ```
10. Replace `YOUR_FORMSPREE_ID` with your actual ID:
    ```html
    action="https://formspree.io/f/xrgpkqnb"
    ```
11. Save the file. Done. ✅

Every message sent through your portfolio form will now
arrive in **jerryrowlins24@gmail.com** within seconds.

**Free plan:** 50 messages/month (plenty for a portfolio).
**Paid plan:** Unlimited — only if you need more.

---

## 🖼 STEP 2 — Add Your Photo (optional but recommended)

1. Create an `images/` folder inside your portfolio folder
2. Add your photo as `jerry.jpg` (or any name)
3. In `index.html`, find:
   ```html
   <span class="photo-initials">JR</span>
   ```
4. Replace it with:
   ```html
   <img src="images/jerry.jpg" alt="Jerry Rowlins" style="width:100%;height:100%;object-fit:cover;" />
   ```

---

## 🔗 STEP 3 — Add Project Links

In `index.html`, find the three `<a href="#" class="proj-link">` tags
and replace `#` with the actual URLs of your live projects or GitHub repos.

---

## 🌐 STEP 4 — Deploy & Host (pick one)

### Option A: GitHub Pages (FREE — Recommended)
This is the fastest way to go live.

1. Create a free account at **https://github.com**
2. Create a new repository named `jerryrowlins` (or your preferred name)
3. Upload all your portfolio files:
   ```bash
   git init
   git add .
   git commit -m "Launch Jerry Rowlins portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/jerryrowlins.git
   git push -u origin main
   ```
4. Go to your repo → **Settings** → **Pages**
5. Under Source, select **main** branch → **/ (root)** → Save
6. Your site goes live at:
   `https://YOUR_USERNAME.github.io/jerryrowlins/`

### Option B: Netlify (FREE — Drag & Drop)
Even easier — no terminal needed.

1. Go to **https://netlify.com** and sign up free
2. Drag your entire `portfolio/` folder onto the Netlify dashboard
3. Site goes live instantly with a Netlify URL
4. Optionally set a custom domain

### Option C: Vercel (FREE)
1. Go to **https://vercel.com**
2. Connect your GitHub account
3. Import your portfolio repository
4. Click Deploy — live in 60 seconds

---

## 🌍 STEP 5 — Custom Domain (optional)

Want `jerryrowlins.com` or `amazani.co.ke`?

1. Buy a domain from **Namecheap** (~$8/year) or **Kenya Web Experts**
2. In Netlify or Vercel: Settings → Domains → Add your domain
3. Follow the DNS instructions provided
4. Your site is live on your custom domain within 24 hours

---

## ✏️ Updating Your Portfolio

To change text, add projects, or update colors:

- **Text & Sections:** Edit `index.html`
- **Colors:** Edit the `:root` block at the top of `css/style.css`
- **Animations:** Edit `css/animations.css`
- **Behaviors:** Edit `js/main.js`

After editing, just push to GitHub again:
```bash
git add .
git commit -m "Update portfolio"
git push
```
GitHub Pages auto-deploys within 1–2 minutes.

---

## 📞 Contact Info In This Site

| Field   | Value |
|---------|-------|
| Email   | jerryrowlins24@gmail.com |
| Phone   | +254 110 563 865 |
| GitHub  | @jerryrowlins |
| Location| Nairobi, Kenya |

---

Built with pure HTML · CSS · JavaScript. No frameworks. No build tools.
Just craft.
