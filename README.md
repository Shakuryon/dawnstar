# Donjamin France (Dawnstar) | Demo Site

A one-page demo website for voice actor and casting director **Donjamin France** (brand: Dawnstar), built by [ShakurWebsites](https://www.shakuryon.com).

## Concept (v2)

- **Title screen.** "DAWNSTAR" rises, fades and glows with a bloom across the screen (Dark Souls style), with drifting grace motes, teal GN particles, fog and a slow ring. "Press any key" (or "Tap to begin") blinks softly, then asks "Enter with music?"
- **One UI system.** Every button, panel and nav item shares the same soft, hairline-framed build (inspired by Elden Ring: Nightreign's UI). Only the tint shifts with the scroll, from moonlit blue to dusk lilac to grace gold.
- **Cut-in card.** A hand-drawn SVG torn slash in Things Betwixt tones, with Donjamin's cut-out headshot popping out of the band and two Dawnstar stars.
- **Blue-hour hero.** Close to night, but a warm "Letter Home" glow already sits on the horizon. The sun waits behind the ridges and crests at the letter.
- **Letter contact form.** Netlify Forms (works once deployed on Netlify), with a wax-seal "Seal & send" button.
- **Full footer** with navigation, a directory, connect links, accessibility controls (reduce effects, music) and the credit.

## v1 concept

- **Night to dawn scroll.** The page starts in a deep violet night, flips with a burst of light at the midpoint, and ends on a sunrise (inspired by a reference photo of a small, bright sun over layered purple mountains).
- **Eye cut-in hero.** A stylized close-up of his eyes slashes in, Persona 5 style, made with plain image processing (no AI brushes) in his purples and golds.
- **Name-entry intro.** A soft, otherworldly name screen types "Dawnstar" before the page opens.
- **Letter contact section.** Warm gold dawn light on a paper letter, an acoustic, nostalgic sunrise feeling.

## Structure

```
public/
  index.html
  styles.css
  media.css
  index.js
  assets/
    character-reel.mp3      (his reel, 1:20)
    headshot-original.png   (source for the cut-in, 411x389)
    donjamin-cutout.webp    (cut-out, graded headshot for the cut-in)
    fonts/RiseOfKingdom.woff2  (title font, Freeware by Vladimir Nikolic via FontSpace; license in fonts/)
    audio/                  (drop the optional music here as dawnstar-theme.mp3)
```

Flexbox only (no CSS grid). Fonts: Rise of Kingdom (titles), Cinzel (UI), Alegreya (body), IM Fell English (letter).

View it through a local server (for example `python -m http.server` inside `public/`), since browsers block web fonts on `file://`.

## TODO before launch

- [ ] Real links for Casting Call Club, Bluesky, TikTok, Discord, and a contact email (placeholders use `href="#"`)
- [ ] Confirm or rewrite the letter copy and the About bio line
- [ ] Narration, animation and video game demo files (sealed slots for now)
- [ ] Higher-resolution photo of Donjamin to re-make the eye cut-in sharper
- [ ] Credits: replace the two "In Production" entries once he can share titles
- [ ] Canonical URL and og:image
- [ ] Music track at `public/assets/audio/dawnstar-theme.mp3`

Website created by [ShakurWebsites](https://www.shakuryon.com)
