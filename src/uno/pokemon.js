// Pokémon pictures for the UNO cards, from PokéAPI.
// Sprites: https://github.com/PokeAPI/sprites
// Names:   https://pokeapi.co/api/v2/pokemon/{id}
// Each colour uses its own family, so a red card always shows a fire Pokémon.

export const GROUPS = {
  red: [6, 4, 58, 37],
  yellow: [25, 26, 81, 135],
  green: [1, 2, 43, 114],
  blue: [7, 8, 54, 131],
  wild: [133, 151],
};

const FALLBACK_NAMES = {
  1: 'Bulbasaur', 2: 'Ivysaur', 4: 'Charmander', 6: 'Charizard', 7: 'Squirtle', 8: 'Wartortle',
  25: 'Pikachu', 26: 'Raichu', 37: 'Vulpix', 43: 'Oddish', 54: 'Psyduck', 58: 'Growlithe',
  81: 'Magnemite', 114: 'Tangela', 131: 'Lapras', 133: 'Eevee', 135: 'Jolteon', 151: 'Mew',
};

const CACHE_KEY = 'jesse-uno-pokemon-names-v1';
const names = new Map(Object.entries(FALLBACK_NAMES).map(([id, name]) => [Number(id), name]));

// The same card always shows the same Pokémon.
export function pokemonId(card) {
  const list = GROUPS[card.color] || GROUPS.wild;
  return list[Math.abs(card.id) % list.length];
}

export function spriteUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function pokemonName(card) {
  return names.get(pokemonId(card)) || 'Pokémon';
}

let loading = null;

// Ask PokéAPI for the real names once, then keep them in this browser.
export function loadNames() {
  if (loading) return loading;
  loading = (async () => {
    try {
      const stored = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (stored && typeof stored === 'object' && Object.keys(stored).length) {
        for (const [id, name] of Object.entries(stored)) names.set(Number(id), String(name));
        return true;
      }
    } catch {
      // No saved names. Ask the API.
    }
    const ids = [...new Set(Object.values(GROUPS).flat())];
    const found = {};
    await Promise.all(ids.map(async id => {
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!response.ok) return;
        const data = await response.json();
        if (!data?.name) return;
        const name = data.name.charAt(0).toUpperCase() + data.name.slice(1);
        names.set(id, name);
        found[id] = name;
      } catch {
        // Keep the built-in name when the API cannot be reached.
      }
    }));
    try {
      if (Object.keys(found).length) localStorage.setItem(CACHE_KEY, JSON.stringify(found));
    } catch {
      // Storage is full. The names still work until the page closes.
    }
    return true;
  })();
  return loading;
}
