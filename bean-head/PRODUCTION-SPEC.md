# Production spec: 2.5D historical storytelling Short

Supplied for all new films on 2027-01-02. It comes first; older rules in `README.md` fill in what it does not cover.

## 1. Style
**Length: 59 seconds at the very most, measured on the recorded voice before any scene is built.**

A 60-second, fast, animated historical curiosity. Flat, expressive, ink-and-paper 2.5D puppets inside richly detailed, volumetric 3D places. Dryly humorous, matter-of-fact historical absurdity: a deadpan telling of an unbelievable true paradox.

## 2. Script (about 180-210 words)
| Time | Beat | What happens |
|---|---|---|
| 0-5 s | Paradox hook | Straight into the action with a jarring contradiction. No intro or greeting. "In [year], [person] did [absurd feat], and it almost [unintended result]." |
| 5-25 s | Escalation and the fool | The main character makes an apparently ridiculous or doomed decision; authorities or rivals mock; stakes multiply. |
| 25-40 s | "You see" pivot | "But you see, [name] wasn't crazy..." or "You see, what the officials didn't realize was..." |
| 40-55 s | Payoff | The hidden brilliance or unexpected consequence. The mockers are outsmarted. |
| 55-60 s | Irony punchline and loop | A witty, deadpan last line that runs back into the opening. |

## 3. Characters
- Flat illustrated cutouts in the 3D scene, always facing the camera, with real contact shadows on the ground.
- Large round heads (about 3.5 heads tall), stick limbs, thick slightly sketchy lines, flat or lightly textured fills.
- Stiff, hinged cardboard joints, not fluid bending. They hop, tilt and bounce when they move or gesture.
- Exaggerated faces: huge white eyes with tiny dot pupils, floating eyebrows that bounce above the forehead, simple gaping or scheming mouths.
- Never still: breathing, weight-shifting bobs, slight head tilts.

## 4. Places and camera
- Full, detailed 3D sets (cobbles, historic brick), volumetric light, particle dust, depth of field.
- High contrast: warm amber sunbeams and lanterns, or cool cyan moonlight through windows, against the flat inked characters.
- Constant subtle 3D camera motion: slow push-ins, low-angle pans, sweeping reveals.
- Rhythmic cuts every 3-5 seconds, on spoken punctuation and story beats.

## 5. Title and thumbnail
- 4 to 7 words, Title Case, a factual paradox or mystery: "The [Noun] That [Impossible Verb] [Context]". E.g. The Man Who Sued the Moon; How One Bad Map Created a Country.
- Thumbnail: character dead centre in a place, shocked or scheming, holding a glowing or noteworthy historical object; bold high-contrast text or none.

## 6. Sound and captions
- Narration: deadpan, slightly gravelly, middle-aged documentary style, dry rhythmic timing.
- Music: low, continuous caper music: pizzicato strings, ticking clocks, playful ostinatos.
- Sharp effects on action beats: till dings, wood thuds, paper rustle, gavel bangs, crowd murmurs.
- Captions: fast, 1 to 3 words, centre-bottom, bold sans-serif, key words in gold or cyan.

## 7. Atmosphere, captions and finishing (added by the channel owner)
- Blend the flat characters into the 3D depth with floating dust, film grain, light leaks and volumetric god rays. Done in code (`stool/atmos.js` and `shaft()`), not After Effects or Premiere.
- Captions: bold, centre-bottom, 1 to 3 words a pop, timed to the voice; key words gold `#F59E0B` or cyan `#06B6D4`.
- Music: one continuous low pizzicato or ticking-clock bed at -18 to -22 dB, never over the voice.
- Sound hits exactly on the cuts. Golden Stool: wood thud as the elders leave, drums and spear rattle on the warriors' reveal, cannon thump, a soft echoing near-silence at "But you see...".
- Export 1080x1920 (or 1080x1080). Check that the last frame runs cleanly into the first.

## How it fits the rules already in force
These are our readings of where the spec meets earlier decisions:
- **Voice:** the narrator stays the channel owner's own cloned voice, performed deadpan and dry. Other characters keep separate voices.
- **Characters:** `vendor/rick.js` stays as drawn. The hinged hop, tilt and bounce are made with its poses and movement.
- **Depth of field:** only on the far background, and faint. Faces, props and the ground near them stay sharp; earlier films were called blurry.
- **Light beams and dust:** allowed, but faint, never over a face, and no general haze.
- **Cuts:** every 3-5 s replaces the old limit of two hard cuts a scene. The camera still moves inside every shot.
- **Facts:** every film is true. Jokes and acting may be invented; numbers, names and outcomes may not.
