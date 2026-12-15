// Race Island shared definitions, copied from the JesseWorld race game.
// The server owns the cars; these helpers match its tracks and car roster.
export const TRACK_LENGTH = 2 * Math.PI * 220;
export const ROAD_HALF_WIDTH = 15;
export const RACE_LAPS = 10;

const shapes = ['Oval', 'Peanut', 'Triangle', 'Cloverleaf', 'Star', 'Serpent', 'Diamond'];
const themes = ['mountain', 'ice', 'desert', 'space'];

export const RACE_TRACKS = themes.flatMap((theme, t) => shapes.map((shape, s) => ({
  id: `${theme}-${s}`,
  name: `${theme[0].toUpperCase() + theme.slice(1)} ${shape}`,
  theme,
  shape: s,
  tunnels: s % 2 === 1 || s === 6,
  grip: theme === 'ice' ? 0.38 : 1,
  gravity: theme === 'space' ? 9 : 22,
  road: theme === 'ice' ? 0xb6eafa : theme === 'desert' ? 0xb88b55 : theme === 'space' ? 0x333454 : 0x43505b,
  sky: theme === 'space' ? 0x06091e : theme === 'desert' ? 0xf0c793 : theme === 'ice' ? 0xb9def0 : 0x91d7ed,
  ground: theme === 'space' ? 0x080b18 : theme === 'desert' ? 0xc79a62 : theme === 'ice' ? 0x9ecbdc : 0x3f8f5a,
})));

export const raceTrack = id => RACE_TRACKS.find(track => track.id === id) || RACE_TRACKS[0];

export const RACE_CARS = [
  {id: 'comet', name: 'Comet GT', body: 'coupe', description: 'GT3-style endurance racer', color: 0x26d9db, speed: 60, boost: 80, acceleration: 0.65, steering: 22},
  {id: 'viper', name: 'Viper Sprint', body: 'supercar', description: 'Low, wide GT prototype racer', color: 0xff594e, speed: 65, boost: 86, acceleration: 0.56, steering: 18},
  {id: 'ridge', name: 'Ridge Rally', body: 'rally', description: 'Group A-style turbo rally car', color: 0xffce4c, speed: 56, boost: 75, acceleration: 0.8, steering: 27},
  {id: 'thunder', name: 'Thunder GT', body: 'muscle', description: 'Mustang-style V8 Trans-Am racer', color: 0x8769ef, speed: 62, boost: 82, acceleration: 0.85, steering: 20},
];

export const raceCarType = id => RACE_CARS.find(car => car.id === id) || RACE_CARS[0];

export const CAR_MODEL_FILES = {
  comet: '/models/racing/cars/gt-race-car.glb',
  viper: '/models/racing/cars/drift-sedan.glb',
  ridge: '/models/racing/cars/group-b-rally-car.glb',
  thunder: '/models/racing/cars/drag-racing-muscle-car.glb',
};

export function createRaceGrid(humans = []) {
  return Array.from({length: 8}, (_, i) => {
    const type = raceCarType(humans[i]?.car || RACE_CARS[i % RACE_CARS.length].id);
    return {
      player: i < humans.length, car: type.id, lane: (i % 3 - 1) * 9, offset: (i % 3 - 1) * 9,
      distance: -Math.floor(i / 3) * 10, speed: 0, pace: 48 + i * 2, seed: i, side: 0,
      height: 0, vy: 0, roll: 0, falling: 0, respawns: 0, weapon: null, ammo: 0,
      boostEnergy: 100, boosting: false, fireCooldown: 0, shotFlash: 0, pickupNotice: 0,
      projectiles: [], damage: 0, knockouts: 0, spinTime: 0, spinCooldown: 0, protection: 2,
    };
  });
}

// The same curve the server drives on: distance along the loop and lateral offset.
export function trackPoint(distance, offset = 0, track = RACE_TRACKS[0]) {
  const a = distance / TRACK_LENGTH * Math.PI * 2;
  const s = track.shape;
  const radius = angle => 220 + (s === 0 ? 0 : Math.sin(angle * (s === 1 ? 2 : s === 2 ? 3 : s === 3 ? 4 : s === 4 ? 5 : s === 5 ? 6 : 4)) * (s === 6 ? 18 : 24));
  const x = angle => Math.sin(angle) * radius(angle) * (s === 0 ? 1.25 : 1);
  const z = angle => Math.cos(angle) * radius(angle) * (s === 0 ? 0.8 : 1);
  const yaw = Math.atan2(x(a + 0.001) - x(a - 0.001), z(a + 0.001) - z(a - 0.001));
  return {
    x: x(a) - Math.cos(yaw) * offset,
    z: z(a) + Math.sin(yaw) * offset,
    y: 90 + Math.sin(a * 3) * (track.theme === 'mountain' ? 16 : 3),
    yaw,
  };
}

export function raceLap(distance) {
  return Math.max(1, Math.min(RACE_LAPS, Math.floor(Math.max(0, distance) / TRACK_LENGTH) + 1));
}
