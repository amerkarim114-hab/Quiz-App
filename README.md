<!-- ak-author -->
<p align="center">
  <a href="https://eng-amer-karim.vercel.app"><img src="author.png" width="88" height="88" alt="Eng. Amer Karim"></a><br>
  <a href="https://eng-amer-karim.vercel.app"><b>Eng. Amer Karim</b> — Senior 2027 · One Day or Day One</a>
</p>

---

# Quiz App - Amer Karim

A timed HTML quiz built with plain HTML, CSS and JavaScript. No framework, no build step.

Live: https://amerkarim114-hab.github.io/Quiz-App/

## How it plays

Nine HTML questions, twenty seconds each. Pick one of four answers and press
**Submit Answer** (or press Enter). The right answer turns green and a wrong pick turns
red, the dot for that question updates, and the next question loads. At the end you get
the score, the percentage, a label (Perfect / Good / Bad) and your best score, which is
kept in `localStorage`.

## Files

```
index.html      markup shell
style.css       design tokens, layout, states
app.js          quiz engine: loading, timer, scoring, results
questions.json  the question bank
```

## Engineering notes

- Questions are loaded with `fetch` from `questions.json`, so the bank can be edited
  without touching the JavaScript.
- One timer per question, cleared on every transition; running out of time marks the
  question wrong and moves on.
- Keyboard: `1`-`4` select an answer, `Enter` submits.
- Score state is per run; the best percentage survives a reload in `localStorage`.
- Accessible radios inside a labelled group, `aria-live` on the question and results,
  a visible timer and reduced-motion support.

Built by Amer Karim, Cairo.
