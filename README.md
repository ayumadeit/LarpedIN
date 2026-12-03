# LarpedIN

A lightweight, zero-dependency satirical professional network and "thought leadership" post generator built with vanilla HTML, CSS, and JavaScript.

## Features

- **Interactive Feed**: Browse seeded posts, search by keyword/tag, like, comment, repost, save, hide, or delete your own posts.
- **Thought Leadership Post Generator**: Turn everyday events into LinkedIn-style posts with:
  - 8 personas (`LinkedIn Bro`, `Startup Founder`, `Corporate NPC`, `Tech Bro`, `Humble Brag`, `Motivational Guru`, `VC Brain`, `Open to Work`)
  - 5 cringe intensity levels (`1` to `5`)
  - Quick modifiers to regenerate, escalate cringe, add corporate buzzwords, shorten output, copy to clipboard, or publish directly to the feed
- **Client-Side Persistence**: Posts you create, reposts, and comments are saved in `localStorage` under `larped_posts`.
- **Multi-Tab Navigation**: Switch between **Home**, **My Network** (invitations and suggested connections), **Alerts**, and **Jobs** views, with responsive mobile navigation.

## Project Structure

- `index.html` — Application shell and asset links
- `style.css` — Responsive layout, cards, modal, and navigation styles
- `app.js` — State management, mock transformation engine (`larp`), and DOM rendering

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a static server (for example, `npx serve .` or `python -m http.server`).
