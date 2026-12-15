const api = new URL('/api/fleet-command/rooms', location.origin);

export async function gameRequest(path = '', { method = 'GET', token, data } = {}) {
  const headers = {};
  if (token) headers.Authorization = 'Bearer ' + token;
  if (data) headers['Content-Type'] = 'application/json';
  const response = await fetch(api.href + path, {
    method, headers, body: data ? JSON.stringify(data) : undefined,
    cache: 'no-store', signal: AbortSignal.timeout(7000)
  });
  const contentType=response.headers.get('content-type')||'';
  const result=contentType.includes('application/json')?await response.json().catch(()=>null):null;
  if (!response.ok || !result || typeof result !== 'object' || Array.isArray(result)) {
    const message=typeof result?.error==='string'?result.error:
      'Fleet Command multiplayer is unavailable. You can still play Solo practice.';
    const error=new Error(message);
    error.status=response.status;
    throw error;
  }
  return result;
}

export function isRoomSnapshot(value) {
  const isBoard=board=>Array.isArray(board?.fleet)&&Array.isArray(board.shots)&&Number.isInteger(board.remaining);
  return typeof value?.id==="string"&&/^[a-f0-9]{24}$/.test(value.id)
    &&Number.isInteger(value.game)&&Number.isInteger(value.revision)
    &&isBoard(value.player)&&isBoard(value.enemy)&&Array.isArray(value.events);
}

export class OnlineGame {
  snapshot = null;
  closed = false;
  queue = Promise.resolve();

  constructor(id, token, update, connection) {
    this.id = id;
    this.token = token;
    this.update = update;
    this.connection = connection;
  }

  accept(snapshot) {
    this.queue = this.queue.catch(console.error).then(async () => {
      if(this.closed)return;
      if(!isRoomSnapshot(snapshot)||snapshot.id!==this.id)throw Error("The server did not return a game room.");
      if(this.snapshot&&snapshot.revision<=this.snapshot.revision)return;
      const previous = this.snapshot;
      this.snapshot = snapshot;
      await this.update(this, snapshot, previous);
    });
    return this.queue;
  }

  request(action, data = {}) {
    return gameRequest('/' + this.id + '/' + action, {
      method: 'POST', token: this.token, data: { ...data, game: this.snapshot.game }
    });
  }

  async watch() {
    if (this.closed) return;
    try {
      const snapshot = await gameRequest('/' + this.id, {token: this.token});
      if (this.closed) return;
      this.connection(this, '');
      await this.accept(snapshot);
    } catch (error) {
      if (this.closed) return;
      this.connection(this, error.status === 404 || error.status === 403 ? 'closed' : 'reconnecting');
    }
    if (!this.closed) this.timer = setTimeout(() => this.watch(), 850);
  }

  leaveOnExit() {
    if (this.closed || !this.snapshot) return;
    fetch(api.href + "/" + this.id + "/leave", {
      method: "POST", keepalive: true,
      headers: { Authorization: "Bearer " + this.token, "Content-Type": "application/json" },
      body: JSON.stringify({ game: this.snapshot.game }),
    }).catch(() => {});
    this.close();
  }

  close() {
    this.closed = true;
    clearTimeout(this.timer);
  }
}
