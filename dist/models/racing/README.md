# Racing cars

## Downloaded bodies (used in the race)

`cars/*.glb` are CC0 models with baked photo textures (paint, glass, wheels,
rims). The race island shows these four bodies, matched to the roster seats:

| Roster car | File | Karat |
| --- | --- | --- |
| Comet GT | `cars/gt-race-car.glb` | GT race car |
| Viper Sprint | `cars/drift-sedan.glb` | Drift sedan |
| Ridge Rally | `cars/group-b-rally-car.glb` | Group B rally car |
| Thunder GT | `cars/drag-racing-muscle-car.glb` | Drag racing muscle car |

Source: Mint free 3D model library, licensed CC0 1.0 (public domain, no
attribution needed). Each file is one mesh in metres with the nose on +Z, so
`src/race-car-assets.js` only scales it to the roster length and puts it on the
ground. The body is one mesh, so its wheels do not spin.

## Built-in bodies (fallback)

`src/race-car-models.js` still holds the original Three.js cars. They appear
for the moment before the download finishes, and they stay if the files cannot
be read.

## Ground textures

The race ground uses CC0 photo surfaces from Poly Haven in
`src/assets/terrain/`: `aerial_grass_rock` (grass), `rocky_terrain_02` (rock)
and `aerial_beach_01` (sand and snow). `src/race-terrain-smooth.js` builds one
smooth mesh from the same height function and paints it with those maps.

## Road surface

`asphalt_02` (diffuse, normal and roughness) from Poly Haven, CC0, is
`src/assets/terrain/asphalt_02_*.jpg`. `src/race-road.js` tiles it along the
30 m three-lane road, adds a road crown, darker wheel tracks, painted edge
lines and lane dashes, and a red/white kerb on each side. The track colour
tints the asphalt, so ice, desert and space keep their own look.

`aerial_beach_01` (diffuse and normal) from Poly Haven, CC0, also paints the
dirt shoulders that run from each kerb down to the ground.

`src/race-sky.js` draws the sky for the race tracks: a graded dome with slow
clouds, a sun glow and stars over space tracks. No textures are used there.
A sun light with a shadow map follows the player, so cars, kerbs, ramps and
trees cast shadows; the graphics quality profile must have shadows on.

## Trees and bushes

`nature/*.gltf` are copied from the Stylized Nature kit in the local `rpg`
project (KayKit, CC0): `CommonTree_1..5`, `Pine_1..5`, `Bush_Common`,
`Grass_Common_Short` and `Rock_Medium_1`, with their bark, leaf, grass and rock
maps. `src/race-trees.js` loads each file once and draws all of its copies with
instanced meshes, so the whole forest costs a few draw calls. The kit also
holds dead trees, grass and rocks that the race does not use yet.

## Unused files

`car2.fbx`, `car3.fbx`, `cars.fbx` (an old pack without textures) and
`ToyCar.glb` are kept as sources but nothing loads them.
