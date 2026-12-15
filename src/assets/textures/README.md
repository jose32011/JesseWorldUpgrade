# World and monster textures

Small downscaled CC0 surfaces used by the shared voxel atlas and by the 100
Monster Island creatures.

## World surfaces

Each file is a 112 × 112 JPEG, which is exactly one padded atlas cell in
`src/terrain-material.js`. The atlas loader paints them into the tiles, so every
chunk keeps its single shared material and draw call.

| File | Original asset | Use in game | Source |
| --- | --- | --- | --- |
| `grass_top.jpg` | Leafy Grass | Grass block top and side fringe | https://polyhaven.com/a/leafy_grass |
| `dirt.jpg` | Dirt | Dirt block, exposed soil, grass block sides | https://polyhaven.com/a/dirt |
| `stone.jpg` | Rock Ground | Stone block | https://polyhaven.com/a/rock_ground |
| `sand.jpg` | Sand 01 | Sand block and Shorelines | https://polyhaven.com/a/sand_01 |
| `brick.jpg` | Brick Wall 001 | Brick block | https://polyhaven.com/a/brick_wall_001 |
| `snow.jpg` | Snow 01 | Snow block and Snow layer tops | https://polyhaven.com/a/snow_01 |
| `plaster.jpg` | White Stucco | White Paint block | https://polyhaven.com/a/white_stucco |
| `concrete.jpg` | Concrete 034 | Concrete block | https://ambientcg.com/view?id=Concrete034 |
| `asphalt.jpg` | Asphalt 031 | Asphalt block, city roads | https://ambientcg.com/view?id=Asphalt031 |
| `ivory.jpg` | Marble 014 | Ivory block | https://ambientcg.com/view?id=Marble014 |
| `copper.jpg` | Metal 035 | Copper block | https://ambientcg.com/view?id=Metal035 |
| `gold.jpg` | Metal 008 | Gold block | https://ambientcg.com/view?id=Metal008 |
| `steel.jpg` | Metal 063 | Dark Steel block | https://ambientcg.com/view?id=Metal063 |
| `slate.jpg` | Roofing Tiles 001 | Slate block, city roofs | https://ambientcg.com/view?id=RoofingTiles001 |
| `birch_bark.jpg` | Bark 014 | Birch Wood sides | https://ambientcg.com/view?id=Bark014 |
| `moonstone.jpg` | Marble 021 | Moonstone block | https://ambientcg.com/view?id=Marble021 |
| `stardust_sand.jpg` | Ground 080 | Stardust Sand block | https://ambientcg.com/view?id=Ground080 |
| `ice.jpg` | Ice 002 | Ice block | https://ambientcg.com/view?id=Ice002 |

The sources are gamma-lifted (0.78) so they sit in the game's bright block
palette, then lightly tinted per block in `src/terrain-material.js`. The second
batch (concrete through ice) is additionally desaturated to about a third so
the block palette keeps ownership of the hue; their tints are computed from the
photo mean against `BLOCK_COLORS`, which is why some channels are above 1.
Relief is generated in the browser from each photo's luminance, so no bump or
normal maps are shipped for the world. The AmbientCG files are CC0:
https://ambientcg.com/license.

## Monster skins

| Files | Original asset | Family | Source |
| --- | --- | --- | --- |
| `fur.jpg`, `fur_normal.jpg` | Curly Teddy Natural | Lion | https://polyhaven.com/a/curly_teddy_natural |
| `feather.jpg`, `feather_normal.jpg` | Forest Leaves 04 | Bird | https://polyhaven.com/a/forest_leaves_04 |
| `serpent.jpg`, `serpent_normal.jpg` | Coral Ground 02 | Snake | https://polyhaven.com/a/coral_ground_02 |
| `hide.jpg`, `hide_normal.jpg` | Brown Leather | Dinosaur | https://polyhaven.com/a/brown_leather |
| `scale.jpg`, `scale_normal.jpg` | Pebble Embedded Pavement | Dragon | https://polyhaven.com/a/pebble_embedded_pavement |

Each pair is 256 × 256 and is shared by the 20 species of its family. The
`*_normal.jpg` maps are the source tangent-space normals. The colour files are
not photos: they are the source luminance squeezed into a narrow band around
white with a mean of 0.93, so a species keeps its own palette colour and only
gains surface mottling. `src/monster-models.js` brightens the base colour by
1/0.93 to offset it.

The source assets are released as CC0 by Poly Haven: https://polyhaven.com/license.
Everything here is a resized derivative of the 1K originals; no 1K files are
shipped, keeping the download small for mobile players.
