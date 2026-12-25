Put the photos you want to appear in the random memory generator in this folder.
Supported images: JPG, JPEG, PNG, WEBP, GIF, AVIF, BMP and SVG.

After adding or removing photos, double-click refresh-memories.cmd in the main folder,
or run node refresh-memories.js in a terminal. Then refresh index.html.

The generator will choose randomly from the discovered images, without immediately
repeating a photo when more than one is available. No need to edit the individual filenames.

To use hosted photos, enter additional URLs into siteData.randomMemories in script.js.
For Drive, use individual file share links, not the folder's share link. The generator
requests a plain image thumbnail without Drive viewer controls. This requires shared
file access and depends on Google's thumbnail service; using local images instead
avoids that external dependency.
