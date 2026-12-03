# My Color Baths learning log

## December 2, 2026 · What makes a print repeatable?

I want to make a print where a pool of yellow can drift into a dark red band. In Photonic I could place something on the paper to interrupt the light. Here I have a different question for each spot on the page. How much color builds up here, and how gradually does it fall away?

I can follow one part of the code now. When I press **Generate print**, the studio picks a number called a *seed*. In `print.js`, the `recipe` function uses that number to make a sequence of choices, including where a band crosses the page and how wide it is. The same starting number gives me the same sequence. That matters to me as an artist because I can find a composition by chance and then spend time printing it. I can bookmark the full studio URL to keep the seed **and** my edits.

**One color relationship I’m learning.** My screen makes color with red, green, and blue light. Color Baths models dye on paper. Where the recipe builds up yellow dye, the renderer lowers the blue channel. Red and green together read as yellow. That gives me a way to read the code: a smaller blue value can be the reason a patch looks more yellow.

**My next print experiment.** I’ll find a ribbon with one edge I like and bookmark it. Then I’ll keep the seed and exposure steady and move only Diffusion. I want to see where the edge starts to disappear into the paper and whether I prefer the print just before or just after that point.

## December 2, 2026 · Printing a series with the same settings

I want to see how different compositions look on the same paper with the same color family. My old Generate button picked a seed and copied its suggested settings into every control. That explained why my exposure kept changing.

Now I can use **Generate with my settings** to change just the composition seed. **Randomize all** also picks the printing settings. In a browser check, a Viridian print at exposure 151 changed composition and kept its settings. Putting the original seed back produced the same pixels as the first print. I can use that repeatability to compare two prints and know which choice made the difference.
