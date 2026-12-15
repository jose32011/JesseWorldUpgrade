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
    999: {to: 1000, level: 30, name: 'Gholdengo'}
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
    1024: 'Terapagos'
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
