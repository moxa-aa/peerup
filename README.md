# PeerUp

A peer learning platform for students: ask the questions you are stuck on, get worked
solutions from classmates who already cracked them, and find a study buddy.

Built as the **website unit** of a digital campaign proposal for XCAT1203
(Introduction to Multimedia), UOW Malaysia — the campaign promotes a short film series
about students who start a free tutoring channel and end up with an official school
Peer Learning Program.

## Running it

No build step, no backend. Either open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Landing page — single viewport, full-bleed video background |
| `feed.html` | Question feed with search, subject filter and sorting |
| `question.html` | A question with its answers, voting and "mark as solution" |
| `ask.html` | Post a new question |
| `buddies.html` | Study buddy board — browse, request, add yourself |

`styles.css` holds the landing design system; `app.css` layers the inner-page styling on
top of it. `main.js` runs the landing (mobile menu, stat count-up) and `app.js` runs
everything else.

## Data

All content lives in the browser's `localStorage` under the key `peerup.v2`, seeded with
example questions and buddies on first visit. Nothing is sent anywhere and there is no
shared database — this is an interface prototype for the campaign, not a production
service. Clearing site data resets it to the seed.

## Credits

- Display typeface: **BubbledotICG-FinePos**, served by
  [OnlineWebFonts](https://www.onlinewebfonts.com/fonts) and licensed **CC BY 4.0**.
- UI typeface: [Inter](https://fonts.google.com/specimen/Inter).
- Icons: [Font Awesome 6.5.2](https://fontawesome.com) (free tier).
