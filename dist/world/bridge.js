// JesseWorld lobby bridge.
// The Jesse Games lobby owns the characters (trainers) and the rooms, and the
// character look, save and Pokémon live in the JesseWorld player database. This
// script hides the old in-game character and lobby screens, points the old
// player list at the trainer chosen in the lobby, and lets the world open by
// itself with that player's database profile.
(function () {
  var params = new URLSearchParams(location.search);
  if (!params.has('lobby')) return;

  var chosenId = String(params.get('id') || '');
  if (!/^[0-9a-f-]{36}$/.test(chosenId)) chosenId = '';
  var creative = params.get('creative') === '1';

  function jsonResponse(body, status) {
    return new Response(JSON.stringify(body), {status: status || 200, headers: {'Content-Type': 'application/json', 'Cache-Control': 'no-store'}});
  }

  // Keep the old player list to the trainer picked in the lobby. Every other
  // profile call goes to the real game server, so the database profile (look,
  // save and Pokémon) is loaded and saved as usual.
  var realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var path = url.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (path === '/api/profiles/shared' && method === 'GET' && chosenId) {
      return realFetch(input, init).then(function (response) {
        if (!response.ok) return response;
        return response.json().then(function (data) {
          var profiles = Array.isArray(data && data.profiles) ? data.profiles : [];
          var picked = profiles.filter(function (profile) { return profile.id === chosenId; });
          return jsonResponse({profiles: picked, storage: data.storage});
        });
      });
    }
    // The lobby mode (adventure/creative) is saved in the profile snapshot.
    if (path === '/api/profiles/' + chosenId + '/select' && method === 'POST') {
      return realFetch(input, init).then(function (response) {
        if (!response.ok) return response;
        return response.json().then(function (data) {
          var profile = data && data.profile;
          if (!profile || !profile.snapshot || profile.snapshot.creative === creative) return jsonResponse(data, response.status);
          var body = {snapshot: Object.assign({}, profile.snapshot, {creative: creative}), appearance: profile.appearance, soloWorld: profile.soloWorld};
          return realFetch('/api/profiles/' + chosenId, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json', 'X-Player-Library': data.accessToken},
            body: JSON.stringify(body)
          }).then(function (saved) {
            if (!saved.ok) return jsonResponse(data, response.status);
            return saved.json().then(function (fresh) {
              return jsonResponse({profile: Object.assign({}, profile, fresh), accessToken: data.accessToken});
            });
          }).catch(function () { return jsonResponse(data, response.status); });
        });
      });
    }
    return realFetch(input, init);
  };

  // Hide the old character screen and the old lobby. The new lobby is the app
  // around this page, and the world opens by itself for the chosen trainer.
  var style = document.createElement('style');
  style.textContent = [
    '#lobby, #player-profiles, #logout-dialog { display: none !important; }',
    '#game-menu #lobby-open, #game-menu #edit-player, #game-menu #admin-open, #game-menu #logout { display: none !important; }',
    '#game-menu details:has(#admin-open), #game-menu details:has(#logout) { display: none !important; }'
  ].join('\n');
  (document.head || document.documentElement).appendChild(style);

  // The game opens its old main menu first. Press the play button for the mode
  // from the link, then pick the trainer in the hidden player dialog.
  var pressed = false, picked = false, timer = null;
  function enterWorld() {
    if (pressed) return;
    var lobby = document.getElementById('lobby');
    if (!lobby || !lobby.open) return;
    var button = document.getElementById('lobby-close');
    if (!button || button.hidden) button = document.getElementById('lobby-single');
    if (!button || button.hidden) return;
    pressed = true;
    button.click();
  }
  function pickProfile() {
    if (picked) return;
    var dialog = document.getElementById('player-profiles');
    if (!dialog || !dialog.open) return;
    var editor = document.getElementById('profile-editor');
    if (editor && !editor.hidden) return;
    var button = document.querySelector('#profile-list button');
    if (!button || button.disabled) return;
    picked = true;
    button.click();
    if (timer) { clearInterval(timer); timer = null; }
  }
  function watch() {
    var lobby = document.getElementById('lobby');
    var dialog = document.getElementById('player-profiles');
    if (lobby) new MutationObserver(enterWorld).observe(lobby, {attributes: true, attributeFilter: ['open']});
    if (dialog) new MutationObserver(pickProfile).observe(dialog, {attributes: true, attributeFilter: ['open']});
    // The profile list fills in after its dialog opens, so peek while it loads.
    timer = setInterval(function () { enterWorld(); pickProfile(); }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();
})();
