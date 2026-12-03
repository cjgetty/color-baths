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

**Full-sheet PNG** renders the current sheet at 2400 × 3000 pixels, or the landscape equivalent. At 8 × 10 inches that gives me 300 pixels per inch.

## How a print develops

1. **Draw the recipe.** The seed starts a repeatable sequence of numbers. Those numbers choose each gesture’s position, direction, width, length, and strength. Some seeds leave a single gesture on the page.
2. **Shape the light.** At each point on the paper, the renderer asks how much light each gesture contributes. A veil sweeps across one side of an edge, a bloom gathers around a center, and a ribbon forms a band. A bending centerline and gradual falloff give them fluid contours.
3. **Move the first gesture.** The light follows a field of directions across the sheet. Each sampled position gets a fraction of the allotted exposure. Closely spaced samples at the slow end can make a dense pool; farther apart they can leave a tail.
4. **Build dye density.** Each gesture contributes cyan, magenta, and yellow in proportions chosen by the color family. At an overlap the contributions add. Cyan absorbs red, magenta absorbs green, and yellow absorbs blue. Two bright passages can meet in a deep shadow.
5. **Develop the sheet.** Exposure scales the dose, filtration adjusts color balance, and paper response controls how the dyes gain density. The stock turns these densities into visible red, green, and blue values. The unexposed margin shows the paper base.
6. **Resolve the surface.** Seeded variation supplies fine grain and texture. Proofs, preview, and export sample the same composition in paper coordinates. The larger export resolves finer detail.

**One experiment I can repeat.** Bookmark a print. Select Still and raise Diffusion. Watch how both sides of a band soften. Reopen the bookmark and select Long travel. Look for a directional tail. These two prints let me distinguish a soft edge from a moving exposure.

The recipe and exposure math live in [print.js](../print.js). The controls, proof strips, bookmarks, and export live in [studio.js](../studio.js).

In Export settings I choose a print, phone display, or desktop size, then choose whether to include the paper border. The preview shows the centered crop. Prepare PNG creates the file; Download PNG saves it when I choose.
