// Pokémon Horizon: Pokémon Stadium, Gym badges and island unlock gates.
// Works on top of the game object window.horizon. Levels and XP come from
// evolve-tera.js through window.horizonProgress.
(function () {
  'use strict';

  var KEY = 'horizon-stadium-v1';
  var HOME = {x: 9.5, z: 15.5};

  // Eight Gym Masters. The first seven badges open one island each; the last
  // badge is the Champion badge.
  var GYMS = [
    {
      id: 'boulder', leader: 'Brock', title: 'Rock Gym Master', badge: 'Boulder Badge',
      icon: '⛰', color: '#c9a36b', rec: 8, reward: 120, island: 'volcano',
      team: [{id: 74, level: 10}, {id: 95, level: 13}]
    },
    {
      id: 'cascade', leader: 'Misty', title: 'Water Gym Master', badge: 'Cascade Badge',
      icon: '💧', color: '#4aa9e8', rec: 14, reward: 160, island: 'islet',
      team: [{id: 54, level: 18}, {id: 55, level: 22}]
    },
    {
      id: 'thunder', leader: 'Lt. Surge', title: 'Electric Gym Master', badge: 'Thunder Badge',
      icon: '⚡', color: '#f2c53d', rec: 20, reward: 200, island: 'city',
      team: [{id: 25, level: 26}, {id: 26, level: 30}]
    },
    {
      id: 'rainbow', leader: 'Erika', title: 'Grass Gym Master', badge: 'Rainbow Badge',
      icon: '🌿', color: '#7cc85a', rec: 26, reward: 240, island: 'forest',
      team: [{id: 44, level: 32}, {id: 45, level: 36}, {id: 673, level: 38}]
    },
    {
      id: 'soul', leader: 'Koga', title: 'Poison Gym Master', badge: 'Soul Badge',
      icon: '☠', color: '#b06fc0', rec: 32, reward: 280, island: 'desert',
      team: [{id: 42, level: 42}, {id: 980, level: 45}, {id: 89, level: 46}]
    },
    {
      id: 'marsh', leader: 'Sabrina', title: 'Psychic Gym Master', badge: 'Marsh Badge',
      icon: '🔮', color: '#ef6f9a', rec: 38, reward: 320, island: 'research',
      team: [{id: 196, level: 50}, {id: 282, level: 52}, {id: 376, level: 55}]
    },
    {
      id: 'glacier', leader: 'Lorelei', title: 'Ice Gym Master', badge: 'Glacier Badge',
      icon: '❄', color: '#7fd8e0', rec: 44, reward: 380, island: 'snow',
      team: [{id: 362, level: 56}, {id: 131, level: 59}, {id: 144, level: 62}]
    },
    {
      id: 'earth', leader: 'Giovanni', title: 'Champion', badge: 'Earth Badge',
      icon: '🌍', color: '#d8b06a', rec: 50, reward: 600, island: null, rewardBall: 2,
      team: [{id: 248, level: 64}, {id: 445, level: 66}, {id: 383, level: 68}]
    }
  ];

  // Island circles match the game terrain: x, z and the land radius (inner).
  var ISLANDS = [
    {id: 'home', name: 'Home Island', x: 0, z: 0, r: 95, req: null, icon: '🏕', note: 'Camp, shop, dock and altar'},
    {id: 'volcano', name: 'Ember Isle', x: -290, z: 0, r: 58, req: 'boulder', icon: '🌋', note: 'Volcano and fire Pokémon'},
    {id: 'islet', name: 'Tide Islet', x: 170, z: 170, r: 24, req: 'cascade', icon: '🏝', note: 'A small sea island'},
    {id: 'city', name: 'Neon City', x: 270, z: 25, r: 40, req: 'thunder', icon: '🏙', note: 'A bright city by the sea'},
    {id: 'forest', name: 'Verdant Woods', x: 205, z: -190, r: 48, req: 'rainbow', icon: '🌲', note: 'Deep green forest'},
    {id: 'desert', name: 'Sunscorch Desert', x: -190, z: 215, r: 46, req: 'soul', icon: '🏜', note: 'Hot sand and rocks'},
    {id: 'research', name: 'Research Atoll', x: -195, z: -215, r: 42, req: 'marsh', icon: '🔬', note: 'An old research station'},
    {id: 'snow', name: 'Frostpeak', x: 300, z: 255, r: 44, req: 'glacier', icon: '🏔', note: 'Snow and ice'},
    {id: 'cove', name: 'Coral Cove', x: 20, z: 310, r: 46, req: null, icon: '🐚', note: 'Coral beach and tide pools with a sea dock'},
    {id: 'meadow', name: 'Windmill Meadow', x: 60, z: -320, r: 42, req: null, icon: '🌾', note: 'Open grass and wild Pokémon with a sea dock'},
    {id: 'harbor', name: 'Sunset Harbor', x: -340, z: 180, r: 36, req: null, icon: '⚓', note: 'A quiet harbour at the edge of the sea map'}
  ];
  // Island travel is a boat ride: the horizon bundle builds one pier per island.
  var voyaging = false;
  var voyageTimer = 0;

  // Where each stadium building stands on its island: side, distance and size.
  // Gym 0 is on the Home Island; each next Gym is on the island the badge before opens.
  var STADIUM_PLACES = {
    home: {angle: 3.75, frac: 0.46, scale: 1.0},
    volcano: {angle: 0.62, frac: 0.7, scale: 0.9},
    islet: {angle: 0.9, frac: 0.12, scale: 0.55},
    city: {angle: 2.35, frac: 0.6, scale: 0.82},
    forest: {angle: 2.5, frac: 0.55, scale: 0.85},
    desert: {angle: -0.75, frac: 0.55, scale: 0.85},
    research: {angle: 0.85, frac: 0.55, scale: 0.82},
    snow: {angle: -2.2, frac: 0.66, scale: 0.85}
  };
  var LEADER_LOOK = {
    boulder: {skin: '#e8b98e', hair: '#5a3a24'},
    cascade: {skin: '#f8d5b8', hair: '#f08a3c'},
    thunder: {skin: '#e0a878', hair: '#e8d27a'},
    rainbow: {skin: '#f8d5b8', hair: '#1f1f2e'},
    soul: {skin: '#e8c3a0', hair: '#222233'},
    marsh: {skin: '#f8d5b8', hair: '#3c7a6b'},
    glacier: {skin: '#f8d5b8', hair: '#b04a3a'},
    earth: {skin: '#e8b98e', hair: '#2b2b33'}
  };

  var h = null;
  var gymRun = null;       // {gym, index, fighterId}
  var saved = read();
  var fresh = null;
  var worldSites = {};     // island id -> stadium site
  var worldBuilt = false;

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (!v || typeof v !== 'object' || !v.badges || typeof v.badges !== 'object') v = {badges: {}, wins: 0};
      return v;
    } catch (error) {
      return {badges: {}, wins: 0};
    }
  }
  function write() {
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (error) {}
  }
  function el(id) { return document.getElementById(id); }
  function esc(text) {
    return String(text == null ? '' : text).replace(/[&<>"]/g, function (c) {
      return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;';
    });
  }
  function gymById(id) {
    for (var i = 0; i < GYMS.length; i++) if (GYMS[i].id === id) return GYMS[i];
    return null;
  }
  function gymByBadge(id) {
    for (var i = 0; i < GYMS.length; i++) if (GYMS[i].id === id) return GYMS[i];
    return null;
  }
  function islandById(id) {
    for (var i = 0; i < ISLANDS.length; i++) if (ISLANDS[i].id === id) return ISLANDS[i];
    return null;
  }
  function badgeCount() {
    var n = 0;
    for (var i = 0; i < GYMS.length; i++) if (saved.badges[GYMS[i].id]) n++;
    return n;
  }
  function islandOpen(isl) {
    return !isl.req || !!saved.badges[isl.req];
  }
  function speciesOf(id) {
    try { return h && h.species ? h.species(id) : null; } catch (error) { return null; }
  }
  function speciesName(id) {
    var sp = speciesOf(id);
    return sp && sp.name ? sp.name : 'Pokémon';
  }
  function toast(text, kind) {
    var box = el('toasts');
    if (!box) return;
    var item = document.createElement('div');
    item.className = 'toast ' + (kind || 'good');
    item.textContent = text;
    box.appendChild(item);
    setTimeout(function () { item.classList.add('out'); setTimeout(function () { item.remove(); }, 420); }, 6000);
  }
  function burst(color) {
    try {
      if (!h || !h.player || !h.player.position || !h.burst) return;
      var pos = h.player.position.clone();
      pos.y += 1.2;
      h.burst(pos, color || '#ffcb05');
    } catch (error) {}
  }

  // ------------------------------------------------------------------
  // Panel drawing
  // ------------------------------------------------------------------
  function teamLine(gym) {
    return gym.team.map(function (m) {
      return speciesName(m.id) + ' Lv ' + m.level;
    }).join(' · ');
  }

  function render() {
    var gymBox = el('stadiumGyms');
    var islBox = el('stadiumIslands');
    var status = el('stadiumStatus');
    var partyBox = el('stadiumParty');
    var count = badgeCount();
    if (status) status.textContent = count + ' of ' + GYMS.length + ' badges' + (count >= GYMS.length ? ' · Island Champion!' : '');

    if (partyBox) {
      var prog = window.horizonProgress;
      var party = prog && typeof prog.party === 'function' ? prog.party() : [];
      partyBox.innerHTML = party.length
        ? '<span class="stadium-party-tag">Your team</span>' + party.map(function (p) {
            return '<span class="stadium-mon">' + esc(p.name) + ' <b>Lv ' + p.level + '</b></span>';
          }).join('')
        : '<span class="stadium-party-tag">Catch Pokémon to build a team.</span>';
    }

    if (gymBox) {
      gymBox.innerHTML = GYMS.map(function (gym, idx) {
        var owned = !!saved.badges[gym.id];
        var open = idx === 0 || !!saved.badges[GYMS[idx - 1].id];
        var can = open && !owned;
        var isl = gym.island ? islandById(gym.island) : null;
        var statusText = owned
          ? (isl ? 'Opens ' + isl.name : 'Island Champion')
          : !open ? 'Win the ' + GYMS[idx - 1].badge + ' first'
          : (isl ? 'Unlocks ' + isl.name : 'Final badge · +' + gym.rewardBall + ' Master Balls');
        var label = owned ? 'Won' : !open ? 'Locked' : 'Challenge';
        return '<article class="stadium-gym' + (owned ? ' done' : '') + (open ? '' : ' locked') + '" style="--gym:' + gym.color + '">'
          + '<div class="stadium-badge" aria-hidden="true">' + (owned ? gym.icon : open ? gym.badge.split(' ')[0].charAt(0) : '🔒') + '</div>'
          + '<div class="stadium-info">'
          + '<strong>' + esc(gym.leader) + ' <em>· ' + esc(gym.title) + '</em></strong>'
          + '<span class="stadium-badge-name">' + esc(gym.badge) + (owned ? ' ✓' : '') + '</span>'
          + '<small>' + esc(teamLine(gym)) + '</small>'
          + '<small class="stadium-meta">Recommended Lv ' + gym.rec + ' · +' + gym.reward + ' coins · ' + esc(statusText) + '</small>'
          + '</div>'
          + '<button class="btn small ' + (can ? 'primary' : 'ghost') + ' stadium-fight" type="button" data-gym="' + gym.id + '"'
          + (can ? '' : ' disabled') + '>' + label + '</button>'
          + '</article>';
      }).join('');
    }

    if (islBox) {
      islBox.innerHTML = ISLANDS.map(function (isl) {
        var open = islandOpen(isl);
        var gym = isl.req ? gymByBadge(isl.req) : null;
        return '<article class="stadium-island' + (open ? '' : ' locked') + '">'
          + '<div class="stadium-island-ico" aria-hidden="true">' + (open ? isl.icon : '🔒') + '</div>'
          + '<div class="stadium-info">'
          + '<strong>' + esc(isl.name) + '</strong>'
          + '<small>' + esc(isl.note) + '</small>'
          + '<small class="stadium-meta">' + (open ? (isl.id === 'home' ? 'Home dock · camp' : 'Open · sail by Island Ferry') : 'Locked · win the ' + esc(gym ? gym.badge : 'island badge')) + '</small>'
          + '</div>'
          + '<button class="btn small ' + (open && isl.id !== 'home' ? 'primary' : 'ghost') + ' stadium-travel" type="button" data-island="' + isl.id + '"'
          + (open ? '' : ' disabled') + '>' + (isl.id === 'home' ? 'Camp' : 'Travel') + '</button>'
          + '</article>';
      }).join('');
    }

    var btn = el('stadiumBtn');
    if (btn) btn.title = 'Pokémon Stadium · ' + count + ' of ' + GYMS.length + ' badges';
  }

  function showTab(tab) {
    var gyms = tab !== 'islands';
    var gymBox = el('stadiumGyms');
    var islBox = el('stadiumIslands');
    var tabG = el('stadiumTabGyms');
    var tabI = el('stadiumTabIslands');
    if (gymBox) gymBox.classList.toggle('hidden', !gyms);
    if (islBox) islBox.classList.toggle('hidden', gyms);
    if (tabG) tabG.classList.toggle('on', gyms);
    if (tabI) tabI.classList.toggle('on', !gyms);
  }

  function openPanel(tab) {
    var panel = el('stadiumPanel');
    if (!panel || !h || h.state !== 'playing' || h.inBattle || gymRun) return;
    var pause = el('pausePanel');
    if (pause) pause.classList.add('hidden');
    var dex = el('dexPanel');
    if (dex) dex.classList.add('hidden');
    if (h.keys && h.keys.clear) h.keys.clear();
    if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
    h.paused = true;
    panel.classList.remove('hidden');
    render();
    showTab(tab || 'gyms');
  }

  function closePanel() {
    var panel = el('stadiumPanel');
    if (!panel) return;
    if (panel.classList.contains('hidden')) return;
    panel.classList.add('hidden');
    if (h && h.state === 'playing' && !h.inBattle && !gymRun) {
      h.paused = false;
      if (h.requestLook) h.requestLook();
    }
  }

  // ------------------------------------------------------------------
  // World stadiums: one Gym building on each island
  // ------------------------------------------------------------------
  function flatSpot(isl, place) {
    var px = isl.x + Math.cos(place.angle) * isl.r * place.frac;
    var pz = isl.z + Math.sin(place.angle) * isl.r * place.frac;
    var d = 7 * place.scale;
    function ok(x, z) {
      var y = h.terrainH(x, z);
      if (!(y > 0.6) || y > 30) return null;
      var maxDiff = 0;
      for (var i = 0; i < 8; i++) {
        var a = i / 8 * Math.PI * 2;
        var yy = h.terrainH(x + Math.cos(a) * d, z + Math.sin(a) * d);
        if (!(yy > 0.25)) return null;
        maxDiff = Math.max(maxDiff, Math.abs(yy - y));
      }
      if (maxDiff > 2.4) return null;
      // Keep the entry pad and approach path on open, flat land.
      var dx0 = isl.x - x, dz0 = isl.z - z, len = Math.hypot(dx0, dz0) || 1;
      var ux = dx0 / len, uz = dz0 / len, sc = place.scale || 1;
      var ex = x + ux * 16.6 * sc, ez = z + uz * 16.6 * sc;
      var ey = h.terrainH(ex, ez);
      if (!(ey > 0.7) || ey > 28) return null;
      for (var j = 0; j < 8; j++) {
        var b = j / 8 * Math.PI * 2;
        var yy = h.terrainH(ex + Math.cos(b) * 3.4 * sc, ez + Math.sin(b) * 3.4 * sc);
        if (!(yy > 0.5) || Math.abs(yy - ey) > 3) return null;
      }
      var ax = x + ux * 23 * sc, az = z + uz * 23 * sc;
      if (!(h.terrainH(ax, az) > 0.5)) return null;
      return {x: x, z: z};
    }
    for (var ring = 0; ring <= 14; ring++) {
      var rad = ring * 2.5;
      for (var k = 0; k < (ring === 0 ? 1 : 12); k++) {
        var a2 = k / 12 * Math.PI * 2;
        var x = px + Math.cos(a2) * rad, z = pz + Math.sin(a2) * rad;
        if (Math.hypot(x - isl.x, z - isl.z) > isl.r * 0.82) continue;
        var found = ok(x, z);
        if (found) return found;
      }
    }
    return {x: px, z: pz};
  }

  function buildStadiums() {
    if (worldBuilt || !h || !h.addStadium || !h.scene || !h.player || !h.terrainH) return;
    worldBuilt = true;
    var built = 0;
    for (var i = 0; i < GYMS.length; i++) {
      var gym = GYMS[i];
      var islId = i === 0 ? 'home' : GYMS[i - 1].island;
      var isl = islandById(islId);
      if (!isl || !STADIUM_PLACES[islId]) continue;
      var place = STADIUM_PLACES[islId];
      var spot = flatSpot(isl, place);
      var look = LEADER_LOOK[gym.id] || {};
      var name = gym.title === 'Champion' ? 'Champion Stadium' : gym.title.replace(' Gym Master', '') + ' Stadium';
      var yaw = Math.atan2(isl.x - spot.x, isl.z - spot.z);
      try {
        var site = h.addStadium({
          id: gym.id, name: name, leader: gym.leader, badge: gym.badge,
          color: gym.color, icon: gym.icon, skin: look.skin, hair: look.hair,
          x: spot.x, z: spot.z, yaw: yaw, scale: place.scale
        });
        if (site) {
          site.island = islId;
          site.gymId = gym.id;
          worldSites[islId] = site;
          built++;
        }
      } catch (error) { console.warn('[Horizon stadium] Could not build ' + gym.id, error); }
    }
    console.info('[Horizon stadium] Built ' + built + ' stadium buildings.');
  }

  function enter(gymId) {
    if (!h || h.state !== 'playing' || h.inBattle || gymRun) return;
    var gym = gymById(gymId);
    if (!gym) return;
    if (saved.badges[gym.id]) { toast('You already have the ' + gym.badge + '. ' + gym.leader + ' salutes you.', 'good'); return; }
    var idx = GYMS.indexOf(gym);
    if (idx > 0 && !saved.badges[GYMS[idx - 1].id]) {
      toast('Win the ' + GYMS[idx - 1].badge + ' first. ' + gym.leader + ' is not ready for you.', 'warn');
      return;
    }
    challenge(gym.id);
  }

  // ------------------------------------------------------------------
  // Airship travel and locked island gate
  // ------------------------------------------------------------------
  function findLand(isl) {
    var th = h && h.terrainH;
    if (typeof th === 'function') {
      try {
        for (var ring = 0; ring <= 8; ring++) {
          var rad = isl.r * ring * 0.12;
          for (var a = 0; a < 16; a++) {
            var ang = a / 16 * Math.PI * 2;
            var x = isl.x + Math.cos(ang) * rad;
            var z = isl.z + Math.sin(ang) * rad;
            var y = th(x, z);
            if (y > 1.2 && y < 26) return {x: x, z: z};
          }
        }
      } catch (error) {}
    }
    return {x: isl.x, z: isl.z};
  }

  function showVoyage(isl, fromName, dur) {
    var view = window.horizonVoyage;
    if (view && typeof view.start === 'function') {
      try { view.start(isl.name, fromName, isl.name, dur); return; } catch (error) {}
    }
  }
  function hideVoyage() {
    var view = window.horizonVoyage;
    if (view && typeof view.stop === 'function') {
      try { view.stop(); } catch (error) {}
    }
  }

  function travel(islId) {
    if (!h || !h.player || voyaging) return;
    var isl = islandById(islId);
    if (!isl) return;
    if (!islandOpen(isl)) {
      var gym = isl.req ? gymByBadge(isl.req) : null;
      toast(isl.name + ' is locked. Win the ' + (gym ? gym.badge : 'island badge') + ' at the Stadium.', 'warn');
      return;
    }
    // Find the dock you leave from (the nearest one) and the dock on the target island.
    var destDock = (h.dockFor && h.dockFor(isl.id)) || null;
    var fromDock = null;
    if (h.docks && h.docks.length) {
      var px = h.player.position.x, pz = h.player.position.z, best = 1e9;
      for (var i = 0; i < h.docks.length; i++) {
        var dk = h.docks[i], d = Math.hypot(px - dk.pierX, pz - dk.pierZ);
        if (d < best) { best = d; fromDock = dk; }
      }
    }
    closePanel();
    closeAirship();
    if (h.keys && h.keys.clear) h.keys.clear();
    if (!fromDock || !destDock || typeof h.sailFerry !== 'function') {
      // No docks: land directly on the island.
      var dest = isl.id === 'home' ? HOME : findLand(isl);
      var site0 = isl.id === 'home' ? null : worldSites[isl.id];
      if (site0) {
        var sx0 = site0.entryX + site0.sideX * 2.6 * site0.scale;
        var sz0 = site0.entryZ + site0.sideZ * 2.6 * site0.scale;
        if (h.terrainH && h.terrainH(sx0, sz0) > 0.5) dest = {x: sx0, z: sz0};
      }
      h.player.teleport(dest.x, dest.z);
      if (h.player.velocity && h.player.velocity.set) h.player.velocity.set(0, 0, 0);
      try { h.save(); } catch (error) {}
      toast('Welcome to ' + isl.name + '.', 'good');
      return;
    }
    if (fromDock.id === destDock.id) {
      h.player.teleport(destDock.entryX, destDock.entryZ);
      if (h.player.velocity && h.player.velocity.set) h.player.velocity.set(0, 0, 0);
      try { h.save(); } catch (error) {}
      toast('You are at the ' + isl.name + ' dock.', 'good');
      return;
    }
    var dist = Math.hypot(destDock.moorX - fromDock.moorX, destDock.moorZ - fromDock.moorZ);
    var dur = Math.max(2.6, Math.min(7.5, dist / 58));
    voyaging = true;
    var arrive = function () {
      if (!voyaging) return;
      voyaging = false;
      clearTimeout(voyageTimer);
      hideVoyage();
      // Step off the ferry onto the destination dock, then save.
      h.player.teleport(destDock.entryX, destDock.entryZ);
      if (h.player.velocity && h.player.velocity.set) h.player.velocity.set(0, 0, 0);
      try { h.save(); } catch (error) {}
      toast('The Island Ferry docks at ' + isl.name + '. Welcome!', 'good');
    };
    showVoyage(isl, fromDock.name, dur);
    // The ferry sails across the sea from dock to dock in the world.
    if (!h.sailFerry(fromDock, destDock, dur, arrive)) arrive();
    // Safety net if the ferry loop is paused.
    voyageTimer = setTimeout(arrive, dur * 1000 + 1800);
  }

  // ------------------------------------------------------------------
  // Airship panel: travel to open islands from the ship at the dock
  // ------------------------------------------------------------------
  function renderAirship() {
    var box = el('airshipList');
    var status = el('airshipStatus');
    if (status) status.textContent = badgeCount() + ' of ' + GYMS.length + ' badges';
    if (!box) return;
    box.innerHTML = ISLANDS.map(function (isl) {
      var open = islandOpen(isl);
      var gym = isl.req ? gymByBadge(isl.req) : null;
      return '<article class="stadium-island' + (open ? '' : ' locked') + '">'
        + '<div class="stadium-island-ico" aria-hidden="true">' + (open ? isl.icon : '🔒') + '</div>'
        + '<div class="stadium-info">'
        + '<strong>' + esc(isl.name) + '</strong>'
        + '<small>' + esc(isl.note) + '</small>'
        + '<small class="stadium-meta">' + (open ? 'Open · sail by Island Ferry' : 'Locked · win the ' + esc(gym ? gym.badge : 'island badge')) + '</small>'
        + '</div>'
        + '<button class="btn small ' + (open && isl.id !== 'home' ? 'primary' : 'ghost') + ' stadium-travel" type="button" data-island="' + isl.id + '"'
        + (open ? '' : ' disabled') + '>' + (isl.id === 'home' ? 'Camp' : 'Travel') + '</button>'
        + '</article>';
    }).join('');
  }

  function openAirship() {
    var panel = el('airshipPanel');
    if (!panel || !h || h.state !== 'playing' || h.inBattle || gymRun) return;
    var pause = el('pausePanel');
    if (pause) pause.classList.add('hidden');
    var dex = el('dexPanel');
    if (dex) dex.classList.add('hidden');
    if (h.keys && h.keys.clear) h.keys.clear();
    if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
    h.paused = true;
    panel.classList.remove('hidden');
    renderAirship();
  }

  function closeAirship() {
    var panel = el('airshipPanel');
    if (!panel || panel.classList.contains('hidden')) return;
    panel.classList.add('hidden');
    if (h && h.state === 'playing' && !h.inBattle && !gymRun) {
      h.paused = false;
      if (h.requestLook) h.requestLook();
    }
  }

  function gateCheck() {
    if (!h || h.state !== 'playing' || h.inBattle || h.paused || gymRun) return;
    if (!h.player || !h.player.position) return;
    var p = h.player.position;
    for (var i = 0; i < ISLANDS.length; i++) {
      var isl = ISLANDS[i];
      if (!isl.req || islandOpen(isl)) continue;
      if (Math.hypot(p.x - isl.x, p.z - isl.z) < isl.r + 10) {
        var gym = gymByBadge(isl.req);
        h.player.teleport(HOME.x, HOME.z);
        if (h.player.velocity && h.player.velocity.set) h.player.velocity.set(0, 0, 0);
        try { h.save(); } catch (error) {}
        toast(isl.name + ' is locked. Win the ' + (gym ? gym.badge : 'island badge') + ' at the Stadium.', 'warn');
        break;
      }
    }
  }

  // ------------------------------------------------------------------
  // Gym battles
  // ------------------------------------------------------------------
  function decorateGymBattle() {
    if (!gymRun || !h || !h.battle) return;
    var battle = h.battle;
    var gym = gymRun.gym;
    var member = gym.team[gymRun.index];
    var name = speciesName(member.id);
    var els = battle.els || {};
    if (els.foeName) els.foeName.textContent = gym.leader + '’s ' + name;
    if (els.foeLevel) els.foeLevel.textContent = 'Lv ' + member.level;
    if (els.ball) els.ball.classList.add('hidden');
    var tag = el('battleTag');
    if (tag) tag.textContent = 'GYM BATTLE · ' + gym.badge;
    if (typeof battle.setLog === 'function') {
      battle.setLog(gym.leader + ' sent out ' + name + '! (' + (gymRun.index + 1) + ' of ' + gym.team.length + ')');
    }
  }

  function startGymBattle() {
    if (!gymRun || !h || !h.battle) return;
    var gym = gymRun.gym;
    var member = gym.team[gymRun.index];
    var sp = speciesOf(member.id) || {id: member.id, name: 'Pokémon', types: ['normal'], tier: 'common', size: 1};
    var fighter = h.pickFighter();
    if (!fighter || !fighter.species) {
      gymRun = null;
      toast('Could not start the Gym battle.', 'warn');
      return;
    }
    gymRun.fighterId = fighter.species.id;
    var fake = {species: sp, removed: true, isLegendary: false, _hzGym: true};
    h.inBattle = true;
    if (h.keys && h.keys.clear) h.keys.clear();
    if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
    h.battle.start({wild: fake, fighter: fighter});
    var battle = h.battle;
    if (!battle || !battle.active) { gymRun = null; h.inBattle = false; return; }
    battle.foeLevel = member.level;
    var bonus = sp.tier === 'legendary' ? 40 : sp.tier === 'rare' ? 18 : sp.tier === 'uncommon' ? 10 : 0;
    battle.foeMax = battle.foeHp = Math.round(44 + member.level * 3.4 + bonus);
    if (typeof battle.refreshBars === 'function') battle.refreshBars();
    decorateGymBattle();
  }

  function finishGymBattle(outcome, run) {
    var gym = run.gym;
    gymRun = null;
    if (outcome === 'win') {
      if (run.index + 1 < gym.team.length) {
        gymRun = {gym: gym, index: run.index + 1};
        setTimeout(function () { startGymBattle(); }, 500);
        return;
      }
      saved.badges[gym.id] = true;
      saved.wins = (saved.wins || 0) + 1;
      write();
      var last = gym.team[gym.team.length - 1];
      var xp = (last.level + 6) * 30;
      var prog = window.horizonProgress;
      var result = null;
      if (prog && run.fighterId != null) {
        try { result = prog.addXp(run.fighterId, xp); } catch (error) {}
      }
      if (h) {
        h.coins = (h.coins || 0) + gym.reward;
        if (gym.rewardBall && h.addBalls) h.addBalls('master', gym.rewardBall);
        try { h.refreshHud(); h.save(); } catch (error) {}
      }
      var isl = gym.island ? islandById(gym.island) : null;
      var parts = [gym.badge + ' earned! +' + gym.reward + ' coins.'];
      if (isl) parts.push(isl.name + ' is now open.');
      if (gym.rewardBall) parts.push('+' + gym.rewardBall + ' Master Balls.');
      if (result && result.evolved && result.evolved.length) {
        parts.push(result.evolved.map(function (s) { return s.name; }).join(', then ') + ' evolved!');
      } else if (result && result.rec) {
        parts.push(speciesName(run.fighterId) + ' got ' + xp + ' XP' + (result.leveled > 0 ? ' and grew to Lv ' + result.rec.level : '') + '.');
      }
      toast(parts.join(' '), 'good');
      burst(gym.color);
      render();
    } else if (outcome === 'lose') {
      toast('You lost to ' + gym.leader + '. Level up and try again.', 'warn');
    } else {
      toast('You left the Gym challenge.', 'warn');
    }
  }

  function challenge(gymId) {
    if (!h || h.state !== 'playing' || h.inBattle || gymRun) return;
    var gym = gymById(gymId);
    if (!gym) return;
    if (saved.badges[gym.id]) { toast('You already have the ' + gym.badge + '.', 'good'); return; }
    var idx = GYMS.indexOf(gym);
    if (idx > 0 && !saved.badges[GYMS[idx - 1].id]) {
      toast('Win the ' + GYMS[idx - 1].badge + ' first.', 'warn');
      return;
    }
    gymRun = {gym: gym, index: 0, fighterId: null};
    var panel = el('stadiumPanel');
    if (panel) panel.classList.add('hidden');
    h.paused = false;
    startGymBattle();
  }

  function hookBattle(battle) {
    if (!battle || battle.__hzGymHooked) return;
    battle.__hzGymHooked = true;
    var originalLoad = battle.loadStage.bind(battle);
    battle.loadStage = function (ally, foe) {
      var pending = originalLoad(ally, foe);
      if (gymRun) {
        Promise.resolve(pending).then(function () {
          if (gymRun) decorateGymBattle();
        }, function () {});
      }
      return pending;
    };
    var originalSetLog = battle.setLog.bind(battle);
    battle.__hzBaseLog = originalSetLog;
    battle.setLog = function (text) {
      if (gymRun) {
        text = String(text)
          .replace(/^A wild .* appeared!$/, gymRun.gym.leader + ' is ready!')
          .replace(/^Go, .* A wild /, 'Go! Foe sent out ')
          .replace(/^Wild /, '');
      }
      return originalSetLog(text);
    };
  }

  function install() {
    h = window.horizon;
    if (!h || !h.battle || !h.pickFighter || !h.endBattle) return false;
    if (h.__hzStadiumInstalled) return true;
    h.__hzStadiumInstalled = true;

    hookBattle(h.battle);

    // Gym Masters do not let you catch their Pokémon.
    var originalThrowBall = h.battleThrowBall ? h.battleThrowBall.bind(h) : null;
    if (originalThrowBall) {
      h.battleThrowBall = function () {
        if (gymRun) return {empty: true, text: 'You cannot catch a Gym Master’s Pokémon.'};
        return originalThrowBall();
      };
    }

    var previousEndBattle = h.endBattle.bind(h);
    h.endBattle = function (outcome, wild) {
      var run = gymRun && wild && wild._hzGym ? gymRun : null;
      previousEndBattle(outcome, wild);
      if (run) finishGymBattle(outcome, run);
    };

    // The Stadium is no longer a menu: Gyms are buildings in the world.
    // Travel between islands is on the airship at the Pokémon Dock.
    var airshipList = el('airshipList');
    if (airshipList) airshipList.addEventListener('click', function (event) {
      var target = event.target && event.target.closest ? event.target.closest('[data-island]') : null;
      if (!target || target.disabled) return;
      var islId = target.getAttribute('data-island');
      if (islId) travel(islId);
    });
    var airshipClose = el('airshipCloseBtn');
    if (airshipClose) airshipClose.addEventListener('click', closeAirship);
    var closeBtn = el('stadiumCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closePanel);
    var tabG = el('stadiumTabGyms');
    if (tabG) tabG.addEventListener('click', function () { showTab('gyms'); });
    var tabI = el('stadiumTabIslands');
    if (tabI) tabI.addEventListener('click', function () { showTab('islands'); });

    var panel = el('stadiumPanel');
    if (panel) {
      panel.addEventListener('click', function (event) {
        var target = event.target && event.target.closest ? event.target.closest('[data-gym],[data-island]') : null;
        if (!target || target.disabled) return;
        var gymId = target.getAttribute('data-gym');
        if (gymId) { challenge(gymId); return; }
        var islId = target.getAttribute('data-island');
        if (islId) travel(islId);
      });
    }

    // Escape closes the Stadium panel before the game opens its pause menu.
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      var a = el('airshipPanel');
      if (a && !a.classList.contains('hidden')) {
        event.preventDefault();
        event.stopPropagation();
        closeAirship();
        return;
      }
      var p = el('stadiumPanel');
      if (p && !p.classList.contains('hidden')) {
        event.preventDefault();
        event.stopPropagation();
        closePanel();
      }
    }, true);

    // First badge already? Say it once.
    if (!fresh) {
      fresh = true;
      var n = badgeCount();
      if (n > 0) setTimeout(function () { toast('Stadium: ' + n + ' of ' + GYMS.length + ' badges. Walk to a stadium door to enter a Gym.', 'good'); }, 4500);
    }
    buildStadiums();
    if (!worldBuilt) {
      var bt = setInterval(function () {
        try { buildStadiums(); } catch (error) { console.warn('[Horizon stadium]', error); }
        if (worldBuilt) clearInterval(bt);
      }, 400);
    }
    render();
    setInterval(gateCheck, 700);
    return true;
  }

  var attempts = 0;
  var timer = setInterval(function () {
    attempts += 1;
    try {
      if (install() || attempts > 1200) clearInterval(timer);
    } catch (error) {
      clearInterval(timer);
      console.error('[Horizon stadium]', error);
    }
  }, 250);

  // Small API for other Horizon scripts and tests.
  window.horizonStadium = {
    gyms: GYMS,
    islands: ISLANDS,
    badges: function () { return JSON.parse(JSON.stringify(saved.badges)); },
    enter: enter,
    travel: travel,
    airship: openAirship,
    sites: function () { return worldSites; },
    open: openPanel
  };
})();
