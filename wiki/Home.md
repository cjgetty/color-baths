# Color Baths studio guide

When I find a print I want to work on, I bookmark the full URL first. Then I open **Compare proofs → Paper stock** and look at the same dark overlap and the same patch of bare margin in every thumbnail. That gives me two places to look while everything else stays steady.

## Choosing paper

These are digital studies of photographic papers. A PNG can suggest a finish through tone and texture. How glossy the finished object looks also depends on the sheet I actually print on.

| Paper base | What I look for in Color Baths |
| --- | --- |
| Fujicolor DPII Glossy | Deep shadows and a comparatively smooth surface. I look inside the darkest overlap for detail. |
| Fujicolor DPII Lustre | Fine, irregular texture. I compare an even wash against the same area on Glossy. |
| Fujicolor DPII Silk | A small repeating weave. I look at the full-size export to see its pattern. |
| Fujicolor Maxima | Strong density and a deep black point. Dense overlaps give me the clearest comparison. |
| Fujicolor Velvet | A raised black point and gentler contrast. A dark pool can separate from its surroundings differently here. |

The paper names come from Fujifilm. The tonal choices above describe our renderer. [Fujifilm Type DPII finishes](https://www.originalphotopaper.com/wp-content/uploads/2025/02/PIB-DPII.pdf) · [Fujifilm professional paper range](https://www.fujifilm.com/us/en/business/photofinishing/paper-lab-products)

## Working the controls

**Generate with my settings** draws a fresh composition using my printing choices. **Randomize all** chooses both. To reprint the same gesture, I leave the seed alone and change one setting.

| Setting | What it does |
| --- | --- |
| Composition seed (0–4294967295) | Starts a repeatable sequence. Typing a seed keeps my printing settings. Bookmarking the full URL saves both. |
| Paper format | Frames the composition as 8 × 10 portrait or 10 × 8 landscape. |
| Paper base | Selects the surface and tonal study described above. |
| Color family | Marigold, Ultramarine, Carmine, Viridian, and Mulberry each supply four dye mixtures. Their overlaps produce additional colors. |
| Paper response | Classic uses a common response curve. Layered lets each dye gain density at a different rate. A warm overlap can change hue as I increase exposure. |
| Exposure (40–160) | Scales the dose. At 100 the multiplier is one. Increasing it generally darkens exposed areas. |
| Magenta filtration (−50 to 50) | Raising it weakens magenta buildup and lets more green appear. Zero is neutral. |
| Yellow filtration (−50 to 50) | Raising it weakens yellow buildup and lets more blue appear. Zero is neutral. |
| Light travel (0–100) | Zero holds the first gesture still. Increasing it spreads that gesture’s exposure along a longer curved path. |
| Diffusion (10–100) | Softens the transition across a gesture’s edge, even when travel is zero. |
| Paper grain (0–100) | Controls fine surface variation. A quiet midtone in the full-size export is a good place to inspect it. |

**Compare proofs** holds the composition steady. Light travel compares 0, 35, and 85. Paper stock compares all five surfaces. Exposure series compares 50, 100, and 150. Selecting a thumbnail applies that setting to the main print.

**Export print · PNG** renders the current sheet at 2400 × 3000 pixels, or the landscape equivalent. At 8 × 10 inches that gives me 300 pixels per inch.
