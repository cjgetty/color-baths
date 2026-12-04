# Color Baths

[Open the live studio](https://cjgetty.github.io/color-baths/)

A browser-based studio for abstract cameraless color studies. Open index.html in a desktop browser, or serve this directory with a static web server. New composition draws a fresh composition seed using the current darkroom controls. Surprise me draws a seed and loads its full set of suggested settings. Enter a seed manually to revisit a composition with your current settings. Adjust print reveals the seed, color filtration, paper, exposure, and diffusion. On a server, bookmark the full URL to retain the current print and its edits.

Prints build up cyan, magenta, and yellow density from overlapping veils, blooms, and ribbons. This is an artistic model of color exposure. The PNG contains 2400 × 3000 pixels (or the landscape equivalent). Set the print size to 8 × 10 inches for 300 pixels per inch.

Run ‘node serve.mjs’ from this folder for the local preview at http://127.0.0.1:5182/. The server uses Node’s built-in modules.

[My Color Baths learning log](LEARNING_LOG.md)

Open **Compare proofs** to test light travel, paper stock, or exposure on the same composition. Select a proof to apply it to the main print and PNG. Under **Adjust print**, choose Classic or Layered color response to compare how the dyes build up. Older links replay with their original composition and classic response.

[Studio guide — papers, settings, and how a print develops](https://cjgetty.github.io/color-baths/?guide)

Run `node --test tests/renderer.test.mjs` for renderer regressions. With the local server running, open `/tests/navigation.html` for the recipe navigation check.
