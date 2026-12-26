# Nilanka’s 1st Birthday Invitation

A minimalist, modern React + Vite birthday invitation in a soft **peach & lavender** palette, ready to host for **free on GitHub Pages**.

## Event Details Included
- **Name:** Nilanka (1st Birthday)
- **Date & Time:** Sunday, 3rd January 2027 · 6:00 PM – 10:00 PM (IST) · Cake cutting around 6:30 PM
- **Venue:** Canali Riverside Restaurant, Kallampara
- **Directions:** [Google Maps link](https://maps.app.goo.gl/9rWFvBtCi1QtmGUUA)
- **Family:** Daughter of Arjun & Abhirami · Best compliments from Aswin & Abhishek
- **Features:** Live countdown, auto-playing soft music-box theme music (`public/music/theme.m4a`), Google Maps directions, Google Calendar + `.ics` download, 42-photo chronological masonry gallery with swipeable lightbox, confetti wish burst, and one-tap share/copy link.

## Quick Local Run
```bash
npm install
npm run dev
```

## Updating Text, Names & Details
All text, dates, venue links, family names, photo captions, and optional RSVP settings live in **one file**:

```
src/config/invitation.js
```

To enable an optional RSVP button (WhatsApp or Google Form), set `rsvp.enabled` to `true` and paste your link in `rsvp.url`.

## Updating or Replacing Photos
1. Drop your photos into `public/photos/` (currently `photo-01.jpg` through `photo-42.jpg`).
2. Update the `src` filenames, captions, or `focus` crop positions inside `src/config/invitation.js`:
   - `photo-01` is featured in the hero arch.
   - `photo-02` to `photo-42` fill the masonry gallery chronologically.
   - Clicking any photo opens the full-screen lightbox across all 42 photos.
3. `og-preview.png` in `public/` is used for WhatsApp link previews.

## Hosting Free on GitHub Pages
A GitHub Actions workflow is already included at `.github/workflows/deploy.yml`.

1. Create a **public** repository on GitHub (e.g., `nilanka-birthday`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Nilanka 1st birthday invitation"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Wait ~1 minute for the Action to finish. Your live link will be:
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO/
   ```
5. **For crisp WhatsApp link preview images:** edit `index.html` and replace `./og-preview.png` in the `og:image` and `twitter:image` meta tags with your full live URL:
   ```html
   https://YOUR_USERNAME.github.io/YOUR_REPO/og-preview.png
   ```
   Push the change and WhatsApp will display the preview card when you share the link.
