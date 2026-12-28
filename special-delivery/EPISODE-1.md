# Special Delivery, episode 1: "This Way Up" 

No narrator. **Bolt**: a huge, fearless goat courier. **Pip**: a tiny owl navigator, afraid of flying. **The black ship**: bird-shaped, silent, chasing them.

## Short version, the one being made (2026-12-28, user asked for 40-50 s)
49.7 s, four scenes in `cel/scene1.js` to `scene4.js`, sounds `cel1` to `cel4` in `sound.py` (cel1 loses 10.6-12.0 s).
**Why the black ship chases them:** Bolt collected his parcel without signing for it. The ship only wants the signature; Pip thinks it is a thief. Clue: the second claw waves a clipboard in scene 2.
1. 0:00 Falling. PIP: We're falling! We're falling! BOLT: We're not falling, Pip. We're delivering. Downwards. PIP: Then STEER! BOLT: I am steering! *(wheel comes off)* ...Huh.
2. 0:15 The parcel. PIP: Bolt? Why did it get dark? *(claw)* It wants the parcel! BOLT: Nobody touches the mail but the customer!
3. 0:23 The drop. BOLT: Got it! Pip! You have to fly! PIP: I'm scared of flying! BOLT: Pip... you're an owl! PIP: ...Oh. *(catches him)* I'm flying!
4. 0:37 The delivery. PIP: So who is it for? *(label: BOLT)* BOLT: Oh! My new steering wheel! PIP: You ordered it?! BLACK SHIP (tiny, polite): Sir, you forgot to sign. *(Bolt stamps it; the ship drops a second box, DO NOT OPEN, with eyes inside)* BOLT: Ooh! PIP: No.

**Hook for episode 2:** the DO NOT OPEN box.
**Voices picked (Google AI Studio, by Google's own descriptions, not by ear):** Bolt = Algenib (backup Fenrir), Pip = Leda (backup Puck), black ship = Achernar.

# The earlier two-minute script (kept for later episodes)
## 1. Falling (0:00-0:16)
*Alarms. Red lights. The mail ship drops towards a planet. Letters float everywhere. Bolt is laughing.*
- PIP: We're falling! WE'RE FALLING!
- BOLT: We're not falling, Pip. We're delivering. Downwards.
- PIP: Then STEER!
- BOLT: I am steering!
- *He turns the wheel proudly. It isn't attached to anything. He looks at it. His smile drops.*
- BOLT: ...Huh.

## 2. The manual (0:16-0:34)
*Pip floats upside down, tearing through the manual.*
- PIP: Page nine! In an emergency, pull the red lever!
- *Bolt pulls it. Silence. A cup of coffee slides out.*
- BOLT: Ooh. I love this ship.
- PIP: BOLT!
- *Bolt headbutts the dashboard. The engines cough, then roar. They level out just above the clouds.*

## 3. The parcel (0:34-0:50)
*Quiet. One small parcel sits in its own seat, wearing a seat belt.*
- PIP: What's in there that's worth all this?
- BOLT: Rule one, Pip. A courier never asks.
- *A huge shadow slides over them. Bolt's coffee trembles.*
- PIP: Bolt? Why did it get dark?

## 4. The black ship (0:50-1:16)
*Metal claws rip the back door off. Wind. The black ship fills the hole. Chase through falling rocks and lightning.*
- PIP: It wants the parcel! Just give it the parcel!
- BOLT: Nobody touches the mail but the customer!
- *He throws a sofa at it. Then a bathtub. Then a grand piano. The piano hits and plays one sad note.*
- PIP: It's holding something! I think it's a weapon!
- *A claw grabs the parcel. Bolt jumps out after it.*

## 5. The drop (1:16-1:41)
*Bolt rips the parcel free and hugs it. Then he looks down. Nothing under him.*
- BOLT: Pip! You'll have to fly!
- PIP: I'm scared of flying!
- BOLT: Pip... you're an OWL!
- *Pip looks at his left wing. His right wing. Long pause.*
- PIP: ...Oh.
- *He shuts his eyes and jumps. He drops like a stone. His wings snap open. He catches Bolt by the scarf, inches above the ground.*
- PIP: I'm flying. I'M FLYING!

## 6. The delivery (1:41-2:00)
*Golden evening. A tiny house on a hill. Their ship smokes behind them.*
- PIP: So who's it for?
- *He turns the label round. It says: BOLT.*
- BOLT: Oh! That's my new steering wheel.
- PIP: You ORDERED it?
- BOLT: Last week. Terrible delivery service.
- *Behind them the black ship lands softly. A hatch opens. A small metal arm holds out a clipboard and a pen.*
- BLACK SHIP (tiny, polite voice): Sign here, please.

## The seven looks (asked for on every video)
| Look | Where it is |
|---|---|
| Procedural instancing | loose mail, parcels and rocks scattered by rule; fur and feathers grown as thousands of strands |
| PBR textures | scanned metal, cloth, cardboard and rock (`mats.py`) |
| Clear coat | eyes, beak, nose, windscreen, dash lights, mug |
| Planar reflections | traced for real in metal, glass and glossy panels; scenes 3 to 6 need one clear mirror surface each |
| Emissive bloom | `finish.py` |
| Volumetric lights | shafts from window and lamps in `finish.py`; scene 4's searchlight and scene 5's clouds need real fog |
| Colour grading | `finish.py`, one setting per shot |

## Style change (2026-12-28)
The realistic 3D version was rejected as static. The episode is now a 2D cel cartoon in the American theatrical slapstick manner: bold ink, squash and stretch, painted mid-century backgrounds. Code is in `cel/`; first test is `cel/gag.js` (7.4 s).

Characters (2026-12-28, user's notes): Bolt has a normal human-like body, arms, legs and posture in goat form (hoof-tipped fingers, hooves), with a smile, teeth and tongue. Pip stays the size of a real bird. Drawn in `cel/figure.js`, sheet in `cel/sheet.js`.

Characters approved 2026-12-28. Scene 1 in the 2D style: `cd special-delivery/cel; python3 ../sound.py cel1 s.wav; node film.mjs scene1.js film out.mp4 s.wav`. Shared stagecraft (cabin, camera, actors, captions) is in `cel/play.js`.

## Voices and final build
Google Gemini 3.8 Flash TTS: Bolt = Algenib, Pip = Leda, black ship = Achernar. `voice/say.py` records (free plan: 3 requests a minute), takes are in `voice/takes`, `voice/place.py` times them and writes the mouths and captions (`cel/voice.js`), `episode.sh` joins everything.

**Version 3:** close-ups and cuts on the jokes (`cut()` lists in each scene), soft backgrounds, lit edges, sun rays, a tumbling fall, and a full score (`score.py`). Order: `sound.py` cel1-4 with `tune` muted, `score.py`, `voice/place.py`, `film.mjs` per scene, `episode.sh`.
