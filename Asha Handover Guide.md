# Asha (GlobalNurse) — Handover Guide

Welcome! This guide explains how your website works and how to manage it **without any coding tools**.
Everything happens in your web browser, and Claude can help you with every step.

**Tip:** Create a Project in claude.ai called "Asha" and add this guide to it. Then Claude always knows how your site is set up.

---

## 1. Your website at a glance

| What | Where |
|---|---|
| Live website | https://asha-nurse.vercel.app |
| Edit content (articles, pages, products) | **Sanity Studio**: https://asha.sanity.studio |
| The code | GitHub: `github.com/YOUR-USERNAME/asha` |
| Hosting, keys and domain | Vercel: https://vercel.com → project **asha** |

The site has three sections:
- **Guidance** — articles for nurses
- **Community** — a forum where users post discussions and replies
- **Shop** — products

---

## 2. Accepting the handover (do this once)

You need three free accounts. Use the **same email** for all of them if you can.

### a) GitHub (the code)
1. Create an account at https://github.com if you don't have one, and send your **username** to Mustafa.
2. You'll get an email: *"Mustafa-Said wants to transfer asha to you"*. Click **Accept** (within 1 day).

### b) Vercel (the hosting)
1. Go to https://vercel.com and choose **Continue with GitHub** (use the GitHub account from step a).
2. Accept the project transfer when you get the email/notification.
3. Check **asha → Settings → Git**: it should show your GitHub repo `asha`. If not, click **Connect Git Repository** and choose `asha`.

### c) Sanity (the content)
1. You'll get an invite email from Sanity. Click it and log in (e.g. with your GitHub or Google account). **Remember which login you used** — you must use the same one every time.
2. Go to https://www.sanity.io/manage → project **Asha** (ID `4fnznls9`).
3. Create your own key: **API → Tokens → Add API token** → name `vercel`, permission **Editor** → **Save**. Copy it immediately (it is only shown once).
4. In Vercel → **asha → Settings → Environment Variables**, edit `SANITY_API_WRITE_TOKEN`, paste your new token, and save.
5. Go to **Deployments** → the latest one → **⋯ → Redeploy**.

### d) Languages — no extra account needed
The site is in **English, Somali and Arabic**, and all translations are stored inside the project itself — there is no outside translation service and no extra account or key to set up. See "Change texts and translations" in section 3.

---

## 3. Everyday tasks

### Edit articles, pages, products or categories
1. Open **https://asha.sanity.studio** and log in.
2. Choose what to edit on the left (e.g. *Article*), make your changes, and click **Publish**.
3. The website updates by itself within about a minute. No code, no deploy.

### Change texts and translations (English, Somali, Arabic)
Visitors choose the language with the **English ▾** menu at the top of the site.
- **Article texts** (titles, excerpts, article content): translate them in **Sanity Studio**. Each article has separate fields for Somali and Arabic (for example *Title (Somali)*, *Title (Arabic)*, *Somali Content* and *Arabic Content*). If a field is empty, the English text is shown instead.
- **Site texts** (menu, buttons, headings, footer): these are in the code, in the file `lib/translations.ts`. Ask Claude Code, for example:
  *"Change the 'Get Started' button text in English, Somali and Arabic to …"*
  Claude updates all three languages and opens a pull request for you to check and merge.

### Change the design or how the site works (with Claude)
1. Go to **https://claude.ai/code** and connect your GitHub account the first time.
2. Choose the **asha** repository.
3. Describe what you want in plain words, for example:
   *"Make the 'Get Started' button on the home page green."*
4. Claude makes the change and opens a **pull request** on GitHub.
5. On the pull request page, wait for Vercel's comment and click the **Preview** link. Check that everything looks right.
6. If it's good, click **Merge pull request** → **Confirm merge**. Your live site updates in 2–3 minutes.
7. If it's not right, tell Claude what to fix — or close the pull request and nothing changes on the live site.

> Nothing reaches the live website until **you** click Merge. The Preview is a safe place to check first.

### See if the site is working / find errors
Vercel → **asha → Deployments**. The top deployment marked **Production** should say **Ready**.
If it says **Error**, click it, copy the build log, and paste it to Claude.

---

## 4. Keys and secrets — important rules

- Keys (like the Sanity token) are stored **only in Vercel → Settings → Environment Variables**. Never put them in GitHub, emails or chat messages.
- If you think a key has leaked: create a new one (Sanity → API → Tokens), update it in Vercel, delete the old one, and redeploy.

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `4fnznls9` (public) |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` (public) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2024-01-01` (public) |
| `NEXT_PUBLIC_SITE_URL` | `https://asha-nurse.vercel.app` |
| `SANITY_API_WRITE_TOKEN` | **Secret** — lets users post in the Community |

---

## 5. Your own domain (optional)
To use an address like `globalnurse.com`: buy the domain, then in Vercel → **asha → Settings → Domains → Add**, and follow the DNS instructions Vercel shows. Claude can guide you.

---

## 6. Getting help from Claude — good questions to ask
- "Here is my handover guide. How do I change the text on the About page?"
- "My Vercel deployment failed, here is the log: …"
- "How do I add a new category in Sanity Studio?"
- "Explain what this pull request changes in simple words."

The code repository contains a file called **CLAUDE.md**. Claude Code reads it automatically, so it already knows the rules for this project (work on a branch, test the build, never commit keys).
