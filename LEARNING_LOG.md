# My Color Baths learning log

## December 2, 2026 · What makes a print repeatable?

I want to make a print where a pool of yellow can drift into a dark red band. In Photonic I could place something on the paper to interrupt the light. Here I have a different question for each spot on the page. How much color builds up here, and how gradually does it fall away?

I can follow one part of the code now. When I press **Generate print**, the studio picks a number called a *seed*. In `print.js`, the `recipe` function uses that number to make a sequence of choices, including where a band crosses the page and how wide it is. The same starting number gives me the same sequence. That matters to me as an artist because I can find a composition by chance and then spend time printing it. I can bookmark the full studio URL to keep the seed **and** my edits.

**One color relationship I’m learning.** My screen makes color with red, green, and blue light. Color Baths models dye on paper. Where the recipe builds up yellow dye, the renderer lowers the blue channel. Red and green together read as yellow. That gives me a way to read the code: a smaller blue value can be the reason a patch looks more yellow.

**My next print experiment.** I’ll find a ribbon with one edge I like and bookmark it. Then I’ll keep the seed and exposure steady and move only Diffusion. I want to see where the edge starts to disappear into the paper and whether I prefer the print just before or just after that point.

## December 2, 2026 · Printing a series with the same settings

I want to see how different compositions look on the same paper with the same color family. My old Generate button picked a seed and copied its suggested settings into every control. That explained why my exposure kept changing.

Now I can use **Generate with my settings** to change just the composition seed. **Randomize all** also picks the printing settings. In a browser check, a Viridian print at exposure 151 changed composition and kept its settings. Putting the original seed back produced the same pixels as the first print. I can use that repeatability to compare two prints and know which choice made the difference.

## December 2, 2026 · What moves during an exposure?

I was thinking of diffusion as the way to get a fluid edge. Reading about Lea Colombo’s darkroom work gave me another question. What if the light moved while the paper was being exposed? In the code today, a ribbon gets wider or softer, but it stays in one place. I checked 128 seeds. All used three to five layers. There is room for a print made from one slow gesture with a lot of paper showing. [Colombo on working with light and form](https://www.cos.com/en-de/features/people/interview-lea-colombo-ss22-collection)

My next experiment would be three proofs from a single seed. I would hold the color, paper, and total exposure steady and change how far the light travels. A flow field is a set of directions across the page. I could use it to guide the path of an exposure. Averaging the light along that path would let me compare the shape of the trail without making a longer path automatically darker. [Tyler Hobbs on flow fields](https://www.tylerxhobbs.com/words/flow-fields)

I also learned why the surface deserves a separate experiment. Albarrán Cabrera describe light passing through printed gampi paper and reflecting from gold behind it. For a digital study I could try a warm backing that shows through pale passages. I would judge the exported study on an actual sheet as well as on screen. [Albarrán Cabrera on their printing process](https://www.artdoc.photo/articles/the-golden-leaves)

## December 2, 2026 · Moving one exposure

I can now send the first light gesture along a curved path. Each sampled position gets a fraction of the exposure time. The slow start places several samples close together, so one end can feel heavier. Some seeds leave this gesture alone on the page. My first comparison is to hold the seed and paper steady and change Travel.

## December 2, 2026 · Comparing three proofs

A test strip lets me make one decision at a time. Still, Short travel, and Long travel use the same seed, paper, and exposure. Selecting a thumbnail applies its travel distance to the main print and its export. Each thumbnail calls the same renderer as the full print.

## December 2, 2026 · Printing over a warm backing

Light reflected by a backing travels through my image on the way down and again on the way out. I used that idea to make a warm backing most visible where the image is thin. I checked that bare paper is warmer and that all three stocks can appear in the generator. I can compare them with the Paper stock test strip.

## December 2, 2026 · Developing three dyes

I gave cyan, magenta, and yellow slightly different responses to exposure. As light builds up, the dyes gain density at different rates, so a warm overlap can shift hue as it darkens. These curves are an artistic approximation. I checked an old bookmarked recipe against the earlier renderer and compared the three exposure levels. I can now switch between Classic and Layered, and judge the same print at three doses.

## December 2, 2026 · Leaving the margin white

I can give the image a warm backing and still present it inside a near-neutral margin. My new Maxima and Velvet studies share a bright base. I used deeper shadows for Maxima and gentler contrast for Velvet as visual approximations. I can compare them at the same exposure in the paper proof strip. [Fujifilm paper guide](https://www.fujifilm.com/us/en/business/photofinishing/paper-lab-products)

## December 2, 2026 · Comparing named finishes

I can print the same seed on three Fujicolor Crystal Archive Type DPII finishes. My digital studies use a deeper shadow for Glossy, a fine irregular texture for Lustre, and a fine repeating texture for Silk. I checked that the five paper choices produce five distinct renderings. These are screen interpretations. [Fujifilm Type DPII paper guide](https://www.originalphotopaper.com/wp-content/uploads/2025/02/PIB-DPII.pdf)

## December 2, 2026 · Writing my studio guide

I traced a print from seed to dye density to paper. My guide includes an experiment I can repeat to compare travel and diffusion. [Studio guide](wiki/Home.md)

## December 2, 2026 · Reading beside my print

I can now open Wiki in the studio header, read about a setting, and return to the same print. The guide uses the same paper tones and type as the studio.

## December 2, 2026 · Cropping for a phone

I chose six common mobile screen proportions and export at three times their reported dimensions. The crop keeps the artwork proportional and trims the paper border. [Worldwide mobile screen sizes](https://gs.statcounter.com/screen-resolution-market-share/mobile/worldwide)

## December 2, 2026 · Choosing an export frame

I can compare the phone or desktop crop before preparing my file. The Duo has separate outer and unfolded frames. I keep the target pixel dimensions fixed when I add a border, so the artwork fits inside the chosen frame.

## December 2, 2026 · Showing when a file is ready

I reused the filled studio button style for Download PNG. Its darker background shows me which action to take once my file is ready.

## December 2, 2026 · Setting type for the studio

I used JetBrains Mono for the controls and measurements, and system sans serif for longer wiki passages. Giving previews their own sizing rules lets the print, proof strip, and export crop share a page without competing for space.

## December 2, 2026 · Publishing the studio

I can share a public studio link with a saved print recipe in the URL. GitHub Pages serves the files from main, and the visitor’s browser renders the print.

### 2026-12-03
I can keep six recipes in the open studio. I checked that returning to a thumbnail restores its recipe and keeping an edited exposure respects the six-print limit.

### 2026-12-03
I put Surprise me first for open exploration. I checked that New composition changes the seed while keeping the printing controls steady.

### 2026-12-03
I can pick the same patch on each proof. I checked that its first row matches the corresponding pixels from a full-width export render.

### 2026-12-03
I arranged the panels in printing order and added live slider values. I checked the panel order, an exposure readout, and the exact recipe passed to the clipboard action in a browser test.

### 2026-12-03
I aligned the desktop header to the displayed paper. A resize observer tracks the paper and its column as the available space changes. I checked the header edges in a browser with both print orientations and a narrow layout.

### 2026-12-03
I shared the paper’s left inset between the header and footer so their rules frame the print at the same width. I checked both edges in Edge with portrait and landscape prints at desktop and narrow widths.

### 2026-12-03
I added a message directly below Keep proof because a duplicate recipe leaves the thumbnails unchanged. I checked in Edge that an existing print shows a duplicate message, a changed exposure clears it, and keeping the new exposure confirms the addition.

### 2026-12-03
I checked that following another recipe in the same tab updates the visible study and exposure. The browser regression page exercises that navigation again.

### 2026-12-03
I kept two exposures of one composition and checked that the changed exposure appears on its thumbnail and produces a different export name.

### 2026-12-03
I used an unexposed corner as a paper sample for wallpaper borders. I checked that the margin varies across the row and a framed sheet preserves the original canvas pixels.

### 2026-12-03
I changed the crop during an export and checked that the old job released the button and left no ready message or download.

### 2026-12-03
I checked that a future version leaves its URL intact and shows a recovery action, while an old link without a version still loads the legacy recipe.

### 2026-12-03
I checked that the detail outline reaches the same bottom-right corner as the sampled patch and disappears when proofing closes.

### 2026-12-03
I captured a small reference print for each recipe version and checked that a cropped region reproduces every corresponding pixel on the sheet.

### 2026-12-03
I measured ten five-stock detail comparisons at 38–44 ms each in desktop Edge at a narrow viewport. I checked that ten slider events in one burst now schedule one draw using the final position. Physical phone speed still needs measurement.

### 2026-12-03
I checked that the studio guide opens and covers keeping, inspecting, and sharing a proof. The repository guide now links to that same text.

### 2026-12-03
I separated the reason for building Color Baths from the steps for using it. I checked that the local guide opens with the project context and that its instructions address the visitor directly.
I gave cameraless color and learning JavaScript equal weight in the opening, and verified the revised paragraph in the local guide.

I revised the guide opening to explain my reasons in my own voice. I checked that the edit was confined to the introduction in the studio page.

I connected the studio introduction to my photography background and to two works that informed its treatment of paper and moving light. I checked that both references appear before the printing instructions in the local guide.

I moved my artist statement under About Color Baths at the end of the Guide so the first section explains how to make a print. I checked that both the new guide address and the earlier wiki bookmark open the renamed dialog.

### 2026-12-03
I added a brief fade from the paper base when a print develops. The browser changes the canvas opacity while the finished pixels stay available for export. I checked both generation buttons, reduced motion, and identical canvas data before and after the reveal.

### 2026-12-04
I stopped using the displayed paper width to position the studio header and footer. A shared responsive page width keeps the controls steady while I rotate the sheet. I checked both orientations at three window widths.
