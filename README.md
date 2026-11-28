# जन्मदिन की हार्दिक शुभकामनाएँ, Mummy

A short, bilingual birthday page for Ishika's mother. Hindi and English sit side
by side; the cake interaction is fully English. Built at `~/Projects/mom/`, so the
original Ishika project in `~/Documents/FORHERBDAY/` is untouched.

Four short stops only: the cover, three things from the heart, the cake, and a
small letter. No long essay and no invented memories.

## Edit before sending

All visible copy lives in `src/data/content.js`:

- `site.candles` sets the number of candles.
- The letter in `letter.lines` is the place to make it more personal if you want.
- No photo slots are needed. The pressed rose is decorative artwork only.

## Run

```bash
cd ~/Projects/mom
npm run dev
npm run build   # output in docs/
npm run preview
```

Live: http://ishus.home.kg/ (custom domain; GitHub also serves
https://kavy-codes.github.io/mummy-birthday/)

Dependencies are installed locally. The built site lives in `docs/`, which is
also the GitHub Pages source. GitHub Pages is served over HTTPS, so the microphone
option works on phones.

## Cake

- Microphone: real breath detection with room calibration and a cooldown.
- Press & hold button: works everywhere, including without mic access. A single
  tap also blows out one candle.
- Each candle can be tapped directly; "Light them again" resets everything.
- All candles out → short pause → confetti and the birthday wish.

Lenis gives the page its smooth, weighty scrolling, including anchor links. GSAP
drives the parallax, soft reveals and candle sway. canvas-confetti handles the
celebration and the little rose surprise. Reduced-motion preferences are respected.
See `DESIGN_NOTES.md` for the design rules behind the look.
