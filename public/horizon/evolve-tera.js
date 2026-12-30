// Pokémon Horizon: evolution and Terastallization.
// The game bundle in this folder has its species and its battle. This script
// adds two things on top of it, through the game object the bundle exposes on
// window.horizon:
//  1. Level and experience for every caught Pokémon. When a Pokémon reaches
//     the level of its evolution, it changes into the next species.
//  2. A TERA skill in battle. Once per battle the active Pokémon takes its
//     Tera type and its moves of that type deal 1.5x or 2x damage.
(function () {
  var STORE_KEY = 'horizon-pokemon-progress-v1';
  var EVO = {
    25: {to: 26, level: 30, name: 'Raichu'},
    113: {to: 242, level: 25, name: 'Blissey'},
    187: {to: 188, level: 18, name: 'Skiploom'},
    188: {to: 189, level: 27, name: 'Jumpluff'},
    218: {to: 219, level: 38, name: 'Magcargo'},
    285: {to: 286, level: 23, name: 'Breloom'},
    299: {to: 476, level: 30, name: 'Probopass'},
    331: {to: 332, level: 32, name: 'Cacturne'},
    361: {to: 362, level: 42, name: 'Glalie'},
    661: {to: 662, level: 17, name: 'Fletchinder'},
    662: {to: 663, level: 35, name: 'Talonflame'},
    672: {to: 673, level: 32, name: 'Gogoat'},
    744: {to: 745, level: 25, name: 'Lycanroc'},
    856: {to: 857, level: 32, name: 'Hattrem'},
    857: {to: 858, level: 42, name: 'Hatterene'},
    906: {to: 907, level: 16, name: 'Floragato'},
    907: {to: 908, level: 36, name: 'Meowscarada'},
    909: {to: 910, level: 16, name: 'Crocalor'},
    910: {to: 911, level: 36, name: 'Skeledirge'},
    912: {to: 913, level: 16, name: 'Quaxwell'},
    913: {to: 914, level: 36, name: 'Quaquaval'},
    921: {to: 922, level: 18, name: 'Pawmo'},
    922: {to: 923, level: 35, name: 'Pawmot'},
    928: {to: 929, level: 25, name: 'Dolliv'},
    929: {to: 930, level: 35, name: 'Arboliva'},
    935: {to: 937, level: 30, name: 'Ceruledge'},
    957: {to: 958, level: 24, name: 'Tinkatuff'},
    958: {to: 959, level: 38, name: 'Tinkaton'},
    999: {to: 1000, level: 30, name: 'Gholdengo'},
    1: {to: 2, level: 16, name: 'Ivysaur'},
    2: {to: 3, level: 32, name: 'Venusaur'},
    4: {to: 5, level: 16, name: 'Charmeleon'},
    5: {to: 6, level: 36, name: 'Charizard'},
    7: {to: 8, level: 16, name: 'Wartortle'},
    8: {to: 9, level: 36, name: 'Blastoise'},
    10: {to: 11, level: 7, name: 'Metapod'},
    11: {to: 12, level: 10, name: 'Butterfree'},
    16: {to: 17, level: 18, name: 'Pidgeotto'},
    17: {to: 18, level: 36, name: 'Pidgeot'},
    19: {to: 20, level: 20, name: 'Raticate'},
    41: {to: 42, level: 22, name: 'Golbat'},
    43: {to: 44, level: 21, name: 'Gloom'},
    44: {to: 45, level: 36, name: 'Vileplume'},
    54: {to: 55, level: 33, name: 'Golduck'},
    58: {to: 59, level: 30, name: 'Arcanine'},
    129: {to: 130, level: 20, name: 'Gyarados'},
    133: {to: 196, level: 25, name: 'Espeon'},
    155: {to: 156, level: 14, name: 'Quilava'},
    156: {to: 157, level: 36, name: 'Typhlosion'},
    158: {to: 159, level: 18, name: 'Croconaw'},
    159: {to: 160, level: 30, name: 'Feraligatr'},
    175: {to: 176, level: 20, name: 'Togetic'},
    255: {to: 256, level: 16, name: 'Combusken'},
    256: {to: 257, level: 36, name: 'Blaziken'},
    258: {to: 259, level: 16, name: 'Marshtomp'},
    259: {to: 260, level: 36, name: 'Swampert'},
    278: {to: 279, level: 25, name: 'Pelipper'},
    280: {to: 281, level: 20, name: 'Kirlia'},
    281: {to: 282, level: 30, name: 'Gardevoir'},
    722: {to: 723, level: 17, name: 'Dartrix'},
    723: {to: 724, level: 34, name: 'Decidueye'},
    725: {to: 726, level: 17, name: 'Torracat'},
    726: {to: 727, level: 34, name: 'Incineroar'},
    728: {to: 729, level: 17, name: 'Brionne'},
    729: {to: 730, level: 34, name: 'Primarina'},
    810: {to: 811, level: 16, name: 'Thwackey'},
    811: {to: 812, level: 35, name: 'Rillaboom'},
    813: {to: 814, level: 16, name: 'Raboot'},
    814: {to: 815, level: 35, name: 'Cinderace'},
    816: {to: 817, level: 16, name: 'Drizzile'},
    817: {to: 818, level: 35, name: 'Inteleon'},
    926: {to: 927, level: 26, name: 'Dachsbun'},
    932: {to: 933, level: 24, name: 'Naclstack'},
    933: {to: 934, level: 38, name: 'Garganacl'},
    996: {to: 997, level: 35, name: 'Arctibax'},
    997: {to: 998, level: 54, name: 'Baxcalibur'},
    92: {to: 93, level: 25, name: 'Haunter'},
    93: {to: 94, level: 40, name: 'Gengar'},
    147: {to: 148, level: 30, name: 'Dragonair'},
    148: {to: 149, level: 55, name: 'Dragonite'},
    152: {to: 153, level: 16, name: 'Bayleef'},
    153: {to: 154, level: 32, name: 'Meganium'},
    179: {to: 180, level: 15, name: 'Flaaffy'},
    180: {to: 181, level: 30, name: 'Ampharos'},
    246: {to: 247, level: 30, name: 'Pupitar'},
    247: {to: 248, level: 55, name: 'Tyranitar'},
    252: {to: 253, level: 16, name: 'Grovyle'},
    253: {to: 254, level: 36, name: 'Sceptile'},
    371: {to: 372, level: 30, name: 'Shelgon'},
    372: {to: 373, level: 50, name: 'Salamence'},
    387: {to: 388, level: 18, name: 'Grotle'},
    388: {to: 389, level: 32, name: 'Torterra'},
    390: {to: 391, level: 14, name: 'Monferno'},
    391: {to: 392, level: 36, name: 'Infernape'},
    393: {to: 394, level: 16, name: 'Prinplup'},
    394: {to: 395, level: 36, name: 'Empoleon'},
    443: {to: 444, level: 24, name: 'Gabite'},
    444: {to: 445, level: 48, name: 'Garchomp'},
    447: {to: 448, level: 30, name: 'Lucario'},
    495: {to: 496, level: 17, name: 'Servine'},
    496: {to: 497, level: 36, name: 'Serperior'},
    498: {to: 499, level: 17, name: 'Pignite'},
    499: {to: 500, level: 36, name: 'Emboar'},
    501: {to: 502, level: 17, name: 'Dewott'},
    502: {to: 503, level: 36, name: 'Samurott'},
    656: {to: 657, level: 16, name: 'Frogadier'},
    657: {to: 658, level: 36, name: 'Greninja'}
  };
  var NAMES = {
    6: 'Charizard', 25: 'Pikachu', 26: 'Raichu', 89: 'Muk', 113: 'Chansey', 131: 'Lapras',
    132: 'Ditto', 164: 'Noctowl', 187: 'Hoppip', 188: 'Skiploom', 189: 'Jumpluff', 197: 'Umbreon',
    213: 'Shuckle', 218: 'Slugma', 219: 'Magcargo', 242: 'Blissey', 244: 'Entei', 285: 'Shroomish',
    286: 'Breloom', 299: 'Nosepass', 331: 'Cacnea', 332: 'Cacturne', 361: 'Snorunt', 362: 'Glalie',
    376: 'Metagross', 384: 'Rayquaza', 448: 'Lucario', 476: 'Probopass', 661: 'Fletchling',
    662: 'Fletchinder', 663: 'Talonflame', 668: 'Pyroar', 672: 'Skiddo', 673: 'Gogoat',
    718: 'Zygarde', 744: 'Rockruff', 745: 'Lycanroc', 855: 'Polteageist', 856: 'Hatenna',
    857: 'Hattrem', 858: 'Hatterene', 900: 'Kleavor', 906: 'Sprigatito', 907: 'Floragato',
    908: 'Meowscarada', 909: 'Fuecoco', 910: 'Crocalor', 911: 'Skeledirge', 912: 'Quaxly',
    913: 'Quaxwell', 914: 'Quaquaval', 921: 'Pawmi', 922: 'Pawmo', 923: 'Pawmot', 928: 'Smoliv',
    929: 'Dolliv', 930: 'Arboliva', 935: 'Charcadet', 937: 'Ceruledge', 957: 'Tinkatink',
    958: 'Tinkatuff', 959: 'Tinkaton', 978: 'Tatsugiri', 999: 'Gimmighoul', 1000: 'Gholdengo',
    1024: 'Terapagos',
    7: 'Squirtle',
    8: 'Wartortle',
    9: 'Blastoise',
    54: 'Psyduck',
    55: 'Golduck',
    129: 'Magikarp',
    130: 'Gyarados',
    134: 'Vaporeon',
    158: 'Totodile',
    159: 'Croconaw',
    160: 'Feraligatr',
    258: 'Mudkip',
    259: 'Marshtomp',
    260: 'Swampert',
    278: 'Wingull',
    279: 'Pelipper',
    728: 'Popplio',
    729: 'Brionne',
    730: 'Primarina',
    816: 'Sobble',
    817: 'Drizzile',
    818: 'Inteleon',
    4: 'Charmander',
    5: 'Charmeleon',
    58: 'Growlithe',
    59: 'Arcanine',
    77: 'Ponyta',
    136: 'Flareon',
    155: 'Cyndaquil',
    156: 'Quilava',
    157: 'Typhlosion',
    255: 'Torchic',
    256: 'Combusken',
    257: 'Blaziken',
    637: 'Volcarona',
    725: 'Litten',
    726: 'Torracat',
    727: 'Incineroar',
    813: 'Scorbunny',
    814: 'Raboot',
    815: 'Cinderace',
    1: 'Bulbasaur',
    2: 'Ivysaur',
    3: 'Venusaur',
    10: 'Caterpie',
    11: 'Metapod',
    12: 'Butterfree',
    16: 'Pidgey',
    17: 'Pidgeotto',
    18: 'Pidgeot',
    19: 'Rattata',
    20: 'Raticate',
    41: 'Zubat',
    42: 'Golbat',
    43: 'Oddish',
    44: 'Gloom',
    45: 'Vileplume',
    52: 'Meowth',
    74: 'Geodude',
    95: 'Onix',
    133: 'Eevee',
    135: 'Jolteon',
    143: 'Snorlax',
    175: 'Togepi',
    176: 'Togetic',
    196: 'Espeon',
    280: 'Ralts',
    281: 'Kirlia',
    282: 'Gardevoir',
    311: 'Plusle',
    312: 'Minun',
    359: 'Absol',
    700: 'Sylveon',
    722: 'Rowlet',
    723: 'Dartrix',
    724: 'Decidueye',
    778: 'Mimikyu',
    810: 'Grookey',
    811: 'Thwackey',
    812: 'Rillaboom',
    823: 'Corviknight',
    887: 'Dragapult',
    926: 'Fidough',
    927: 'Dachsbun',
    932: 'Nacli',
    933: 'Naclstack',
    934: 'Garganacl',
    980: 'Clodsire',
    996: 'Frigibax',
    997: 'Arctibax',
    998: 'Baxcalibur',
    144: 'Articuno',
    145: 'Zapdos',
    146: 'Moltres',
    249: 'Lugia',
    250: 'Ho-Oh',
    92: 'Gastly',
    93: 'Haunter',
    94: 'Gengar',
    147: 'Dratini',
    148: 'Dragonair',
    149: 'Dragonite',
    152: 'Chikorita',
    153: 'Bayleef',
    154: 'Meganium',
    179: 'Mareep',
    180: 'Flaaffy',
    181: 'Ampharos',
    246: 'Larvitar',
    247: 'Pupitar',
    248: 'Tyranitar',
    252: 'Treecko',
    253: 'Grovyle',
    254: 'Sceptile',
    371: 'Bagon',
    372: 'Shelgon',
    373: 'Salamence',
    387: 'Turtwig',
    388: 'Grotle',
    389: 'Torterra',
    390: 'Chimchar',
    391: 'Monferno',
    392: 'Infernape',
    393: 'Piplup',
    394: 'Prinplup',
    395: 'Empoleon',
    443: 'Gible',
    444: 'Gabite',
    445: 'Garchomp',
    447: 'Riolu',
    495: 'Snivy',
    496: 'Servine',
    497: 'Serperior',
    498: 'Tepig',
    499: 'Pignite',
    500: 'Emboar',
    501: 'Oshawott',
    502: 'Dewott',
    503: 'Samurott',
    656: 'Froakie',
    657: 'Frogadier',
    658: 'Greninja'
  };
  var TYPE_COLORS = {
    normal: '#b9b6a6', fire: '#f4792f', water: '#3b9cea', grass: '#6cc24a', electric: '#f2c53d',
    ice: '#7fd8e0', fighting: '#d1543f', poison: '#a45fa8', ground: '#d8b06a', flying: '#9ab8e8',
    psychic: '#ef6f9a', bug: '#a8c23f', rock: '#b7a06a', ghost: '#8a7fc0', dragon: '#5f6bdb',
    dark: '#6b5f54', steel: '#9aa5b1', fairy: '#ee9ec9'
  };

  var h = null;
  var state = read();

  function read() {
    try {
      var value = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return value && typeof value === 'object' ? value : {};
    } catch (error) {
      return {};
    }
  }
  function write() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (error) {}
  }
  function cap(type) {
    var text = String(type || 'normal');
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  function xpNeeded(level) { return Math.round(20 + level * 12); }
  function defaultLevel() { return 6 + Math.min(24, (h && h.caught ? h.caught.size : 0) * 2); }
  function recordFor(id, baseLevel) {
    var rec = state[id];
    if (!rec || !Number.isFinite(rec.level)) {
      rec = state[id] = {level: baseLevel || defaultLevel() || 6, xp: 0};
    }
    if (!Number.isFinite(rec.xp)) rec.xp = 0;
    return rec;
  }
  function nameOf(id, fallback) { return NAMES[id] || fallback || 'Your Pokémon'; }

  function toast(text, kind) {
    var box = document.getElementById('toasts');
    if (!box) return;
    var item = document.createElement('div');
    item.className = 'toast ' + (kind || 'good');
    item.textContent = text;
    box.appendChild(item);
    setTimeout(function () { item.classList.add('out'); setTimeout(function () { item.remove(); }, 420); }, 5600);
  }

  function partyBurst() {
    try {
      if (!h.player || !h.player.position) return;
      var pos = h.player.position.clone();
      pos.y += 1.2;
      h.burst(pos, '#ffcb05');
    } catch (error) {}
  }

  // Show the level and XP of each party card, in the same order the game uses.
  function decorateParty() {
    try {
      var order = Array.from(h.caught).slice(-6).reverse();
      var slots = document.querySelectorAll('#party .party-slot');
      for (var i = 0; i < slots.length; i++) {
        var slot = slots[i];
        var id = order[i];
        var old = slot.querySelector('.hz-party-lv');
        if (old) old.remove();
        if (id == null) continue;
        var rec = recordFor(id);
        var tag = document.createElement('small');
        tag.className = 'hz-party-lv';
        tag.textContent = 'Lv ' + rec.level;
        slot.appendChild(tag);
        var name = NAMES[id] || slot.title || 'Pokémon';
        slot.title = name + ' · Lv ' + rec.level + ' · ' + rec.xp + '/' + xpNeeded(rec.level) + ' XP';
      }
    } catch (error) {}
  }

  function addXp(id, amount) {
    var rec = recordFor(id);
    rec.xp += Math.max(0, Math.round(amount));
    var leveled = 0;
    while (rec.level < 100 && rec.xp >= xpNeeded(rec.level)) {
      rec.xp -= xpNeeded(rec.level);
      rec.level += 1;
      leveled += 1;
    }
    var cur = id;
    var evolved = [];
    for (var step = 0; step < 6; step++) {
      var next = EVO[cur];
      if (!next || rec.level < next.level) break;
      var target = next.to;
      if (h.caught.has(cur)) { h.caught.delete(cur); h.caught.add(target); }
      try { if (h.portraits && h.portraits.delete) h.portraits.delete(cur); } catch (error) {}
      delete state[cur];
      state[target] = rec;
      evolved.push({from: cur, to: target, name: next.name});
      cur = target;
    }
    write();
    return {rec: rec, cur: cur, leveled: leveled, evolved: evolved};
  }

  // ---------------------------------------------------------------------
  // Terastallization
  // ---------------------------------------------------------------------
  var teraBtn = null;

  function teraInfo(battle) {
    if (!battle._hzTera) {
      var fighter = battle.fighter;
      var types = fighter && fighter.species && fighter.species.types ? fighter.species.types : [];
      battle._hzTera = {type: String(types[0] || 'normal').toLowerCase(), origTypes: types.slice(), used: false, active: false, origSpecies: null};
    }
    return battle._hzTera;
  }

  function resetTeraVisual() {
    var panel = document.getElementById('battlePanel');
    if (panel) {
      panel.classList.remove('tera-active');
      panel.style.removeProperty('--tera');
    }
    var badge = document.getElementById('allyTera');
    if (badge) badge.remove();
    var burstEl = document.getElementById('teraBurst');
    if (burstEl) burstEl.remove();
  }

  function updateTeraUI() {
    if (!teraBtn) teraBtn = document.getElementById('battleTera');
    if (!teraBtn) return;
    var battle = h.battle;
    var info = battle && battle._hzTera;
    var visible = !!(battle && battle.active && info && battle.fighter);
    teraBtn.classList.toggle('hidden', !visible);
    if (!visible) return;
    var waitingTurn = !!(battle.pvp && !battle.pvp.myTurn);
    teraBtn.disabled = !!info.used || !!battle.busy || waitingTurn;
    teraBtn.classList.toggle('active', !!info.active);
    teraBtn.textContent = info.active
      ? '💎 TERA · ' + cap(info.type)
      : info.used ? '💎 TERA used' : '💎 TERA · ' + cap(info.type);
    teraBtn.setAttribute('aria-pressed', String(!!info.active));
    teraBtn.title = info.used
      ? 'Terastallization is used for this battle'
      : 'Terastallize into ' + cap(info.type) + ' type: matching moves deal 1.5x or 2x damage';
  }

  function prepareTera() {
    var battle = h.battle;
    if (!battle) return;
    resetTeraVisual();
    battle._hzTera = null;
    if (battle.fighter && battle.fighter.species) teraInfo(battle);
    updateTeraUI();
  }

  function activateTera() {
    var battle = h.battle;
    if (!battle) return;
    var info = teraInfo(battle);
    if (!battle.active || battle.busy || info.used || !battle.fighter) return;
    if (battle.pvp && !battle.pvp.myTurn) return;
    var fighter = battle.fighter;
    info.used = true;
    info.active = true;
    if (!info.origSpecies) {
      info.origSpecies = fighter.species;
      info.origTypes = (fighter.species.types || []).slice();
    }
    // Terastallized Pokémon defend with their single Tera type.
    fighter.species = Object.assign({}, info.origSpecies, {types: [info.type]});
    var color = TYPE_COLORS[info.type] || '#ffd166';
    try {
      battle.setLog((battle.fighterName || info.origSpecies.name) + ' Terastallized into ' + cap(info.type) + ' Tera type!');
    } catch (error) {}
    var panel = document.getElementById('battlePanel');
    if (panel) {
      panel.classList.add('tera-active');
      panel.style.setProperty('--tera', color);
      panel.style.setProperty('--tera-glow', color + '99');
      var field = panel.querySelector('.battle-field');
      if (field) {
        var old = document.getElementById('teraBurst');
        if (old) old.remove();
        var burstEl = document.createElement('div');
        burstEl.id = 'teraBurst';
        burstEl.className = 'tera-burst';
        burstEl.innerHTML = '<span class="tera-gem">💎</span>';
        field.appendChild(burstEl);
        setTimeout(function () { burstEl.remove(); }, 1000);
      }
      var card = panel.querySelector('.battle-hud.ally .battle-card');
      if (card) {
        var badge = document.getElementById('allyTera');
        if (!badge) {
          badge = document.createElement('span');
          badge.id = 'allyTera';
          badge.className = 'tera-badge';
          card.appendChild(badge);
        }
        badge.textContent = '💎 TERA · ' + cap(info.type);
      }
    }
    updateTeraUI();
  }

  // ---------------------------------------------------------------------
  // Hook the game object once the bundle has booted.
  // ---------------------------------------------------------------------
  function init() {
    h = window.horizon;
    if (!h || !h.battle || !h.player || typeof h.pickFighter !== 'function' || typeof h.endBattle !== 'function') return false;
    // Hook the game only once. The timer keeps checking until the game boots.
    if (h.__hzEvoTeraInstalled) return true;
    h.__hzEvoTeraInstalled = true;

    // Levels and evolution.
    var originalPickFighter = h.pickFighter.bind(h);
    h.pickFighter = function () {
      var fighter = originalPickFighter();
      if (!fighter || !fighter.species) return fighter;
      var rec = recordFor(fighter.species.id, fighter.level);
      fighter.level = Math.max(1, Math.min(100, rec.level));
      return fighter;
    };

    var originalRefreshHud = h.refreshHud.bind(h);
    h.refreshHud = function () {
      originalRefreshHud();
      decorateParty();
    };

    var originalRegisterCatch = h.registerCatch.bind(h);
    h.registerCatch = function (entry) {
      var result = originalRegisterCatch(entry);
      var id = entry && entry.species && entry.species.id;
      if (id != null) {
        var isNew = !state[id];
        recordFor(id, 6 + Math.min(24, h.caught.size * 2));
        write();
        if (isNew) decorateParty();
      }
      return result;
    };

    var originalEndBattle = h.endBattle.bind(h);
    h.endBattle = function (outcome, wild) {
      var battle = this.battle;
      var fighter = battle && battle.fighter;
      var fighterId = fighter && fighter.species ? fighter.species.id : null;
      var foeLevel = battle && Number.isFinite(battle.foeLevel) ? battle.foeLevel : 5;
      var wasWild = !!(wild && !wild.removed);
      originalEndBattle(outcome, wild);
      if (outcome === 'win' && wasWild && fighterId != null) {
        var result = addXp(fighterId, (foeLevel + 6) * 20);
        var message;
        if (result.evolved.length) {
          var names = result.evolved.map(function (step) { return step.name; });
          message = nameOf(result.evolved[0].from, fighter.species.name) + ' evolved into ' + names.join(', then ') + '!';
          partyBurst();
        } else if (result.leveled > 0) {
          message = nameOf(result.cur, fighter.species.name) + ' grew to Lv ' + result.rec.level + '!';
        } else {
          message = nameOf(result.cur, fighter.species.name) + ' gained ' + (foeLevel + 6) * 20 + ' XP · ' + result.rec.xp + '/' + xpNeeded(result.rec.level) + ' XP';
        }
        toast(message);
        try { this.refreshHud(); this.save(); } catch (error) {}
      } else if (outcome === 'win' && fighterId != null) {
        try { this.refreshHud(); } catch (error) {}
      }
    };

    // Terastallization: button, damage boost, single Tera type on defense.
    teraBtn = document.getElementById('battleTera');
    if (teraBtn) teraBtn.addEventListener('click', activateTera);

    var battle = h.battle;
    if (typeof battle.start === 'function') {
      var originalStart = battle.start.bind(battle);
      battle.start = function (options) {
        var result = originalStart(options);
        prepareTera();
        return result;
      };
    }
    if (typeof battle.startPvp === 'function') {
      var originalStartPvp = battle.startPvp.bind(battle);
      battle.startPvp = function (options) {
        var result = originalStartPvp(options);
        prepareTera();
        return result;
      };
    }
    if (typeof battle.useMove === 'function') {
      var originalUseMove = battle.useMove.bind(battle);
      battle.useMove = function (index) {
        var info = this._hzTera;
        var move = this.moves ? this.moves[index] : null;
        var restore = null;
        if (info && info.active && move && String(move.type || '').toLowerCase() === info.type) {
          var mult = info.origTypes.indexOf(info.type) >= 0 ? 2 : 1.5;
          restore = move;
          this.moves[index] = Object.assign({}, move, {power: Math.round(move.power * mult)});
        }
        var pending = originalUseMove(index);
        if (restore) this.moves[index] = restore;
        return pending;
      };
    }
    if (typeof battle.finish === 'function') {
      var originalFinish = battle.finish.bind(battle);
      battle.finish = function (outcome) {
        var info = this._hzTera;
        if (info && info.origSpecies && this.fighter) this.fighter.species = info.origSpecies;
        var result = originalFinish(outcome);
        resetTeraVisual();
        if (this._hzTera) {
          this._hzTera.active = false;
          this._hzTera.used = true;
        }
        updateTeraUI();
        return result;
      };
    }
    // The game flips battle.busy directly (loadStage, useMove, foeTurn), so
    // keep the TERA button in step with the battle with a short timer.
    setInterval(function () {
      try { if (h && h.battle) updateTeraUI(); } catch (error) {}
    }, 200);

    // Other Horizon scripts (the Stadium) use these to give XP and show levels.
    window.horizonProgress = {
      addXp: addXp,
      recordFor: recordFor,
      xpNeeded: xpNeeded,
      nameOf: nameOf,
      party: function () {
        try {
          return Array.from(h.caught).slice(-6).reverse().map(function (id) {
            var rec = recordFor(id);
            return {id: id, name: nameOf(id), level: rec.level, xp: rec.xp, need: xpNeeded(rec.level)};
          });
        } catch (error) { return []; }
      }
    };

    // Paint the current party levels as soon as the HUD exists.
    try { decorateParty(); } catch (error) {}
    // Catch progress records created outside the battle hooks.
    try {
      Array.from(h.caught).forEach(function (id) { recordFor(id); });
      write();
    } catch (error) {}
    return true;
  }

  var attempts = 0;
  var timer = setInterval(function () {
    attempts += 1;
    try {
      if (init() || attempts > 1200) clearInterval(timer);
    } catch (error) {
      clearInterval(timer);
      console.error('[Horizon evolve-tera]', error);
    }
  }, 250);
})();
