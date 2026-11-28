# Design notes, what changed and why

The websearch tool is blocked in this environment (402), so references were read
directly from the source sites instead.

## Sources consulted
- Interaction Design Foundation (ixdf.org): *Repetition, Pattern and Rhythm*,
  *The Grid System*, *Principle of Consistency and Standards*, *KISS*, and
  *Shneiderman's Eight Golden Rules*.
- Awwwards editorial site examples for pacing, restraint and visual rhythm.

## Laws applied
- **Repetition / rhythm:** one rounded-rectangle language (22 to 28px radius) on
  every card, one hairline weight, one pill shape on every button and nav item.
  The same 8px-based spacing step is used throughout.
- **Grid / alignment:** a single centred column (`max-width: 680px`) on phones;
  the desktop view only changes column count, never the alignment or rhythm.
- **Consistency:** every section uses the same eyebrow → title → body order and
  the same reveal timing. No section gets its own visual dialect.
- **KISS:** four short stops only. No long essay, no fabricated memory, no
  extra controls. Hindi and English together, with Mummy used
  naturally across the page.
- **Proximity:** each heading sits close to its own content; generous space
  separates groups. Touch targets stay ≥ 44px.

## Palette
One continuous analogous palette, so sections blend instead of cutting:

| Role | Colour | Use |
|---|---|---|
| Base | `#FAF5EF` | warm ivory canvas |
| Blush | `#EAD5CE` | hero and footer wash |
| Rose | `#C99A96` | headings, primary buttons |
| Clay | `#B9837A` | accents, secondary text |
| Gold | `#D6B98A` | fine detail, glow |
| Ink | `#554341` | body copy (soft, not black) |

Roughly 60% warm neutrals, 30% rose/clay, 10% gold. No saturated accents, no
near-black text, no hard colour-block transitions between sections.

## Softness and cinema
- Rounded corners everywhere; no sharp 1px high-contrast boxes.
- Shadows are wide, low-opacity and warm (`rgba(120,80,70,0.06 to 0.10)`), never dark.
- Two large blurred ambient glows drift with scroll; a faint paper grain and
  slow-falling dust sit over the page.
- GSAP scrub gives the rose, title and glows different scroll speeds (depth).
  Entrances are long (1.1–1.4s) and eased; nothing snaps.
- `prefers-reduced-motion` disables all of it.

## Cake
The original three-tier cake is back, redrawn as SVG: candles sit on the top tier
and on the middle-tier shoulders, all rendered after the tiers so no flame is
clipped or overlapped. The earlier glitches (crowded candles, harsh dashed bands,
flicker fighting the layout) are gone. Mic detection, press-and-hold, individual
candle taps and relight are unchanged and verified.
