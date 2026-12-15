(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const gt=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${i}</svg>`,ze={home:gt('<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/>'),trainer:gt('<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-5.6 7-5.6s7 2 7 5.6"/>'),plus:gt('<path d="M12 5v14"/><path d="M5 12h14"/>'),solo:gt('<path d="M12 3v18"/><path d="M12 4h7l-2.4 3 2.4 3h-7"/>'),online:gt('<circle cx="9" cy="8.5" r="3"/><circle cx="17.5" cy="9.5" r="2.2"/><path d="M3.5 19.5c0-3 2.6-4.8 5.5-4.8s5.5 1.8 5.5 4.8"/><path d="M15.5 19.5c0-2.2 1.4-3.6 3.3-3.6s3.2 1.4 3.2 3.6"/>'),arrow:gt('<path d="M5 12h13"/><path d="m13 6 6 6-6 6"/>'),refresh:gt('<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/>'),copy:gt('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M6 15H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1"/>'),trash:gt('<path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/>'),play:gt('<path d="M8 5.5v13l11-6.5z"/>'),check:gt('<path d="m5 12.5 4.5 4.5L19 7"/>'),close:gt('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>'),flame:gt('<path d="M12 3c3 4 6 5.6 6 9.5A6 6 0 0 1 6 12.5C6 8.6 9 7 12 3Z"/>'),drop:gt('<path d="M12 3c3.5 4.5 6 7.4 6 10.4a6 6 0 0 1-12 0C6 10.4 8.5 7.5 12 3Z"/>'),leaf:gt('<path d="M5 19c9 1 14-4 14-14-9 0-14 5-14 14Z"/><path d="M5 19 15 9"/>'),bolt:gt('<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>'),dice:gt('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="8.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="8.5" cy="15.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/>'),crown:gt('<path d="M3 8l4 3 5-6 5 6 4-3-2 11H5z"/><path d="M5 19h14"/>'),city:gt('<path d="M3 20V10l6-3v13"/><path d="M9 20V6l6 3v11"/><path d="M15 20V12l6 2v6"/><path d="M2 20h20"/>'),ladder:gt('<path d="M7 3v18"/><path d="M17 3v18"/><path d="M7 7h10"/><path d="M7 12h10"/><path d="M7 17h10"/>'),cards:gt('<rect x="7" y="4" width="10" height="14" rx="2"/><rect x="3" y="7" width="10" height="13" rx="2" transform="rotate(-12 8 13)"/>'),duel:gt('<path d="M4 20 15 9"/><path d="M14 4l6 6-2 2-6-6z"/><path d="M5 14l5 5"/><path d="M13 20l7-7"/>'),monster:gt('<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10.5" r="1.3"/><circle cx="15" cy="10.5" r="1.3"/><path d="M8 15c1.4 1.6 6.6 1.6 8 0"/>'),mech:gt('<rect x="6" y="6" width="12" height="10" rx="2"/><path d="M9 16v4"/><path d="M15 16v4"/><path d="M2 10v3"/><path d="M22 10v3"/><circle cx="9.5" cy="11" r="1"/><circle cx="14.5" cy="11" r="1"/>'),robot:gt('<path d="M12 3v3"/><rect x="5" y="6" width="14" height="12" rx="3"/><circle cx="9.5" cy="11" r="1.2"/><circle cx="14.5" cy="11" r="1.2"/><path d="M9.5 15h5"/>'),car:gt('<path d="M3 15l2-5h14l2 5"/><rect x="2" y="14" width="20" height="4" rx="2"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'),lantern:gt('<path d="M9 4h6"/><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M12 7V4"/><path d="M7 21h10"/><path d="M12 12v3"/>'),craft:gt('<path d="M12 3 21 8v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>'),world:gt('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.4 3 14.6 0 18"/><path d="M12 3c-3 3.4-3 14.6 0 18"/>'),ship:gt('<path d="M3 17c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><path d="M5 13 12 4l7 9"/><path d="M12 4v9"/>'),book:gt('<path d="M4 5c3-1.4 5.4-1.4 8 0 2.6-1.4 5-1.4 8 0v14c-3-1.4-5.4-1.4-8 0-2.6-1.4-5-1.4-8 0z"/><path d="M12 5v14"/>')},Fl={charcoal:{label:"Charcoal Adventurer",note:"Hoodie, cargo trousers and gloves. Hair and cap can change.",height:2.05},trail:{label:"Red Trail Adventurer",note:"Fixed red-and-black streetwear look.",height:1.8}},Bl={curly:"Short curls",swept:"Side-swept",none:"No hair"},zd={none:"No cap",red:"Backward red cap"},Gi={adventure:{label:"Adventure",note:"Quests, creatures and collecting. Keep your gear on a knockout."},creative:{label:"Creative",note:"Build freely and fly. Nothing can hurt you."}},zl={avatar:"charcoal",avatarHair:"curly",avatarCap:"none",outfitTop:"#ffffff",outfitBottom:"#ffffff"},yp=/^#[0-9a-f]{6}$/i;function Hd(i={}){const e={...zl};Object.hasOwn(Fl,i?.avatar)&&(e.avatar=i.avatar),Object.hasOwn(Bl,i?.avatarHair)&&(e.avatarHair=i.avatarHair),Object.hasOwn(zd,i?.avatarCap)&&(e.avatarCap=i.avatarCap);for(const t of["outfitTop","outfitBottom"])yp.test(i?.[t]||"")&&(e[t]=i[t]);return e}function Ls(i,e="Trainer"){return String(i??"").replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,24)||e}function $i(i){return Ls(i,"?").trim().charAt(0).toUpperCase()}function Gd(i){return i===403}function bi(){location.pathname!=="/access-denied"&&location.replace("/access-denied")}const Hl="jesse-games-active-trainer-v1",xu="jesse-games-identity-v1",xp={avatar:"charcoal",avatarHair:"curly",avatarCap:"none",outfitTop:"#ffffff",outfitBottom:"#ffffff",gender:"male",skin:"#b98b69",hair:"#402c24",shirt:"#c96b48",pants:"#345b60",outfit:"cargo",accessory:"none",hairstyle:"auto",jacket:"hoodie"};let Qt=[],Vn=bp(),Gl="";function bp(){try{return localStorage.getItem(Hl)||null}catch{return null}}function Or(){try{Vn?localStorage.setItem(Hl,Vn):localStorage.removeItem(Hl)}catch{}}async function ws(i,{method:e="GET",token:t,body:n}={}){const s={};n!==void 0&&(s["Content-Type"]="application/json"),t&&(s["X-Player-Library"]=t);let r;try{r=await fetch("/api/profiles"+i,{method:e,headers:s,body:n===void 0?void 0:JSON.stringify(n)})}catch{throw Error("The game server is not reachable. Start the JesseWorld server and try again.")}if(Gd(r.status))throw bi(),Error("Access is restricted in your region.");let a;try{a=await r.json()}catch{throw Error("Player storage is unavailable. Check the /api/profiles route.")}if(!r.ok)throw Error(a?.error||"Player storage request failed.");return a}function Sp(i){return Hd({avatar:i?.avatar==="classic"?"trail":"charcoal",avatarHair:i?.avatarHair,avatarCap:i?.avatarCap,outfitTop:i?.outfitTop,outfitBottom:i?.outfitBottom})}function so(i,e={}){const t=Hd(i);return{...xp,...e&&typeof e=="object"?e:{},avatar:t.avatar==="trail"?"classic":"charcoal",avatarHair:t.avatarHair,avatarCap:t.avatarCap,outfitTop:t.outfitTop,outfitBottom:t.outfitBottom}}function Vl(i){return{id:i.id,name:Ls(i.name),look:Sp(i.appearance),level:Number.isFinite(i.level)?i.level:1,pokemonCount:Number.isFinite(i.pokemonCount)?i.pokemonCount:0,credits:Number.isFinite(i.credits)?i.credits:0,gameMode:i.gameMode||null,hasSoloWorld:!!i.hasSoloWorld,updatedAt:i.updatedAt||null}}async function Wl(){try{const i=await ws("/shared");Qt=(Array.isArray(i?.profiles)?i.profiles:[]).map(Vl),Gl=""}catch(i){Gl=i.message||"Could not load JesseWorld players."}return Qt.some(i=>i.id===Vn)||(Vn=Qt[0]?.id||null),Or(),Qt}function bu(){return Gl}function Mp(){return Qt}function Vd(){return Qt.find(i=>i.id===Vn)||Qt[0]||null}function wp(i){Qt.some(e=>e.id===i)&&(Vn=i,Or())}async function Ep({id:i,name:e,look:t}){const n=Ls(e);if(i){if(!Qt.find(u=>u.id===i))throw Error("Trainer not found in the database.");const o=await ws(`/${i}/select`,{method:"POST"}),l=so(t,o.profile?.appearance),c=await ws(`/${i}`,{method:"PUT",token:o.accessToken,body:{name:n,snapshot:o.profile?.snapshot||{},appearance:l,soloWorld:o.profile?.soloWorld||{}}});await Wl();const h=Qt.find(u=>u.id===i)||Vl({id:i,name:c.name,appearance:l});return Vn=h.id,Or(),h}const s=await ws("",{method:"POST",token:go(),body:{name:n,appearance:so(t)}});await Wl();const r=Qt.find(a=>a.id===s.id)||Vl(s);return Qt.some(a=>a.id===r.id)||Qt.unshift(r),Vn=r.id,Or(),r}async function Tp(i){const e=await ws(`/${i}/select`,{method:"POST"});await ws(`/${i}`,{method:"DELETE",token:e.accessToken}),Qt=Qt.filter(t=>t.id!==i),Vn===i&&(Vn=Qt[0]?.id||null),Or()}function go(){let i="";try{i=localStorage.getItem(xu)||""}catch{}if(!/^[a-f0-9]{64}$/.test(i)){i=Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(xu,i)}catch{}}return i}function Ap(i){const e=i.active(),t=i.trainers().length;return{html:`
      <div class="hero">
        <section class="hero-main">
          <span class="kicker">${ze.bolt} Trainer lobby</span>
          <h1>Jesse Games</h1>
          <p class="lead">Create your trainer, then play alone or with friends. Host a game or join an open one.</p>
          <div class="hero-actions">
            <button class="btn primary" type="button" data-route="games">${ze.online} Multiplayer</button>
            <button class="btn blue" type="button" data-route="solo">${ze.play} Single player</button>
            <button class="btn ghost" type="button" data-route="create">${ze.plus} ${e?"New character":"Create character"}</button>
          </div>
        </section>

        <aside class="hero-side">
          <div class="trainer-card">
            <div class="trainer-face" aria-hidden="true">${e?i.esc($i(e.name)):"+"}</div>
            <div>
              <p class="name">${e?i.esc(e.name):"No trainer yet"}</p>
              <p class="sub">${e?`${e.look.avatar==="trail"?"Red Trail Adventurer":"Charcoal Adventurer"} · Lv ${e.level||1} · ${e.pokemonCount||0} Pokémon`:"Create a character to start"}</p>
            </div>
          </div>
          <div class="divider" role="presentation"></div>
          <div class="mini-stats">
            <div class="mini-stat"><b>${t}</b><span>Trainers</span></div>
            <div class="mini-stat"><b>${e?`Lv ${e.level||1}`:"—"}</b><span>JesseWorld level</span></div>
          </div>
          <button class="btn ${e?"ghost":"grass"} wide" type="button" data-route="create">${e?"Edit your trainer":"Create your first trainer"}</button>
        </aside>
      </div>

      <div class="mode-grid">
        <button class="mode-card" type="button" data-route="solo" style="--accent:#ff9d5c">
          <span class="type-chip" style="--accent:#ff9d5c">Solo</span>
          <span class="mode-icon" style="--accent:#ff9d5c">${ze.flame}</span>
          <h3>Single player</h3>
          <p>Pick a trainer and a world, then play alone. Adventure, build or take a mission.</p>
          <span class="go">Start solo ${ze.arrow}</span>
        </button>

        <button class="mode-card" type="button" data-route="games" style="--accent:#8ec5ff">
          <span class="type-chip" style="--accent:#8ec5ff">Multiplayer</span>
          <span class="mode-icon" style="--accent:#8ec5ff">${ze.drop}</span>
          <h3>Multiplayer</h3>
          <p>Select your player, select a game, then host a table or join an open one.</p>
          <span class="go">Select player and game ${ze.arrow}</span>
        </button>

        <button class="mode-card" type="button" data-route="create" style="--accent:#a6e08a">
          <span class="type-chip" style="--accent:#a6e08a">Character</span>
          <span class="mode-icon" style="--accent:#a6e08a">${ze.leaf}</span>
          <h3>Character creation</h3>
          <p>Name your trainer, choose a model, hair, cap and outfit colours.</p>
          <span class="go">Open creator ${ze.arrow}</span>
        </button>
      </div>
    `,mount(){}}}const jc="180",Cp=0,Su=1,Rp=2,Wd=1,$d=2,ni=3,ai=0,un=1,cn=2,wi=0,Es=1,Mu=2,wu=3,Eu=4,Pp=5,Bi=100,Lp=101,Ip=102,Np=103,Dp=104,Up=200,Op=201,kp=202,Fp=203,$l=204,Xl=205,Bp=206,zp=207,Hp=208,Gp=209,Vp=210,Wp=211,$p=212,Xp=213,qp=214,ql=0,jl=1,Kl=2,Is=3,Yl=4,Jl=5,Zl=6,Ql=7,Xd=0,jp=1,Kp=2,Ei=0,Yp=1,Jp=2,Zp=3,Xs=4,Qp=5,em=6,tm=7,Tu="attached",nm="detached",qd=300,Ns=301,Ds=302,ec=303,tc=304,vo=306,Xi=1e3,Si=1001,ro=1002,en=1003,jd=1004,_r=1005,mn=1006,qa=1007,ii=1008,Wn=1009,Kd=1010,Yd=1011,kr=1012,Kc=1013,qi=1014,Ln=1015,Jr=1016,Yc=1017,Jc=1018,Fr=1020,Jd=35902,Zd=35899,Qd=1021,ef=1022,Sn=1023,Br=1026,zr=1027,Zc=1028,Qc=1029,tf=1030,eu=1031,tu=1033,ja=33776,Ka=33777,Ya=33778,Ja=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37808,uc=37809,hc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,vc=37816,_c=37817,yc=37818,xc=37819,bc=37820,Sc=37821,Mc=36492,wc=36494,Ec=36495,Tc=36283,Ac=36284,Cc=36285,Rc=36286,im=2200,sm=2201,rm=2202,Hr=2300,Gr=2301,No=2302,ys=2400,xs=2401,ao=2402,nu=2500,am=2501,om=0,nf=1,Pc=2,lm=3200,cm=3201,sf=0,um=1,yi="",At="srgb",an="srgb-linear",oo="linear",St="srgb",Ji=7680,Au=519,hm=512,dm=513,fm=514,rf=515,pm=516,mm=517,gm=518,vm=519,Lc=35044,Cu="300 es",zn=2e3,lo=2001;class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ru=1234567;const Mr=Math.PI/180,Us=180/Math.PI;function wn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function iu(i,e){return(i%e+e)%e}function _m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ym(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function xm(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function bm(i,e=1){return e-Math.abs(iu(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Em(i,e){return i+Math.random()*(e-i)}function Tm(i){return i*(.5-Math.random())}function Am(i){i!==void 0&&(Ru=i);let e=Ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cm(i){return i*Mr}function Rm(i){return i*Us}function Pm(i){return(i&i-1)===0&&i!==0}function Lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Im(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const af={DEG2RAD:Mr,RAD2DEG:Us,generateUUID:wn,clamp:ht,euclideanModulo:iu,mapLinear:_m,inverseLerp:ym,lerp:wr,damp:xm,pingpong:bm,smoothstep:Sm,smootherstep:Mm,randInt:wm,randFloat:Em,randFloatSpread:Tm,seededRandom:Am,degToRad:Cm,radToDeg:Rm,isPowerOfTwo:Pm,ceilPowerOfTwo:Lm,floorPowerOfTwo:Im,setQuaternionFromProperEuler:Nm,normalize:xt,denormalize:Pn};class Ee{constructor(e=0,t=0){Ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class In{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==p){let g=1-o;const m=l*d+c*f+h*p+u*_,S=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){const b=Math.sqrt(T),w=Math.atan2(b,m*S);g=Math.sin(g*w)/b,o=Math.sin(o*w)/b}const x=o*S;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+_*x,g===1-o){const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,n=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Do=new B,Pu=new In;class ct{constructor(e,t,n,s,r,a,o,l,c){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],S=s[1],T=s[4],x=s[7],b=s[2],w=s[5],M=s[8];return r[0]=a*_+o*S+l*b,r[3]=a*g+o*T+l*w,r[6]=a*m+o*x+l*M,r[1]=c*_+h*S+u*b,r[4]=c*g+h*T+u*w,r[7]=c*m+h*x+u*M,r[2]=d*_+f*S+p*b,r[5]=d*g+f*T+p*w,r[8]=d*m+f*x+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new ct;function of(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dm(){const i=Vr("canvas");return i.style.display="block",i}const Lu={};function Wr(i){i in Lu||(Lu[i]=!0,console.warn(i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Iu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){const i={enabled:!0,workingColorSpace:an,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[an]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:Iu,fromXYZ:Nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Iu,fromXYZ:Nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}const mt=Om();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zi;class km{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=Vr("canvas")),Zi.width=e.width,Zi.height=e.height;const s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fm=0;class su{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?km.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bm=0;const ko=new B;class Bt extends Yi{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=Si,s=Si,r=mn,a=ii,o=Sn,l=Wn,c=Bt.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=wn(),this.name="",this.source=new su(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=qd;Bt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,x=(f+1)/2,b=(m+1)/2,w=(h+d)/4,M=(u+_)/4,E=(p+g)/4;return T>x&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=M/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=M/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zm extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Bt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new su(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends zm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lf extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hm extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tn{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),sa.subVectors(this.max,ir),Qi.subVectors(e.a,ir),es.subVectors(e.b,ir),ts.subVectors(e.c,ir),ci.subVectors(es,Qi),ui.subVectors(ts,es),Ri.subVectors(Qi,ts);let t=[0,-ci.z,ci.y,0,-ui.z,ui.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,ui.z,0,-ui.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-ui.y,ui.x,0,-Ri.y,Ri.x,0];return!Fo(t,Qi,es,ts,sa)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,Qi,es,ts,sa))?!1:(ra.crossVectors(ci,ui),t=[ra.x,ra.y,ra.z],Fo(t,Qi,es,ts,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new B,new B,new B,new B,new B,new B,new B,new B],Tn=new B,ia=new tn,Qi=new B,es=new B,ts=new B,ci=new B,ui=new B,Ri=new B,ir=new B,sa=new B,ra=new B,Pi=new B;function Fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gm=new tn,sr=new B,Bo=new B;class Xn{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);const t=sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Bo)),this.expandByPoint(sr.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Jn=new B,zo=new B,aa=new B,hi=new B,Ho=new B,oa=new B,Go=new B;class Zr{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zo.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(zo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=hi.dot(this.direction),l=-hi.dot(aa),c=hi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zo).addScaledVector(aa,d),f}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){Ho.subVectors(t,e),oa.subVectors(n,e),Go.crossVectors(Ho,oa);let a=this.direction.dot(Go),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);const l=o*this.direction.dot(oa.crossVectors(hi,oa));if(l<0)return null;const c=o*this.direction.dot(Ho.cross(hi));if(c<0||l+c>a)return null;const h=-o*hi.dot(Go);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Wm)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),di.crossVectors(n,dn),di.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),di.crossVectors(n,dn)),di.normalize(),la.crossVectors(dn,di),s[0]=di.x,s[4]=la.x,s[8]=dn.x,s[1]=di.y,s[5]=la.y,s[9]=dn.y,s[2]=di.z,s[6]=la.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],S=n[3],T=n[7],x=n[11],b=n[15],w=s[0],M=s[4],E=s[8],v=s[12],y=s[1],C=s[5],L=s[9],P=s[13],F=s[2],N=s[6],O=s[10],z=s[14],R=s[3],G=s[7],ie=s[11],U=s[15];return r[0]=a*w+o*y+l*F+c*R,r[4]=a*M+o*C+l*N+c*G,r[8]=a*E+o*L+l*O+c*ie,r[12]=a*v+o*P+l*z+c*U,r[1]=h*w+u*y+d*F+f*R,r[5]=h*M+u*C+d*N+f*G,r[9]=h*E+u*L+d*O+f*ie,r[13]=h*v+u*P+d*z+f*U,r[2]=p*w+_*y+g*F+m*R,r[6]=p*M+_*C+g*N+m*G,r[10]=p*E+_*L+g*O+m*ie,r[14]=p*v+_*P+g*z+m*U,r[3]=S*w+T*y+x*F+b*R,r[7]=S*M+T*C+x*N+b*G,r[11]=S*E+T*L+x*O+b*ie,r[15]=S*v+T*P+x*z+b*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],S=u*g*c-_*d*c+_*l*f-o*g*f-u*l*m+o*d*m,T=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,x=h*_*c-p*u*c+p*o*f-a*_*f-h*o*m+a*u*m,b=p*u*l-h*_*l-p*o*d+a*_*d+h*o*g-a*u*g,w=t*S+n*T+s*x+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/w;return e[0]=S*M,e[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*m-n*d*m)*M,e[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*m+n*l*m)*M,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*M,e[4]=T*M,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*M,e[6]=(p*l*r-a*g*r-p*s*c+t*g*c+a*s*m-t*l*m)*M,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*M,e[8]=x*M,e[9]=(p*u*r-h*_*r-p*n*f+t*_*f+h*n*m-t*u*m)*M,e[10]=(a*_*r-p*o*r+p*n*c-t*_*c-a*n*m+t*o*m)*M,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*M,e[12]=b*M,e[13]=(h*_*s-p*u*s+p*n*d-t*_*d-h*n*g+t*u*g)*M,e[14]=(p*o*s-a*_*s-p*n*l+t*_*l+a*n*g-t*o*g)*M,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*M,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,S=l*c,T=l*h,x=l*u,b=n.x,w=n.y,M=n.z;return s[0]=(1-(_+m))*b,s[1]=(f+x)*b,s[2]=(p-T)*b,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+m))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(p+T)*M,s[9]=(g-S)*M,s[10]=(1-(d+_))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ns.set(s[0],s[1],s[2]).length();const a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);const c=1/r,h=1/a,u=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===lo)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===lo)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ns=new B,An=new lt,Vm=new B(0,0,0),Wm=new B(1,1,1),di=new B,la=new B,dn=new B,Du=new lt,Uu=new In;class $n{constructor(e=0,t=0,n=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $m=0;const Ou=new B,is=new In,Zn=new lt,ca=new B,rr=new B,Xm=new B,qm=new In,ku=new B(1,0,0),Fu=new B(0,1,0),Bu=new B(0,0,1),zu={type:"added"},jm={type:"removed"},ss={type:"childadded",child:null},Vo={type:"childremoved",child:null};class Mt extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new B,t=new $n,n=new In,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ct}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(rr,ca,this.up):Zn.lookAt(ca,rr,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Zn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Mt.DEFAULT_UP=new B(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new B,Qn=new B,Wo=new B,ei=new B,rs=new B,as=new B,Hu=new B,$o=new B,Xo=new B,qo=new B,jo=new vt,Ko=new vt,Yo=new vt;class bn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),Qn.subVectors(n,t),Wo.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(Qn),l=Cn.dot(Wo),c=Qn.dot(Qn),h=Qn.dot(Wo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(a,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return jo.setScalar(0),Ko.setScalar(0),Yo.setScalar(0),jo.fromBufferAttribute(e,t),Ko.fromBufferAttribute(e,n),Yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(Ko,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),Qn.subVectors(e,t),Cn.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Cn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;rs.subVectors(s,n),as.subVectors(r,n),$o.subVectors(e,n);const l=rs.dot($o),c=as.dot($o);if(l<=0&&c<=0)return t.copy(n);Xo.subVectors(e,s);const h=rs.dot(Xo),u=as.dot(Xo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(rs,a);qo.subVectors(e,r);const f=rs.dot(qo),p=as.dot(qo);if(p>=0&&f<=p)return t.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(as,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Hu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Hu,o);const m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=iu(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jo(a,r,e+1/3),this.g=Jo(a,r,e),this.b=Jo(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return mt.workingToColorSpace(Jt.copy(this),e),Math.round(ht(Jt.r*255,0,255))*65536+Math.round(ht(Jt.g*255,0,255))*256+Math.round(ht(Jt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=At){mt.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,s=Jt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(ua);const n=wr(fi.h,ua.h,t),s=wr(fi.s,ua.s,t),r=wr(fi.l,ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new Ye;Ye.NAMES=cf;let Km=0;class Nn extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Es,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Xl,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$l&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Mn extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new B,ha=new Ee;let Ym=0;class Kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}}class uf extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hf extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Jm=0;const _n=new lt,Zo=new Mt,os=new B,fn=new tn,ar=new tn,Vt=new B;class Ot extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?hf:uf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(fn.min,ar.min),fn.expandByPoint(Vt),Vt.addVectors(fn.max,ar.max),fn.expandByPoint(Vt)):(fn.expandByPoint(ar.min),fn.expandByPoint(ar.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Vt.add(os)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new B,l[E]=new B;const c=new B,h=new B,u=new B,d=new Ee,f=new Ee,p=new Ee,_=new B,g=new B;function m(E,v,y){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,v),p.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),o[E].add(_),o[v].add(_),o[y].add(_),l[E].add(g),l[v].add(g),l[y].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,v=S.length;E<v;++E){const y=S[E],C=y.start,L=y.count;for(let P=C,F=C+L;P<F;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const T=new B,x=new B,b=new B,w=new B;function M(E){b.fromBufferAttribute(s,E),w.copy(b);const v=o[E];T.copy(v),T.sub(b.multiplyScalar(b.dot(v))).normalize(),x.crossVectors(w,v);const C=x.dot(l[E])<0?-1:1;a.setXYZW(E,T.x,T.y,T.z,C)}for(let E=0,v=S.length;E<v;++E){const y=S[E],C=y.start,L=y.count;for(let P=C,F=C+L;P<F;P+=3)M(e.getX(P+0)),M(e.getX(P+1)),M(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gu=new lt,Li=new Zr,da=new Xn,Vu=new B,fa=new B,pa=new B,ma=new B,Qo=new B,ga=new B,Wu=new B,va=new B;class nt extends Mt{constructor(e=new Ot,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Qo.fromBufferAttribute(u,e),a?ga.addScaledVector(Qo,h):ga.addScaledVector(Qo.sub(t),h))}t.add(ga)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(da.containsPoint(Li.origin)===!1&&(Li.intersectSphere(da,Vu)===null||Li.origin.distanceToSquared(Vu)>(e.far-e.near)**2))&&(Gu.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=S,b=T;x<b;x+=3){const w=o.getX(x),M=o.getX(x+1),E=o.getX(x+2);s=_a(this,m,e,n,c,h,u,w,M,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const S=o.getX(g),T=o.getX(g+1),x=o.getX(g+2);s=_a(this,a,e,n,c,h,u,S,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=S,b=T;x<b;x+=3){const w=x,M=x+1,E=x+2;s=_a(this,m,e,n,c,h,u,w,M,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const S=g,T=g+1,x=g+2;s=_a(this,a,e,n,c,h,u,S,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Zm(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ai,o),l===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,fa),i.getVertexPosition(l,pa),i.getVertexPosition(c,ma);const h=Zm(i,e,t,n,fa,pa,ma,Wu);if(h){const u=new B;bn.getBarycoord(Wu,fa,pa,ma,u),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,u,new Ee)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,u,new Ee)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new B,materialIndex:0};bn.getNormal(fa,pa,ma,d.normal),h.face=d,h.barycoord=u}return h}class Et extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function p(_,g,m,S,T,x,b,w,M,E,v){const y=x/M,C=b/E,L=x/2,P=b/2,F=w/2,N=M+1,O=E+1;let z=0,R=0;const G=new B;for(let ie=0;ie<O;ie++){const U=ie*C-P;for(let te=0;te<N;te++){const de=te*y-L;G[_]=de*S,G[g]=U*T,G[m]=F,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),u.push(te/M),u.push(1-ie/E),z+=1}}for(let ie=0;ie<E;ie++)for(let U=0;U<M;U++){const te=d+U+N*ie,de=d+U+N*(ie+1),ne=d+(U+1)+N*(ie+1),ge=d+(U+1)+N*ie;l.push(te,de,ge),l.push(de,ne,ge),R+=6}o.addGroup(f,R,v),f+=R,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Os(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=Os(i[t]);for(const s in n)e[s]=n[s]}return e}function Qm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function df(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const e0={clone:Os,merge:rn};var t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ff extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new B,$u=new Ee,Xu=new Ee;class Ft extends ff{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Xu),t.subVectors(Xu,$u)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ls=-90,cs=1;class i0 extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ft(ls,cs,e,t);s.layers=this.layers,this.add(s);const r=new Ft(ls,cs,e,t);r.layers=this.layers,this.add(r);const a=new Ft(ls,cs,e,t);a.layers=this.layers,this.add(a);const o=new Ft(ls,cs,e,t);o.layers=this.layers,this.add(o);const l=new Ft(ls,cs,e,t);l.layers=this.layers,this.add(l);const c=new Ft(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class pf extends Bt{constructor(e=[],t=Ns,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class s0 extends ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Et(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:wi});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=mn),new i0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class yt extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const r0={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class au{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new au(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qs extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new B;class $r{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gf extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let us;const or=new B,hs=new B,ds=new B,fs=new Ee,lr=new Ee,vf=new lt,ya=new B,cr=new B,xa=new B,qu=new Ee,tl=new Ee,ju=new Ee;class a0 extends Mt{constructor(e=new gf){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new $r(n,3,0,!1)),us.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new Ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ba(ya.set(-.5,-.5,0),ds,a,hs,s,r),ba(cr.set(.5,-.5,0),ds,a,hs,s,r),ba(xa.set(.5,.5,0),ds,a,hs,s,r),qu.set(0,0),tl.set(1,0),ju.set(1,1);let o=e.ray.intersectTriangle(ya,cr,xa,!1,or);if(o===null&&(ba(cr.set(-.5,.5,0),ds,a,hs,s,r),tl.set(0,1),o=e.ray.intersectTriangle(ya,xa,cr,!1,or),o===null))return;const l=e.ray.origin.distanceTo(or);l<e.near||l>e.far||t.push({distance:l,point:or.clone(),uv:bn.getInterpolation(or,ya,cr,xa,qu,tl,ju,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ba(i,e,t,n,s,r){fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(lr.x=r*fs.x-s*fs.y,lr.y=s*fs.x+r*fs.y):lr.copy(fs),i.copy(e),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(vf)}const Ku=new B,Yu=new vt,Ju=new vt,o0=new B,Zu=new lt,Sa=new B,nl=new Xn,Qu=new lt,il=new Zr;class l0 extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(s),e.ray.intersectsSphere(nl)!==!1&&(Qu.copy(s).invert(),il.copy(e.ray).applyMatrix4(Qu),!(this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Yu.fromBufferAttribute(s.attributes.skinIndex,e),Ju.fromBufferAttribute(s.attributes.skinWeight,e),Ku.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Ju.getComponent(r);if(a!==0){const o=Yu.getComponent(r);Zu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(o0.copy(Ku).applyMatrix4(Zu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class _f extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yf extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=en,h=en,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const eh=new lt,c0=new lt;class ou{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:c0;eh.multiplyMatrices(o,t[r]),eh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new ou(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new yf(t,e,e,Sn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new _f),this.bones.push(a),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Ic extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new lt,th=new lt,Ma=[],nh=new tn,u0=new lt,ur=new nt,hr=new Xn;class lu extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),nh.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(nh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),hr.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),th.multiplyMatrices(n,ps),ur.matrixWorld=th,ur.raycast(e,Ma);for(let a=0,o=Ma.length;a<o;a++){const l=Ma[a];l.instanceId=r,l.object=this,t.push(l)}Ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yf(new Float32Array(s*this.count),s,this.count,Zc,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sl=new B,h0=new B,d0=new ct;class ki{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=sl.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Xn,f0=new Ee(.5,.5),wa=new B;class cu{constructor(e=new ki,t=new ki,n=new ki,s=new ki,r=new ki,a=new ki){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],S=r[12],T=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-p,b-S).normalize(),s[1].setComponents(c+a,f+h,m+p,b+S).normalize(),s[2].setComponents(c+o,f+u,m+_,b+T).normalize(),s[3].setComponents(c-o,f-u,m-_,b-T).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,m-g,b-x).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-x).normalize(),t===zn)s[5].setComponents(c+l,f+d,m+g,b+x).normalize();else if(t===lo)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);const t=f0.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xf extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const co=new B,uo=new B,ih=new lt,dr=new Zr,Ea=new Xn,rl=new B,sh=new B;class uu extends Mt{constructor(e=new Ot,t=new xf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)co.fromBufferAttribute(t,s-1),uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=co.distanceTo(uo);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;ih.copy(s).invert(),dr.copy(e.ray).applyMatrix4(ih);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=h.getX(_),S=h.getX(_+1),T=Ta(this,e,dr,l,m,S,_);T&&t.push(T)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(f),m=Ta(this,e,dr,l,_,g,p-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=Ta(this,e,dr,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Ta(this,e,dr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ta(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(co.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,r),t.distanceSqToSegment(co,uo,rl,sh)>n)return;rl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(rl);if(!(c<e.near||c>e.far))return{distance:c,point:sh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const rh=new B,ah=new B;class p0 extends uu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rh.fromBufferAttribute(t,s),ah.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rh.distanceTo(ah);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class m0 extends uu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class bf extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const oh=new lt,Nc=new Zr,Aa=new Xn,Ca=new B;class g0 extends Mt{constructor(e=new Ot,t=new bf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;oh.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(oh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){const g=c.getX(p);Ca.fromBufferAttribute(u,g),lh(Ca,g,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)Ca.fromBufferAttribute(u,p),lh(Ca,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function lh(i,e,t,n,s,r,a){const o=Nc.distanceSqToPoint(i);if(o<t){const l=new B;Nc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class _o extends Bt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sf extends Bt{constructor(e,t,n=qi,s,r,a,o=en,l=en,c,h=Br,u=1){if(h!==Br&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new su(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mf extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class yo extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new B,h=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Tt extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const _=[],g=n/2;let m=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function S(){const x=new B,b=new B;let w=0;const M=(t-e)/n;for(let E=0;E<=r;E++){const v=[],y=E/r,C=y*(t-e)+e;for(let L=0;L<=s;L++){const P=L/s,F=P*l+o,N=Math.sin(F),O=Math.cos(F);b.x=C*N,b.y=-y*n+g,b.z=C*O,u.push(b.x,b.y,b.z),x.set(N,M,O).normalize(),d.push(x.x,x.y,x.z),f.push(P,1-y),v.push(p++)}_.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){const y=_[v][E],C=_[v+1][E],L=_[v+1][E+1],P=_[v][E+1];(e>0||v!==0)&&(h.push(y,C,P),w+=3),(t>0||v!==r-1)&&(h.push(C,L,P),w+=3)}c.addGroup(m,w,0),m+=w}function T(x){const b=p,w=new Ee,M=new B;let E=0;const v=x===!0?e:t,y=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),p++;const C=p;for(let L=0;L<=s;L++){const F=L/s*l+o,N=Math.cos(F),O=Math.sin(F);M.x=v*O,M.y=g*y,M.z=v*N,u.push(M.x,M.y,M.z),d.push(0,y,0),w.x=N*.5+.5,w.y=O*.5*y+.5,f.push(w.x,w.y),p++}for(let L=0;L<s;L++){const P=b+L,F=C+L;x===!0?h.push(F,F+1,P):h.push(F+1,F,P),E+=3}c.addGroup(m,E,x===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bn extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Bn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new B,s=[],r=[],a=[],o=new B,l=new lt;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class hu extends qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class v0 extends hu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function du(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Ra=new B,al=new du,ol=new du,ll=new du;class wf extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),al.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),ol.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),ll.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ol.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ll.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(al.calc(l),ol.calc(l),ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ch(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _0(i,e){const t=1-i;return t*t*e}function y0(i,e){return 2*(1-i)*i*e}function x0(i,e){return i*i*e}function Er(i,e,t,n){return _0(i,e)+y0(i,t)+x0(i,n)}function b0(i,e){const t=1-i;return t*t*t*e}function S0(i,e){const t=1-i;return 3*t*t*i*e}function M0(i,e){return 3*(1-i)*i*i*e}function w0(i,e){return i*i*i*e}function Tr(i,e,t,n,s){return b0(i,e)+S0(i,t)+M0(i,n)+w0(i,s)}class Ef extends qn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(e,s.x,r.x,a.x,o.x),Tr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class E0 extends qn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(e,s.x,r.x,a.x,o.x),Tr(e,s.y,r.y,a.y,o.y),Tr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tf extends qn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class T0 extends qn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Af extends qn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class A0 extends qn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cf extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ch(o,l.x,c.x,h.x,u.x),ch(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}}var Dc=Object.freeze({__proto__:null,ArcCurve:v0,CatmullRomCurve3:wf,CubicBezierCurve:Ef,CubicBezierCurve3:E0,EllipseCurve:hu,LineCurve:Tf,LineCurve3:T0,QuadraticBezierCurve:Af,QuadraticBezierCurve3:A0,SplineCurve:Cf});class C0 extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Dc[s.type]().fromJSON(s))}return this}}class uh extends C0{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Tf(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Af(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Ef(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Cf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new hu(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ar extends uh{constructor(e){super(e),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new uh().fromJSON(s))}return this}}function R0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Rf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=D0(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xr(r,a,t,o,l,c,0),a}function Rf(i,e,t,n,s){let r;if(s===$0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hh(a/n|0,i[a],i[a+1],r);return r&&ks(r,r.next)&&(jr(r),r=r.next),r}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ks(t,t.next)||Pt(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&B0(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?L0(i,n,s,r):P0(i)){e.push(l.i,i.i,c.i),jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=I0(Ki(i),e),Xr(i,e,t,n,s,r,2)):a===2&&N0(i,e,t,n,s,r):Xr(Ki(i),e,t,n,s,r,1);break}}}function P0(i){const e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&yr(s,o,r,l,a,c,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function L0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=Uc(f,p,e,t,n),S=Uc(_,g,e,t,n);let T=i.prevZ,x=i.nextZ;for(;T&&T.z>=m&&x&&x.z<=S;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&yr(o,h,l,u,c,d,T.x,T.y)&&Pt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&yr(o,h,l,u,c,d,x.x,x.y)&&Pt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&yr(o,h,l,u,c,d,T.x,T.y)&&Pt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&yr(o,h,l,u,c,d,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function I0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ks(n,s)&&Lf(n,t,t.next,s)&&qr(n,s)&&qr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return Ki(t)}function N0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&G0(a,o)){let l=If(a,o);a=Ki(a,a.next),l=Ki(l,l.next),Xr(a,e,t,n,s,r,0),Xr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function D0(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Rf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(H0(c))}s.sort(U0);for(let r=0;r<s.length;r++)t=O0(s[r],t);return t}function U0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function O0(i,e){const t=k0(i,e);if(!t)return e;const n=If(t,i);return Ki(n,n.next),Ki(t,t.next)}function k0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ks(i,t))return t;do{if(ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);qr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&F0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function F0(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function B0(i,e,t,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z0(s)}function z0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function H0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function yr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pf(i,e,t,n,s,r,a,o)}function G0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V0(i,e)&&(qr(i,e)&&qr(e,i)&&W0(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||ks(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ks(i,e){return i.x===e.x&&i.y===e.y}function Lf(i,e,t,n){const s=La(Pt(i,e,t)),r=La(Pt(i,e,n)),a=La(Pt(t,n,i)),o=La(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&Pa(i,t,e)||r===0&&Pa(i,n,e)||a===0&&Pa(t,i,n)||o===0&&Pa(t,e,n))}function Pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function La(i){return i>0?1:i<0?-1:0}function V0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qr(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function W0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function If(i,e){const t=Oc(i.i,i.x,i.y),n=Oc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hh(i,e,t,n){const s=Oc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class X0{static triangulate(e,t,n=2){return R0(e,t,n)}}class bs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return bs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];dh(e),fh(n,e);let a=e.length;t.forEach(dh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,fh(n,t[l]);const o=X0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function dh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class As extends Ot{constructor(e=new Ar([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:q0;let T,x=!1,b,w,M,E;m&&(T=m.getSpacedPoints(h),x=!0,d=!1,b=m.computeFrenetFrames(h,!1),w=new B,M=new B,E=new B),d||(g=0,f=0,p=0,_=0);const v=o.extractPoints(c);let y=v.shape;const C=v.holes;if(!bs.isClockWise(y)){y=y.reverse();for(let J=0,oe=C.length;J<oe;J++){const re=C[J];bs.isClockWise(re)&&(C[J]=re.reverse())}}function P(J){const re=10000000000000001e-36;let ae=J[0];for(let _e=1;_e<=J.length;_e++){const me=_e%J.length,we=J[me],Ke=we.x-ae.x,Ge=we.y-ae.y,D=Ke*Ke+Ge*Ge,A=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ae.x),Math.abs(ae.y)),$=re*A*A;if(D<=$){J.splice(me,1),_e--;continue}ae=we}}P(y),C.forEach(P);const F=C.length,N=y;for(let J=0;J<F;J++){const oe=C[J];y=y.concat(oe)}function O(J,oe,re){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(oe,re)}const z=y.length;function R(J,oe,re){let ae,_e,me;const we=J.x-oe.x,Ke=J.y-oe.y,Ge=re.x-J.x,D=re.y-J.y,A=we*we+Ke*Ke,$=we*D-Ke*Ge;if(Math.abs($)>Number.EPSILON){const K=Math.sqrt(A),xe=Math.sqrt(Ge*Ge+D*D),Z=oe.x-Ke/K,Oe=oe.y+we/K,Re=re.x-D/xe,Xe=re.y+Ge/xe,q=((Re-Z)*D-(Xe-Oe)*Ge)/(we*D-Ke*Ge);ae=Z+we*q-J.x,_e=Oe+Ke*q-J.y;const V=ae*ae+_e*_e;if(V<=2)return new Ee(ae,_e);me=Math.sqrt(V/2)}else{let K=!1;we>Number.EPSILON?Ge>Number.EPSILON&&(K=!0):we<-Number.EPSILON?Ge<-Number.EPSILON&&(K=!0):Math.sign(Ke)===Math.sign(D)&&(K=!0),K?(ae=-Ke,_e=we,me=Math.sqrt(A)):(ae=we,_e=Ke,me=Math.sqrt(A/2))}return new Ee(ae/me,_e/me)}const G=[];for(let J=0,oe=N.length,re=oe-1,ae=J+1;J<oe;J++,re++,ae++)re===oe&&(re=0),ae===oe&&(ae=0),G[J]=R(N[J],N[re],N[ae]);const ie=[];let U,te=G.concat();for(let J=0,oe=F;J<oe;J++){const re=C[J];U=[];for(let ae=0,_e=re.length,me=_e-1,we=ae+1;ae<_e;ae++,me++,we++)me===_e&&(me=0),we===_e&&(we=0),U[ae]=R(re[ae],re[me],re[we]);ie.push(U),te=te.concat(U)}let de;if(g===0)de=bs.triangulateShape(N,C);else{const J=[],oe=[];for(let re=0;re<g;re++){const ae=re/g,_e=f*Math.cos(ae*Math.PI/2),me=p*Math.sin(ae*Math.PI/2)+_;for(let we=0,Ke=N.length;we<Ke;we++){const Ge=O(N[we],G[we],me);Te(Ge.x,Ge.y,-_e),ae===0&&J.push(Ge)}for(let we=0,Ke=F;we<Ke;we++){const Ge=C[we];U=ie[we];const D=[];for(let A=0,$=Ge.length;A<$;A++){const K=O(Ge[A],U[A],me);Te(K.x,K.y,-_e),ae===0&&D.push(K)}ae===0&&oe.push(D)}}de=bs.triangulateShape(J,oe)}const ne=de.length,ge=p+_;for(let J=0;J<z;J++){const oe=d?O(y[J],te[J],ge):y[J];x?(M.copy(b.normals[0]).multiplyScalar(oe.x),w.copy(b.binormals[0]).multiplyScalar(oe.y),E.copy(T[0]).add(M).add(w),Te(E.x,E.y,E.z)):Te(oe.x,oe.y,0)}for(let J=1;J<=h;J++)for(let oe=0;oe<z;oe++){const re=d?O(y[oe],te[oe],ge):y[oe];x?(M.copy(b.normals[J]).multiplyScalar(re.x),w.copy(b.binormals[J]).multiplyScalar(re.y),E.copy(T[J]).add(M).add(w),Te(E.x,E.y,E.z)):Te(re.x,re.y,u/h*J)}for(let J=g-1;J>=0;J--){const oe=J/g,re=f*Math.cos(oe*Math.PI/2),ae=p*Math.sin(oe*Math.PI/2)+_;for(let _e=0,me=N.length;_e<me;_e++){const we=O(N[_e],G[_e],ae);Te(we.x,we.y,u+re)}for(let _e=0,me=C.length;_e<me;_e++){const we=C[_e];U=ie[_e];for(let Ke=0,Ge=we.length;Ke<Ge;Ke++){const D=O(we[Ke],U[Ke],ae);x?Te(D.x,D.y+T[h-1].y,T[h-1].x+re):Te(D.x,D.y,u+re)}}}se(),le();function se(){const J=s.length/3;if(d){let oe=0,re=z*oe;for(let ae=0;ae<ne;ae++){const _e=de[ae];Se(_e[2]+re,_e[1]+re,_e[0]+re)}oe=h+g*2,re=z*oe;for(let ae=0;ae<ne;ae++){const _e=de[ae];Se(_e[0]+re,_e[1]+re,_e[2]+re)}}else{for(let oe=0;oe<ne;oe++){const re=de[oe];Se(re[2],re[1],re[0])}for(let oe=0;oe<ne;oe++){const re=de[oe];Se(re[0]+z*h,re[1]+z*h,re[2]+z*h)}}n.addGroup(J,s.length/3-J,0)}function le(){const J=s.length/3;let oe=0;fe(N,oe),oe+=N.length;for(let re=0,ae=C.length;re<ae;re++){const _e=C[re];fe(_e,oe),oe+=_e.length}n.addGroup(J,s.length/3-J,1)}function fe(J,oe){let re=J.length;for(;--re>=0;){const ae=re;let _e=re-1;_e<0&&(_e=J.length-1);for(let me=0,we=h+g*2;me<we;me++){const Ke=z*me,Ge=z*(me+1),D=oe+ae+Ke,A=oe+_e+Ke,$=oe+_e+Ge,K=oe+ae+Ge;ve(D,A,$,K)}}}function Te(J,oe,re){l.push(J),l.push(oe),l.push(re)}function Se(J,oe,re){be(J),be(oe),be(re);const ae=s.length/3,_e=S.generateTopUV(n,s,ae-3,ae-2,ae-1);k(_e[0]),k(_e[1]),k(_e[2])}function ve(J,oe,re,ae){be(J),be(oe),be(ae),be(oe),be(re),be(ae);const _e=s.length/3,me=S.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);k(me[0]),k(me[1]),k(me[3]),k(me[1]),k(me[2]),k(me[3])}function be(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function k(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return j0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dc[s.type]().fromJSON(s)),new As(n,e.options)}}const q0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-u),new Ee(d,1-p),new Ee(_,1-m)]:[new Ee(o,1-l),new Ee(h,1-u),new Ee(f,1-p),new Ee(g,1-m)]}};function j0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class xo extends Ot{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new B,d=new Ee,f=new B,p=new B,_=new B;let g=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let S=0;S<=t;S++){const T=n+S*h*s,x=Math.sin(T),b=Math.cos(T);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*b,a.push(u.x,u.y,u.z),d.x=S/t,d.y=w/(e.length-1),o.push(d.x,d.y);const M=l[3*w+0]*x,E=l[3*w+1],v=l[3*w+0]*b;c.push(M,E,v)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){const x=T+S*e.length,b=x,w=x+e.length,M=x+e.length+1,E=x+1;r.push(b,w,E),r.push(M,E,w)}this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.points,e.segments,e.phiStart,e.phiLength)}}class Fs extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const S=m*d-a;for(let T=0;T<c;T++){const x=T*u-r;p.push(x,-S,0),_.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const T=S+c*m,x=S+c*(m+1),b=S+1+c*(m+1),w=S+1+c*m;f.push(T,x,w),f.push(x,b,w)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nt extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new B,d=new B,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const S=[],T=m/n;let x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const w=b/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+T*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+x,1-T),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const T=h[m][S+1],x=h[m][S],b=h[m+1][S],w=h[m+1][S+1];(m!==0||a>0)&&f.push(T,x,w),(m!==n-1||l<Math.PI)&&f.push(x,b,w)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bs extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const _=p/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const _=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,S=(s+1)*f+p;a.push(_,g,S),a.push(g,m,S)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class at extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jn extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class K0 extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Y0 extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ia(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function J0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Z0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ph(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Nf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Qr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Q0 extends Qr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xs:r=e,o=2*t-n;break;case ao:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xs:a=e,l=2*n-t;break;case ao:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*_+.5*p,x=f*g-f*_;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+S*a[c+b]+T*a[l+b]+x*a[u+b];return r}}class Df extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class eg extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Dn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Q0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&J0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Gr;class js extends Dn{constructor(e,t,n){super(e,t,n)}}js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Hr;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Uf extends Dn{constructor(e,t,n,s){super(e,t,n,s)}}Uf.prototype.ValueTypeName="color";class zs extends Dn{constructor(e,t,n,s){super(e,t,n,s)}}zs.prototype.ValueTypeName="number";class tg extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Hs extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tg(this.times,this.values,this.getValueSize(),e)}}Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ks extends Dn{constructor(e,t,n){super(e,t,n)}}Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Hr;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends Dn{constructor(e,t,n,s){super(e,t,n,s)}}Gs.prototype.ValueTypeName="vector";class kc{constructor(e="",t=-1,n=[],s=nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ig(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Z0(l);l=ph(l,1,h),c=ph(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new zs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,_){if(f.length!==0){const g=[],m=[];Nf(f,g,m,p),g.length!==0&&_.push(new u(d,g,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let _=0;_<d[p].morphTargets.length;_++)f[d[p].morphTargets[_]]=-1;for(const _ in f){const g=[],m=[];for(let S=0;S!==d[p].morphTargets.length;++S){const T=d[p];g.push(T.time),m.push(T.morphTarget===_?1:0)}s.push(new zs(".morphTargetInfluence["+_+"]",g,m))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(Gs,f+".position",d,"pos",s),n(Hs,f+".quaternion",d,"rot",s),n(Gs,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function ng(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zs;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return Uf;case"quaternion":return Hs;case"bool":case"boolean":return js;case"string":return Ks}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ig(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ng(i.type);if(i.times===void 0){const t=[],n=[];Nf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class sg{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const rg=new sg;class Ys{constructor(e){this.manager=e!==void 0?e:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class ag extends Error{constructor(e,t){super(e),this.response=t}}class Of extends Ys{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=si.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ti[e]!==void 0){ti[e].push({onLoad:t,onProgress:n,onError:s});return}ti[e]=[],ti[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ti[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const g=new ReadableStream({start(m){S();function S(){u.read().then(({done:T,value:x})=>{if(T)m.close();else{_+=x.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let w=0,M=h.length;w<M;w++){const E=h[w];E.onProgress&&E.onProgress(b)}m.enqueue(x),S()}},T=>{m.error(T)})}}});return new Response(g)}else throw new ag(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{si.add(`file:${e}`,c);const h=ti[e];delete ti[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete ti[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=new WeakMap;class og extends Ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ms.get(a);u===void 0&&(u=[],ms.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Vr("img");function l(){h(),t&&t(this);const u=ms.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ms.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),si.remove(`image:${e}`);const d=ms.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),si.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class kf extends Ys{constructor(e){super(e)}load(e,t,n,s){const r=new Bt,a=new og(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class bo extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Js extends bo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const cl=new lt,mh=new B,gh=new B;class fu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cu,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lg extends fu{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class cg extends bo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const vh=new lt,fr=new B,ul=new B;class ug extends fu{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fr.setFromMatrixPosition(e.matrixWorld),n.position.copy(fr),ul.copy(n.position),ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ul),n.updateMatrixWorld(),s.makeTranslation(-fr.x,-fr.y,-fr.z),vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh,n.coordinateSystem,n.reversedDepth)}}class hg extends bo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ug}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class So extends ff{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dg extends fu{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class oi extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new dg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Cr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const hl=new WeakMap;class fg extends Ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(hl.has(a)===!0)s&&s(hl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return si.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hl.set(l,c),si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class pg extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class mg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class gg{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){In.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;In.multiplyQuaternionsFlat(e,a,e,t,e,n),In.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const pu="\\[\\]\\.:\\/",vg=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",_g="[^"+pu.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",mu),xg=/(WCOD+)?/.source.replace("WCOD",_g),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Mg=new RegExp("^"+yg+xg+bg+Sg+"$"),wg=["material","materials","bones","map"];class Eg{constructor(e,t,n){const s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class _t{constructor(e,t,n){this.path=t,this.parsedPath=n||_t.parseTrackName(t),this.node=_t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new _t.Composite(e,t,n):new _t(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(e){const t=Mg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=_t.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_t.Composite=Eg;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Tg{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ys,endingEnd:ys};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=sm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case am:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case nu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===rm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===im){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=xs,s.endingEnd=xs):(e?s.endingStart=this.zeroSlopeAtStart?xs:ys:s.endingStart=ao,t?s.endingEnd=this.zeroSlopeAtEnd?xs:ys:s.endingEnd=ao)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const Ag=new Float32Array(1);class Cg extends Yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=s[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new gg(_t.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Df(new Float32Array(2),new Float32Array(2),1,Ag),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?kc.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=nu),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new Tg(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?kc.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const _h=new lt;class Rg{constructor(e,t,n=0,s=1/0){this.ray=new Zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(e,t=!0,n=[]){return Fc(e,this,n,t),n.sort(yh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fc(e[s],this,n,t);return n.sort(yh),n}}function yh(i,e){return i.distance-e.distance}function Fc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Fc(r[a],e,t,!0)}}function xh(i,e,t,n){const s=Pg(n);switch(t){case Qd:return i*e;case Zc:return i*e/s.components*s.byteLength;case Qc:return i*e/s.components*s.byteLength;case tf:return i*e*2/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case ef:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case tu:return i*e*4/s.components*s.byteLength;case ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case wc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pg(i){switch(i){case Wn:case Kd:return{byteLength:1,components:1};case kr:case Yd:case Jr:return{byteLength:2,components:1};case Yc:case Jc:return{byteLength:2,components:4};case qi:case Kc:case Ln:return{byteLength:4,components:1};case Jd:case Zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);function Ff(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lg(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$g=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,iv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lv="gl_FragColor = linearToOutputTexel( gl_FragColor );",cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,g_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,__=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,X_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ey=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ty=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:Ig,alphahash_pars_fragment:Ng,alphamap_fragment:Dg,alphamap_pars_fragment:Ug,alphatest_fragment:Og,alphatest_pars_fragment:kg,aomap_fragment:Fg,aomap_pars_fragment:Bg,batching_pars_vertex:zg,batching_vertex:Hg,begin_vertex:Gg,beginnormal_vertex:Vg,bsdfs:Wg,iridescence_fragment:$g,bumpmap_pars_fragment:Xg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:jg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:Yg,color_fragment:Jg,color_pars_fragment:Zg,color_pars_vertex:Qg,color_vertex:ev,common:tv,cube_uv_reflection_fragment:nv,defaultnormal_vertex:iv,displacementmap_pars_vertex:sv,displacementmap_vertex:rv,emissivemap_fragment:av,emissivemap_pars_fragment:ov,colorspace_fragment:lv,colorspace_pars_fragment:cv,envmap_fragment:uv,envmap_common_pars_fragment:hv,envmap_pars_fragment:dv,envmap_pars_vertex:fv,envmap_physical_pars_fragment:wv,envmap_vertex:pv,fog_vertex:mv,fog_pars_vertex:gv,fog_fragment:vv,fog_pars_fragment:_v,gradientmap_pars_fragment:yv,lightmap_pars_fragment:xv,lights_lambert_fragment:bv,lights_lambert_pars_fragment:Sv,lights_pars_begin:Mv,lights_toon_fragment:Ev,lights_toon_pars_fragment:Tv,lights_phong_fragment:Av,lights_phong_pars_fragment:Cv,lights_physical_fragment:Rv,lights_physical_pars_fragment:Pv,lights_fragment_begin:Lv,lights_fragment_maps:Iv,lights_fragment_end:Nv,logdepthbuf_fragment:Dv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Ov,logdepthbuf_vertex:kv,map_fragment:Fv,map_pars_fragment:Bv,map_particle_fragment:zv,map_particle_pars_fragment:Hv,metalnessmap_fragment:Gv,metalnessmap_pars_fragment:Vv,morphinstance_vertex:Wv,morphcolor_vertex:$v,morphnormal_vertex:Xv,morphtarget_pars_vertex:qv,morphtarget_vertex:jv,normal_fragment_begin:Kv,normal_fragment_maps:Yv,normal_pars_fragment:Jv,normal_pars_vertex:Zv,normal_vertex:Qv,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:a_,premultiplied_alpha_fragment:o_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:u_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:v_,skinning_pars_vertex:__,skinning_vertex:y_,skinnormal_vertex:x_,specularmap_fragment:b_,specularmap_pars_fragment:S_,tonemapping_fragment:M_,tonemapping_pars_fragment:w_,transmission_fragment:E_,transmission_pars_fragment:T_,uv_pars_fragment:A_,uv_pars_vertex:C_,uv_vertex:R_,worldpos_vertex:P_,background_vert:L_,background_frag:I_,backgroundCube_vert:N_,backgroundCube_frag:D_,cube_vert:U_,cube_frag:O_,depth_vert:k_,depth_frag:F_,distanceRGBA_vert:B_,distanceRGBA_frag:z_,equirect_vert:H_,equirect_frag:G_,linedashed_vert:V_,linedashed_frag:W_,meshbasic_vert:$_,meshbasic_frag:X_,meshlambert_vert:q_,meshlambert_frag:j_,meshmatcap_vert:K_,meshmatcap_frag:Y_,meshnormal_vert:J_,meshnormal_frag:Z_,meshphong_vert:Q_,meshphong_frag:ey,meshphysical_vert:ty,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:ay,shadow_vert:oy,shadow_frag:ly,sprite_vert:cy,sprite_frag:uy},Fe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Fn={basic:{uniforms:rn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:rn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:rn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:rn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:rn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:rn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:rn([Fe.points,Fe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:rn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:rn([Fe.common,Fe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:rn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:rn([Fe.sprite,Fe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:rn([Fe.common,Fe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:rn([Fe.lights,Fe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Fn.physical={uniforms:rn([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Na={r:0,b:0,g:0},Ni=new $n,hy=new lt;function dy(i,e,t,n,s,r,a){const o=new Ye(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?t:e).get(x)),x}function _(T){let x=!1;const b=p(T);b===null?m(o,l):b&&b.isColor&&(m(b,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,x){const b=p(x);b&&(b.isCubeTexture||b.mapping===vo)?(h===void 0&&(h=new nt(new Et(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Os(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(x.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Ni)),h.material.toneMapped=mt.getTransfer(b.colorSpace)!==St,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new nt(new Fs(2,2),new Ai({name:"BackgroundMaterial",uniforms:Os(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=mt.getTransfer(b.colorSpace)!==St,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,x){T.getRGB(Na,df(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,x=1){o.set(T),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:_,addToRenderList:g,dispose:S}}function fy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(y,C,L,P,F){let N=!1;const O=u(P,L,C);r!==O&&(r=O,c(r.object)),N=f(y,P,L,F),N&&p(y,P,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(y,C,L,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,L){const P=L.wireframe===!0;let F=n[y.id];F===void 0&&(F={},n[y.id]=F);let N=F[C.id];N===void 0&&(N={},F[C.id]=N);let O=N[P];return O===void 0&&(O=d(l()),N[P]=O),O}function d(y){const C=[],L=[],P=[];for(let F=0;F<t;F++)C[F]=0,L[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:P,object:y,attributes:{},index:null}}function f(y,C,L,P){const F=r.attributes,N=C.attributes;let O=0;const z=L.getAttributes();for(const R in z)if(z[R].location>=0){const ie=F[R];let U=N[R];if(U===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),ie===void 0||ie.attribute!==U||U&&ie.data!==U.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function p(y,C,L,P){const F={},N=C.attributes;let O=0;const z=L.getAttributes();for(const R in z)if(z[R].location>=0){let ie=N[R];ie===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));const U={};U.attribute=ie,ie&&ie.data&&(U.data=ie.data),F[R]=U,O++}r.attributes=F,r.attributesNum=O,r.index=P}function _(){const y=r.newAttributes;for(let C=0,L=y.length;C<L;C++)y[C]=0}function g(y){m(y,0)}function m(y,C){const L=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;L[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),F[y]!==C&&(i.vertexAttribDivisor(y,C),F[y]=C)}function S(){const y=r.newAttributes,C=r.enabledAttributes;for(let L=0,P=C.length;L<P;L++)C[L]!==y[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function T(y,C,L,P,F,N,O){O===!0?i.vertexAttribIPointer(y,C,L,F,N):i.vertexAttribPointer(y,C,L,P,F,N)}function x(y,C,L,P){_();const F=P.attributes,N=L.getAttributes(),O=C.defaultAttributeValues;for(const z in N){const R=N[z];if(R.location>=0){let G=F[z];if(G===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){const ie=G.normalized,U=G.itemSize,te=e.get(G);if(te===void 0)continue;const de=te.buffer,ne=te.type,ge=te.bytesPerElement,se=ne===i.INT||ne===i.UNSIGNED_INT||G.gpuType===Kc;if(G.isInterleavedBufferAttribute){const le=G.data,fe=le.stride,Te=G.offset;if(le.isInstancedInterleavedBuffer){for(let Se=0;Se<R.locationSize;Se++)m(R.location+Se,le.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Se=0;Se<R.locationSize;Se++)g(R.location+Se);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Se=0;Se<R.locationSize;Se++)T(R.location+Se,U/R.locationSize,ne,ie,fe*ge,(Te+U/R.locationSize*Se)*ge,se)}else{if(G.isInstancedBufferAttribute){for(let le=0;le<R.locationSize;le++)m(R.location+le,G.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let le=0;le<R.locationSize;le++)g(R.location+le);i.bindBuffer(i.ARRAY_BUFFER,de);for(let le=0;le<R.locationSize;le++)T(R.location+le,U/R.locationSize,ne,ie,U*ge,U/R.locationSize*le*ge,se)}}else if(O!==void 0){const ie=O[z];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(R.location,ie);break;case 3:i.vertexAttrib3fv(R.location,ie);break;case 4:i.vertexAttrib4fv(R.location,ie);break;default:i.vertexAttrib1fv(R.location,ie)}}}}S()}function b(){E();for(const y in n){const C=n[y];for(const L in C){const P=C[L];for(const F in P)h(P[F].object),delete P[F];delete C[L]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const L in C){const P=C[L];for(const F in P)h(P[F].object),delete P[F];delete C[L]}delete n[y.id]}function M(y){for(const C in n){const L=n[C];if(L[y.id]===void 0)continue;const P=L[y.id];for(const F in P)h(P[F].object),delete P[F];delete L[y.id]}}function E(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function py(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function my(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Sn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const E=M===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Wn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ln&&!E)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:b,maxSamples:w}}function gy(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ki,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const S=r?0:n,T=S*4;let x=m.clippingState||null;l.value=x,x=h(p,d,T,f);for(let b=0;b!==T;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,x=f;T!==_;++T,x+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function vy(i){let e=new WeakMap;function t(a,o){return o===ec?a.mapping=Ns:o===tc&&(a.mapping=Ds),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ec||o===tc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new s0(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ss=4,bh=[.125,.215,.35,.446,.526,.582],zi=20,dl=new So,Sh=new Ye;let fl=null,pl=0,ml=0,gl=!1;const Fi=(1+Math.sqrt(5))/2,gs=1/Fi,Mh=[new B(-Fi,gs,0),new B(Fi,gs,0),new B(-gs,0,Fi),new B(gs,0,Fi),new B(0,Fi,-gs),new B(0,Fi,gs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],_y=new B;class wh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_y}=r;fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fl,pl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Jr,format:Sn,colorSpace:an,depthBuffer:!1},s=Eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yy(r)),this._blurMaterial=xy(r,e,t)}return s}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,n,s,r){const l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Sh),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Mn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new nt(new Et,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(Sh),m=!0);for(let T=0;T<6;T++){const x=T%3;x===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):x===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));const b=this._cubeSize;Da(s,x*b,T>2?b:0,b,b),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ns||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Da(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,dl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mh[(s-r-1)%Mh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new nt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zi-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);const m=[];let S=0;for(let M=0;M<zi;++M){const E=M/_,v=Math.exp(-E*E/2);m.push(v),M===0?S+=v:M<g&&(S+=2*v)}for(let M=0;M<m.length;M++)m[M]=m[M]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=p,d.mipInt.value=T-n;const x=this._sizeLods[s],b=3*x*(s>T-Ss?s-T+Ss:0),w=4*(this._cubeSize-x);Da(t,b,w,3*x,2*x),l.setRenderTarget(t),l.render(u,dl)}}function yy(i){const e=[],t=[],n=[];let s=i;const r=i-Ss+1+bh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ss?l=bh[a-i+Ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,S=new Float32Array(_*p*f),T=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let w=0;w<f;w++){const M=w%3*2/3-1,E=w>2?0:-1,v=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];S.set(v,_*p*w),T.set(d,g*p*w);const y=[w,w,w,w,w,w];x.set(y,m*p*w)}const b=new Ot;b.setAttribute("position",new Kt(S,_)),b.setAttribute("uv",new Kt(T,g)),b.setAttribute("faceIndex",new Kt(x,m)),e.push(b),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Eh(i,e,t){const n=new ji(i,e,t);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xy(i,e,t){const n=new Float32Array(zi),s=new B(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Th(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ah(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function gu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function by(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ec||l===tc,h=l===Ns||l===Ds;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new wh(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new wh(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Sy(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function My(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let T=0,x=S.length;T<x;T+=3){const b=S[T+0],w=S[T+1],M=S[T+2];d.push(b,w,w,M,M,b)}}else if(p!==void 0){const S=p.array;_=p.version;for(let T=0,x=S.length/3-1;T<x;T+=3){const b=T+0,w=T+1,M=T+2;d.push(b,w,w,M,M,b)}}else return;const g=new(of(d)?hf:uf)(d,1);g.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wy(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=f[S]*_[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ey(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ty(i,e,t){const n=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let b=o.attributes.position.count*x,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*w*4*u),E=new lf(M,b,w,u);E.type=Ln,E.needsUpdate=!0;const v=x*4;for(let C=0;C<u;C++){const L=m[C],P=S[C],F=T[C],N=b*w*4*C;for(let O=0;O<L.count;O++){const z=O*v;p===!0&&(s.fromBufferAttribute(L,O),M[N+z+0]=s.x,M[N+z+1]=s.y,M[N+z+2]=s.z,M[N+z+3]=0),_===!0&&(s.fromBufferAttribute(P,O),M[N+z+4]=s.x,M[N+z+5]=s.y,M[N+z+6]=s.z,M[N+z+7]=0),g===!0&&(s.fromBufferAttribute(F,O),M[N+z+8]=s.x,M[N+z+9]=s.y,M[N+z+10]=s.z,M[N+z+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Ee(b,w)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ay(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Bf=new Bt,Ch=new Sf(1,1),zf=new lf,Hf=new Hm,Gf=new pf,Rh=[],Ph=[],Lh=new Float32Array(16),Ih=new Float32Array(9),Nh=new Float32Array(4);function Zs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mo(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ry(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function Py(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Ly(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Iy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),Ht(t,n)}}function Ny(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),Ht(t,n)}}function Dy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Ht(t,n)}}function Uy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Oy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function ky(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Fy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function By(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Hy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Gy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Vy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=rf,r=Ch):r=Bf,t.setTexture2D(e||r,s)}function Wy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hf,s)}function $y(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gf,s)}function Xy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function qy(i){switch(i){case 5126:return Cy;case 35664:return Ry;case 35665:return Py;case 35666:return Ly;case 35674:return Iy;case 35675:return Ny;case 35676:return Dy;case 5124:case 35670:return Uy;case 35667:case 35671:return Oy;case 35668:case 35672:return ky;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return zy;case 36295:return Hy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Xy}}function jy(i,e){i.uniform1fv(this.addr,e)}function Ky(i,e){const t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function Yy(i,e){const t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Jy(i,e){const t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Zy(i,e){const t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qy(i,e){const t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ex(i,e){const t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tx(i,e){i.uniform1iv(this.addr,e)}function nx(i,e){i.uniform2iv(this.addr,e)}function ix(i,e){i.uniform3iv(this.addr,e)}function sx(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function ox(i,e){i.uniform3uiv(this.addr,e)}function lx(i,e){i.uniform4uiv(this.addr,e)}function cx(i,e,t){const n=this.cache,s=e.length,r=Mo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bf,r[a])}function ux(i,e,t){const n=this.cache,s=e.length,r=Mo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hf,r[a])}function hx(i,e,t){const n=this.cache,s=e.length,r=Mo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gf,r[a])}function dx(i,e,t){const n=this.cache,s=e.length,r=Mo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zf,r[a])}function fx(i){switch(i){case 5126:return jy;case 35664:return Ky;case 35665:return Yy;case 35666:return Jy;case 35674:return Zy;case 35675:return Qy;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return dx}}class px{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}}class mx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}}class gx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const vl=/(\w+)(\])?(\[|\.)?/g;function Dh(i,e){i.seq.push(e),i.map[e.id]=e}function vx(i,e,t){const n=i.name,s=n.length;for(vl.lastIndex=0;;){const r=vl.exec(n),a=vl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dh(t,c===void 0?new px(o,i,e):new mx(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new gx(o),Dh(t,u)),t=u}}}class Za{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);vx(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Uh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _x=37297;let yx=0;function xx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Oh=new ct;function bx(i){mt._getMatrix(Oh,mt.workingColorSpace,i);const e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(e),o)}else return r}function Sx(i,e){const t=bx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mx(i,e){let t;switch(e){case Yp:t="Linear";break;case Jp:t="Reinhard";break;case Zp:t="Cineon";break;case Xs:t="ACESFilmic";break;case em:t="AgX";break;case tm:t="Neutral";break;case Qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ua=new B;function wx(){mt.getLuminanceCoefficients(Ua);const i=Ua.x.toFixed(4),e=Ua.y.toFixed(4),t=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Tx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ax(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xr(i){return i!==""}function Fh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(i){return i.replace(Cx,Px)}const Rx=new Map;function Px(i,e){let t=ut[e];if(t===void 0){const n=Rx.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bc(t)}const Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(Lx,Ix)}function Ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$d?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Dx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Ds:e="ENVMAP_TYPE_CUBE";break;case vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ux(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function Ox(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xd:e="ENVMAP_BLENDING_MULTIPLY";break;case jp:e="ENVMAP_BLENDING_MIX";break;case Kp:e="ENVMAP_BLENDING_ADD";break}return e}function kx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Nx(t),c=Dx(t),h=Ux(t),u=Ox(t),d=kx(t),f=Ex(t),p=Tx(r),_=s.createProgram();let g,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xr).join(`
`),m.length>0&&(m+=`
`)):(g=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),m=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Sx("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),a=Bc(a),a=Fh(a,t),a=Bh(a,t),o=Bc(o),o=Fh(o,t),o=Bh(o,t),a=zh(a),o=zh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=S+g+a,x=S+m+o,b=Uh(s,s.VERTEX_SHADER,T),w=Uh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,b),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(w)||"",N=L.trim(),O=P.trim(),z=F.trim();let R=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,w);else{const ie=kh(s,b,"vertex"),U=kh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+ie+`
`+U)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||z==="")&&(G=!1);G&&(C.diagnostics={runnable:R,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(b),s.deleteShader(w),E=new Za(s,_),v=Ax(s,_)}let E;this.getUniforms=function(){return E===void 0&&M(this),E};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,_x)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}let Bx=0;class zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hx(e),t.set(e,n)),n}}class Hx{constructor(e){this.id=Bx++,this.code=e,this.usedTimes=0}}function Gx(i,e,t,n,s,r,a){const o=new ru,l=new zx,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,y,C,L,P){const F=L.fog,N=P.geometry,O=v.isMeshStandardMaterial?L.environment:null,z=(v.isMeshStandardMaterial?t:e).get(v.envMap||O),R=z&&z.mapping===vo?z.image.height:null,G=p[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,U=ie!==void 0?ie.length:0;let te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let de,ne,ge,se;if(G){const Ie=Fn[G];de=Ie.vertexShader,ne=Ie.fragmentShader}else de=v.vertexShader,ne=v.fragmentShader,l.update(v),ge=l.getVertexShaderID(v),se=l.getFragmentShaderID(v);const le=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Te=P.isInstancedMesh===!0,Se=P.isBatchedMesh===!0,ve=!!v.map,be=!!v.matcap,k=!!z,J=!!v.aoMap,oe=!!v.lightMap,re=!!v.bumpMap,ae=!!v.normalMap,_e=!!v.displacementMap,me=!!v.emissiveMap,we=!!v.metalnessMap,Ke=!!v.roughnessMap,Ge=v.anisotropy>0,D=v.clearcoat>0,A=v.dispersion>0,$=v.iridescence>0,K=v.sheen>0,xe=v.transmission>0,Z=Ge&&!!v.anisotropyMap,Oe=D&&!!v.clearcoatMap,Re=D&&!!v.clearcoatNormalMap,Xe=D&&!!v.clearcoatRoughnessMap,q=$&&!!v.iridescenceMap,V=$&&!!v.iridescenceThicknessMap,pe=K&&!!v.sheenColorMap,Ue=K&&!!v.sheenRoughnessMap,He=!!v.specularMap,Ne=!!v.specularColorMap,Qe=!!v.specularIntensityMap,H=xe&&!!v.transmissionMap,Ce=xe&&!!v.thicknessMap,De=!!v.gradientMap,$e=!!v.alphaMap,Ae=v.alphaTest>0,ye=!!v.alphaHash,Ve=!!v.extensions;let it=Ei;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(it=i.toneMapping);const he={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:de,fragmentShader:ne,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Se,batchingColor:Se&&P._colorsTexture!==null,instancing:Te,instancingColor:Te&&P.instanceColor!==null,instancingMorph:Te&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:an,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:be,envMap:k,envMapMode:k&&z.mapping,envMapCubeUVHeight:R,aoMap:J,lightMap:oe,bumpMap:re,normalMap:ae,displacementMap:d&&_e,emissiveMap:me,normalMapObjectSpace:ae&&v.normalMapType===um,normalMapTangentSpace:ae&&v.normalMapType===sf,metalnessMap:we,roughnessMap:Ke,anisotropy:Ge,anisotropyMap:Z,clearcoat:D,clearcoatMap:Oe,clearcoatNormalMap:Re,clearcoatRoughnessMap:Xe,dispersion:A,iridescence:$,iridescenceMap:q,iridescenceThicknessMap:V,sheen:K,sheenColorMap:pe,sheenRoughnessMap:Ue,specularMap:He,specularColorMap:Ne,specularIntensityMap:Qe,transmission:xe,transmissionMap:H,thicknessMap:Ce,gradientMap:De,opaque:v.transparent===!1&&v.blending===Es&&v.alphaToCoverage===!1,alphaMap:$e,alphaTest:Ae,alphaHash:ye,combine:v.combine,mapUv:ve&&_(v.map.channel),aoMapUv:J&&_(v.aoMap.channel),lightMapUv:oe&&_(v.lightMap.channel),bumpMapUv:re&&_(v.bumpMap.channel),normalMapUv:ae&&_(v.normalMap.channel),displacementMapUv:_e&&_(v.displacementMap.channel),emissiveMapUv:me&&_(v.emissiveMap.channel),metalnessMapUv:we&&_(v.metalnessMap.channel),roughnessMapUv:Ke&&_(v.roughnessMap.channel),anisotropyMapUv:Z&&_(v.anisotropyMap.channel),clearcoatMapUv:Oe&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Re&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:V&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(v.sheenRoughnessMap.channel),specularMapUv:He&&_(v.specularMap.channel),specularColorMapUv:Ne&&_(v.specularColorMap.channel),specularIntensityMapUv:Qe&&_(v.specularIntensityMap.channel),transmissionMapUv:H&&_(v.transmissionMap.channel),thicknessMapUv:Ce&&_(v.thicknessMap.channel),alphaMapUv:$e&&_(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ae||Ge),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(ve||$e),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:te,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&mt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:me&&v.emissiveMap.isVideoTexture===!0&&mt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===cn,flipSided:v.side===un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ve&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&v.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function m(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(S(y,v),T(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function S(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function T(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function x(v){const y=p[v.type];let C;if(y){const L=Fn[y];C=e0.clone(L.uniforms)}else C=v.uniforms;return C}function b(v,y){let C;for(let L=0,P=h.length;L<P;L++){const F=h[L];if(F.cacheKey===y){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Fx(i,y,v,r),h.push(C)),C}function w(v){if(--v.usedTimes===0){const y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function M(v){l.remove(v)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:M,programs:h,dispose:E}}function Vx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,p,_,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function o(u,d,f,p,_,g){const m=a(u,d,f,p,_,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,p,_,g){const m=a(u,d,f,p,_,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Wx),n.length>1&&n.sort(d||Gh),s.length>1&&s.sort(d||Gh)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $x(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Vh,i.set(n,[a])):s>=r.length?(a=new Vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ye};break;case"SpotLight":t={position:new B,direction:new B,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function qx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let jx=0;function Kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yx(i){const e=new Xx,t=qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new lt,a=new lt;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,S=0,T=0,x=0,b=0,w=0,M=0;c.sort(Kx);for(let v=0,y=c.length;v<y;v++){const C=c[v],L=C.color,P=C.intensity,F=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*P,u+=L.g*P,d+=L.b*P;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],P);M++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,R=t.get(C);R.shadowIntensity=z.intensity,R.shadowBias=z.bias,R.shadowNormalBias=z.normalBias,R.shadowRadius=z.radius,R.shadowMapSize=z.mapSize,n.directionalShadow[f]=R,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=C.shadow.matrix,S++}n.directional[f]=O,f++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(L).multiplyScalar(P),O.distance=F,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[_]=O;const z=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,z.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=z.matrix,C.castShadow){const R=t.get(C);R.shadowIntensity=z.intensity,R.shadowBias=z.bias,R.shadowNormalBias=z.normalBias,R.shadowRadius=z.radius,R.shadowMapSize=z.mapSize,n.spotShadow[_]=R,n.spotShadowMap[_]=N,x++}_++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(L).multiplyScalar(P),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=O,g++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const z=C.shadow,R=t.get(C);R.shadowIntensity=z.intensity,R.shadowBias=z.bias,R.shadowNormalBias=z.normalBias,R.shadowRadius=z.radius,R.shadowMapSize=z.mapSize,R.shadowCameraNear=z.camera.near,R.shadowCameraFar=z.camera.far,n.pointShadow[p]=R,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=C.shadow.matrix,T++}n.point[p]=O,p++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(P),O.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==_||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==S||E.numPointShadows!==T||E.numSpotShadows!==x||E.numSpotMaps!==b||E.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=M,E.directionalLength=f,E.pointLength=p,E.spotLength=_,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=S,E.numPointShadows=T,E.numSpotShadows=x,E.numSpotMaps=b,E.numLightProbes=M,n.version=jx++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const T=c[m];if(T.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(T.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(T.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Wh(i){const e=new Yx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Wh(i),e.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eb(i,e,t){let n=new cu;const s=new Ee,r=new Ee,a=new vt,o=new K0({depthPacking:cm}),l=new Y0,c={},h=t.maxTextureSize,u={[ai]:un,[un]:ai,[cn]:cn},d=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Zx,fragmentShader:Qx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ot;p.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new nt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wd;let m=this.type;this.render=function(w,M,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const v=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(wi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const P=m!==ni&&this.type===ni,F=m===ni&&this.type!==ni;for(let N=0,O=w.length;N<O;N++){const z=w[N],R=z.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);const G=R.getFrameExtents();if(s.multiply(G),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,R.mapSize.y=r.y)),R.map===null||P===!0||F===!0){const U=this.type!==ni?{minFilter:en,magFilter:en}:{};R.map!==null&&R.map.dispose(),R.map=new ji(s.x,s.y,U),R.map.texture.name=z.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const ie=R.getViewportCount();for(let U=0;U<ie;U++){const te=R.getViewport(U);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),L.viewport(a),R.updateMatrices(z,U),n=R.getFrustum(),x(M,E,R.camera,z,this.type)}R.isPointLightShadow!==!0&&this.type===ni&&S(R,E),R.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,y,C)};function S(w,M){const E=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ji(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(M,null,E,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(M,null,E,f,_,null)}function T(w,M,E,v){let y=null;const C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const L=y.uuid,P=M.uuid;let F=c[L];F===void 0&&(F={},c[L]=F);let N=F[P];N===void 0&&(N=y.clone(),F[P]=N,M.addEventListener("dispose",b)),y=N}if(y.visible=M.visible,y.wireframe=M.wireframe,v===ni?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:u[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=i.properties.get(y);L.light=E}return y}function x(w,M,E,v,y){if(w.visible===!1)return;if(w.layers.test(M.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const P=e.update(w),F=w.material;if(Array.isArray(F)){const N=P.groups;for(let O=0,z=N.length;O<z;O++){const R=N[O],G=F[R.materialIndex];if(G&&G.visible){const ie=T(w,G,v,y);w.onBeforeShadow(i,w,M,E,P,ie,R),i.renderBufferDirect(E,null,P,ie,w,R),w.onAfterShadow(i,w,M,E,P,ie,R)}}}else if(F.visible){const N=T(w,F,v,y);w.onBeforeShadow(i,w,M,E,P,N,null),i.renderBufferDirect(E,null,P,N,w,null),w.onAfterShadow(i,w,M,E,P,N,null)}}const L=w.children;for(let P=0,F=L.length;P<F;P++)x(L[P],M,E,v,y)}function b(w){w.target.removeEventListener("dispose",b);for(const E in c){const v=c[E],y=w.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}const tb={[ql]:jl,[Kl]:Zl,[Yl]:Ql,[Is]:Jl,[jl]:ql,[Zl]:Kl,[Ql]:Yl,[Jl]:Is};function nb(i,e){function t(){let H=!1;const Ce=new vt;let De=null;const $e=new vt(0,0,0,0);return{setMask:function(Ae){De!==Ae&&!H&&(i.colorMask(Ae,Ae,Ae,Ae),De=Ae)},setLocked:function(Ae){H=Ae},setClear:function(Ae,ye,Ve,it,he){he===!0&&(Ae*=it,ye*=it,Ve*=it),Ce.set(Ae,ye,Ve,it),$e.equals(Ce)===!1&&(i.clearColor(Ae,ye,Ve,it),$e.copy(Ce))},reset:function(){H=!1,De=null,$e.set(-1,0,0,0)}}}function n(){let H=!1,Ce=!1,De=null,$e=null,Ae=null;return{setReversed:function(ye){if(Ce!==ye){const Ve=e.get("EXT_clip_control");ye?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Ce=ye;const it=Ae;Ae=null,this.setClear(it)}},getReversed:function(){return Ce},setTest:function(ye){ye?le(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(ye){De!==ye&&!H&&(i.depthMask(ye),De=ye)},setFunc:function(ye){if(Ce&&(ye=tb[ye]),$e!==ye){switch(ye){case ql:i.depthFunc(i.NEVER);break;case jl:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case Ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$e=ye}},setLocked:function(ye){H=ye},setClear:function(ye){Ae!==ye&&(Ce&&(ye=1-ye),i.clearDepth(ye),Ae=ye)},reset:function(){H=!1,De=null,$e=null,Ae=null,Ce=!1}}}function s(){let H=!1,Ce=null,De=null,$e=null,Ae=null,ye=null,Ve=null,it=null,he=null;return{setTest:function(Ie){H||(Ie?le(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Ie){Ce!==Ie&&!H&&(i.stencilMask(Ie),Ce=Ie)},setFunc:function(Ie,j,pt){(De!==Ie||$e!==j||Ae!==pt)&&(i.stencilFunc(Ie,j,pt),De=Ie,$e=j,Ae=pt)},setOp:function(Ie,j,pt){(ye!==Ie||Ve!==j||it!==pt)&&(i.stencilOp(Ie,j,pt),ye=Ie,Ve=j,it=pt)},setLocked:function(Ie){H=Ie},setClear:function(Ie){he!==Ie&&(i.clearStencil(Ie),he=Ie)},reset:function(){H=!1,Ce=null,De=null,$e=null,Ae=null,ye=null,Ve=null,it=null,he=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,S=null,T=null,x=null,b=null,w=null,M=new Ye(0,0,0),E=0,v=!1,y=null,C=null,L=null,P=null,F=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(R)[1]),O=z>=1):R.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),O=z>=2);let G=null,ie={};const U=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),de=new vt().fromArray(U),ne=new vt().fromArray(te);function ge(H,Ce,De,$e){const Ae=new Uint8Array(4),ye=i.createTexture();i.bindTexture(H,ye),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<De;Ve++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,$e,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Ce+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return ye}const se={};se[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Is),re(!1),ae(Su),le(i.CULL_FACE),J(wi);function le(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function fe(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Te(H,Ce){return u[H]!==Ce?(i.bindFramebuffer(H,Ce),u[H]=Ce,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ce),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Se(H,Ce){let De=f,$e=!1;if(H){De=d.get(Ce),De===void 0&&(De=[],d.set(Ce,De));const Ae=H.textures;if(De.length!==Ae.length||De[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ve=Ae.length;ye<Ve;ye++)De[ye]=i.COLOR_ATTACHMENT0+ye;De.length=Ae.length,$e=!0}}else De[0]!==i.BACK&&(De[0]=i.BACK,$e=!0);$e&&i.drawBuffers(De)}function ve(H){return p!==H?(i.useProgram(H),p=H,!0):!1}const be={[Bi]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Ip]:i.FUNC_REVERSE_SUBTRACT};be[Np]=i.MIN,be[Dp]=i.MAX;const k={[Up]:i.ZERO,[Op]:i.ONE,[kp]:i.SRC_COLOR,[$l]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[Gp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[$p]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function J(H,Ce,De,$e,Ae,ye,Ve,it,he,Ie){if(H===wi){_===!0&&(fe(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),H!==Pp){if(H!==g||Ie!==v){if((m!==Bi||x!==Bi)&&(i.blendEquation(i.FUNC_ADD),m=Bi,x=Bi),Ie)switch(H){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,T=null,b=null,w=null,M.set(0,0,0),E=0,g=H,v=Ie}return}Ae=Ae||Ce,ye=ye||De,Ve=Ve||$e,(Ce!==m||Ae!==x)&&(i.blendEquationSeparate(be[Ce],be[Ae]),m=Ce,x=Ae),(De!==S||$e!==T||ye!==b||Ve!==w)&&(i.blendFuncSeparate(k[De],k[$e],k[ye],k[Ve]),S=De,T=$e,b=ye,w=Ve),(it.equals(M)===!1||he!==E)&&(i.blendColor(it.r,it.g,it.b,he),M.copy(it),E=he),g=H,v=!1}function oe(H,Ce){H.side===cn?fe(i.CULL_FACE):le(i.CULL_FACE);let De=H.side===un;Ce&&(De=!De),re(De),H.blending===Es&&H.transparent===!1?J(wi):J(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const $e=H.stencilWrite;o.setTest($e),$e&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),me(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function ae(H){H!==Cp?(le(i.CULL_FACE),H!==C&&(H===Su?i.cullFace(i.BACK):H===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),C=H}function _e(H){H!==L&&(O&&i.lineWidth(H),L=H)}function me(H,Ce,De){H?(le(i.POLYGON_OFFSET_FILL),(P!==Ce||F!==De)&&(i.polygonOffset(Ce,De),P=Ce,F=De)):fe(i.POLYGON_OFFSET_FILL)}function we(H){H?le(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ke(H){H===void 0&&(H=i.TEXTURE0+N-1),G!==H&&(i.activeTexture(H),G=H)}function Ge(H,Ce,De){De===void 0&&(G===null?De=i.TEXTURE0+N-1:De=G);let $e=ie[De];$e===void 0&&($e={type:void 0,texture:void 0},ie[De]=$e),($e.type!==H||$e.texture!==Ce)&&(G!==De&&(i.activeTexture(De),G=De),i.bindTexture(H,Ce||se[H]),$e.type=H,$e.texture=Ce)}function D(){const H=ie[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(H){de.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),de.copy(H))}function Ue(H){ne.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function He(H,Ce){let De=c.get(Ce);De===void 0&&(De=new WeakMap,c.set(Ce,De));let $e=De.get(H);$e===void 0&&($e=i.getUniformBlockIndex(Ce,H.name),De.set(H,$e))}function Ne(H,Ce){const $e=c.get(Ce).get(H);l.get(Ce)!==$e&&(i.uniformBlockBinding(Ce,$e,H.__bindingPointIndex),l.set(Ce,$e))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,ie={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,S=null,T=null,x=null,b=null,w=null,M=new Ye(0,0,0),E=0,v=!1,y=null,C=null,L=null,P=null,F=null,de.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:fe,bindFramebuffer:Te,drawBuffers:Se,useProgram:ve,setBlending:J,setMaterial:oe,setFlipSided:re,setCullFace:ae,setLineWidth:_e,setPolygonOffset:me,setScissorTest:we,activeTexture:Ke,bindTexture:Ge,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:$,texImage2D:q,texImage3D:V,updateUBOMapping:He,uniformBlockBinding:Ne,texStorage2D:Re,texStorage3D:Xe,texSubImage2D:K,texSubImage3D:xe,compressedTexSubImage2D:Z,compressedTexSubImage3D:Oe,scissor:pe,viewport:Ue,reset:Qe}}function ib(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return f?new OffscreenCanvas(D,A):Vr("canvas")}function _(D,A,$){let K=1;const xe=Ge(D);if((xe.width>$||xe.height>$)&&(K=$/Math.max(xe.width,xe.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(K*xe.width),Oe=Math.floor(K*xe.height);u===void 0&&(u=p(Z,Oe));const Re=A?p(Z,Oe):u;return Re.width=Z,Re.height=Oe,Re.getContext("2d").drawImage(D,0,0,Z,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Z+"x"+Oe+")."),Re}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,A,$,K,xe=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=A;if(A===i.RED&&($===i.FLOAT&&(Z=i.R32F),$===i.HALF_FLOAT&&(Z=i.R16F),$===i.UNSIGNED_BYTE&&(Z=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.R8UI),$===i.UNSIGNED_SHORT&&(Z=i.R16UI),$===i.UNSIGNED_INT&&(Z=i.R32UI),$===i.BYTE&&(Z=i.R8I),$===i.SHORT&&(Z=i.R16I),$===i.INT&&(Z=i.R32I)),A===i.RG&&($===i.FLOAT&&(Z=i.RG32F),$===i.HALF_FLOAT&&(Z=i.RG16F),$===i.UNSIGNED_BYTE&&(Z=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.RG8UI),$===i.UNSIGNED_SHORT&&(Z=i.RG16UI),$===i.UNSIGNED_INT&&(Z=i.RG32UI),$===i.BYTE&&(Z=i.RG8I),$===i.SHORT&&(Z=i.RG16I),$===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),$===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),$===i.UNSIGNED_INT&&(Z=i.RGB32UI),$===i.BYTE&&(Z=i.RGB8I),$===i.SHORT&&(Z=i.RGB16I),$===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),$===i.UNSIGNED_INT&&(Z=i.RGBA32UI),$===i.BYTE&&(Z=i.RGBA8I),$===i.SHORT&&(Z=i.RGBA16I),$===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),A===i.RGBA){const Oe=xe?oo:mt.getTransfer(K);$===i.FLOAT&&(Z=i.RGBA32F),$===i.HALF_FLOAT&&(Z=i.RGBA16F),$===i.UNSIGNED_BYTE&&(Z=Oe===St?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(D,A){let $;return D?A===null||A===qi||A===Fr?$=i.DEPTH24_STENCIL8:A===Ln?$=i.DEPTH32F_STENCIL8:A===kr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qi||A===Fr?$=i.DEPTH_COMPONENT24:A===Ln?$=i.DEPTH_COMPONENT32F:A===kr&&($=i.DEPTH_COMPONENT16),$}function b(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==mn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function w(D){const A=D.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A)}function M(D){const A=D.target;A.removeEventListener("dispose",M),y(A)}function E(D){const A=n.get(D);if(A.__webglInit===void 0)return;const $=D.source,K=d.get($);if(K){const xe=K[A.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&v(D),Object.keys(K).length===0&&d.delete($)}n.remove(D)}function v(D){const A=n.get(D);i.deleteTexture(A.__webglTexture);const $=D.source,K=d.get($);delete K[A.__cacheKey],a.memory.textures--}function y(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let xe=0;xe<A.__webglFramebuffer[K].length;xe++)i.deleteFramebuffer(A.__webglFramebuffer[K][xe]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=D.textures;for(let K=0,xe=$.length;K<xe;K++){const Z=n.get($[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove($[K])}n.remove(D)}let C=0;function L(){C=0}function P(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function F(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function N(D,A){const $=n.get(D);if(D.isVideoTexture&&we(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){const K=D.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se($,D,A);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function O(D,A){const $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){se($,D,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function z(D,A){const $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){se($,D,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function R(D,A){const $=n.get(D);if(D.version>0&&$.__version!==D.version){le($,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}const G={[Xi]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},ie={[en]:i.NEAREST,[jd]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},U={[hm]:i.NEVER,[vm]:i.ALWAYS,[dm]:i.LESS,[rf]:i.LEQUAL,[fm]:i.EQUAL,[gm]:i.GEQUAL,[pm]:i.GREATER,[mm]:i.NOTEQUAL};function te(D,A){if(A.type===Ln&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===mn||A.magFilter===qa||A.magFilter===_r||A.magFilter===ii||A.minFilter===mn||A.minFilter===qa||A.minFilter===_r||A.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,G[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,G[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,G[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ie[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,U[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==_r&&A.minFilter!==ii||A.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(D,A){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",w));const K=A.source;let xe=d.get(K);xe===void 0&&(xe={},d.set(K,xe));const Z=F(A);if(Z!==D.__cacheKey){xe[Z]===void 0&&(xe[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),xe[Z].usedTimes++;const Oe=xe[D.__cacheKey];Oe!==void 0&&(xe[D.__cacheKey].usedTimes--,Oe.usedTimes===0&&v(A)),D.__cacheKey=Z,D.__webglTexture=xe[Z].texture}return $}function ne(D,A,$){return Math.floor(Math.floor(D/$)/A)}function ge(D,A,$,K){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,K,A.data);else{Z.sort((V,pe)=>V.start-pe.start);let Oe=0;for(let V=1;V<Z.length;V++){const pe=Z[Oe],Ue=Z[V],He=pe.start+pe.count,Ne=ne(Ue.start,A.width,4),Qe=ne(pe.start,A.width,4);Ue.start<=He+1&&Ne===Qe&&ne(Ue.start+Ue.count-1,A.width,4)===Ne?pe.count=Math.max(pe.count,Ue.start+Ue.count-pe.start):(++Oe,Z[Oe]=Ue)}Z.length=Oe+1;const Re=i.getParameter(i.UNPACK_ROW_LENGTH),Xe=i.getParameter(i.UNPACK_SKIP_PIXELS),q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let V=0,pe=Z.length;V<pe;V++){const Ue=Z[V],He=Math.floor(Ue.start/4),Ne=Math.ceil(Ue.count/4),Qe=He%A.width,H=Math.floor(He/A.width),Ce=Ne,De=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Qe,H,Ce,De,$,K,A.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,q)}}function se(D,A,$){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);const xe=de(D,A),Z=A.source;t.bindTexture(K,D.__webglTexture,i.TEXTURE0+$);const Oe=n.get(Z);if(Z.version!==Oe.__version||xe===!0){t.activeTexture(i.TEXTURE0+$);const Re=mt.getPrimaries(mt.workingColorSpace),Xe=A.colorSpace===yi?null:mt.getPrimaries(A.colorSpace),q=A.colorSpace===yi||Re===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let V=_(A.image,!1,s.maxTextureSize);V=Ke(A,V);const pe=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type);let He=T(A.internalFormat,pe,Ue,A.colorSpace,A.isVideoTexture);te(K,A);let Ne;const Qe=A.mipmaps,H=A.isVideoTexture!==!0,Ce=Oe.__version===void 0||xe===!0,De=Z.dataReady,$e=b(A,V);if(A.isDepthTexture)He=x(A.format===zr,A.type),Ce&&(H?t.texStorage2D(i.TEXTURE_2D,1,He,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,He,V.width,V.height,0,pe,Ue,null));else if(A.isDataTexture)if(Qe.length>0){H&&Ce&&t.texStorage2D(i.TEXTURE_2D,$e,He,Qe[0].width,Qe[0].height);for(let Ae=0,ye=Qe.length;Ae<ye;Ae++)Ne=Qe[Ae],H?De&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Ne.width,Ne.height,pe,Ue,Ne.data):t.texImage2D(i.TEXTURE_2D,Ae,He,Ne.width,Ne.height,0,pe,Ue,Ne.data);A.generateMipmaps=!1}else H?(Ce&&t.texStorage2D(i.TEXTURE_2D,$e,He,V.width,V.height),De&&ge(A,V,pe,Ue)):t.texImage2D(i.TEXTURE_2D,0,He,V.width,V.height,0,pe,Ue,V.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){H&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,He,Qe[0].width,Qe[0].height,V.depth);for(let Ae=0,ye=Qe.length;Ae<ye;Ae++)if(Ne=Qe[Ae],A.format!==Sn)if(pe!==null)if(H){if(De)if(A.layerUpdates.size>0){const Ve=xh(Ne.width,Ne.height,A.format,A.type);for(const it of A.layerUpdates){const he=Ne.data.subarray(it*Ve/Ne.data.BYTES_PER_ELEMENT,(it+1)*Ve/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,it,Ne.width,Ne.height,1,pe,he)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,Ne.width,Ne.height,V.depth,pe,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,He,Ne.width,Ne.height,V.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,Ne.width,Ne.height,V.depth,pe,Ue,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,He,Ne.width,Ne.height,V.depth,0,pe,Ue,Ne.data)}else{H&&Ce&&t.texStorage2D(i.TEXTURE_2D,$e,He,Qe[0].width,Qe[0].height);for(let Ae=0,ye=Qe.length;Ae<ye;Ae++)Ne=Qe[Ae],A.format!==Sn?pe!==null?H?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,Ne.width,Ne.height,pe,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,He,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?De&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Ne.width,Ne.height,pe,Ue,Ne.data):t.texImage2D(i.TEXTURE_2D,Ae,He,Ne.width,Ne.height,0,pe,Ue,Ne.data)}else if(A.isDataArrayTexture)if(H){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,He,V.width,V.height,V.depth),De)if(A.layerUpdates.size>0){const Ae=xh(V.width,V.height,A.format,A.type);for(const ye of A.layerUpdates){const Ve=V.data.subarray(ye*Ae/V.data.BYTES_PER_ELEMENT,(ye+1)*Ae/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,V.width,V.height,1,pe,Ue,Ve)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,pe,Ue,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,V.width,V.height,V.depth,0,pe,Ue,V.data);else if(A.isData3DTexture)H?(Ce&&t.texStorage3D(i.TEXTURE_3D,$e,He,V.width,V.height,V.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,pe,Ue,V.data)):t.texImage3D(i.TEXTURE_3D,0,He,V.width,V.height,V.depth,0,pe,Ue,V.data);else if(A.isFramebufferTexture){if(Ce)if(H)t.texStorage2D(i.TEXTURE_2D,$e,He,V.width,V.height);else{let Ae=V.width,ye=V.height;for(let Ve=0;Ve<$e;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,He,Ae,ye,0,pe,Ue,null),Ae>>=1,ye>>=1}}else if(Qe.length>0){if(H&&Ce){const Ae=Ge(Qe[0]);t.texStorage2D(i.TEXTURE_2D,$e,He,Ae.width,Ae.height)}for(let Ae=0,ye=Qe.length;Ae<ye;Ae++)Ne=Qe[Ae],H?De&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,pe,Ue,Ne):t.texImage2D(i.TEXTURE_2D,Ae,He,pe,Ue,Ne);A.generateMipmaps=!1}else if(H){if(Ce){const Ae=Ge(V);t.texStorage2D(i.TEXTURE_2D,$e,He,Ae.width,Ae.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ue,V)}else t.texImage2D(i.TEXTURE_2D,0,He,pe,Ue,V);g(A)&&m(K),Oe.__version=Z.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function le(D,A,$){if(A.image.length!==6)return;const K=de(D,A),xe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);const Z=n.get(xe);if(xe.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+$);const Oe=mt.getPrimaries(mt.workingColorSpace),Re=A.colorSpace===yi?null:mt.getPrimaries(A.colorSpace),Xe=A.colorSpace===yi||Oe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);const q=A.isCompressedTexture||A.image[0].isCompressedTexture,V=A.image[0]&&A.image[0].isDataTexture,pe=[];for(let ye=0;ye<6;ye++)!q&&!V?pe[ye]=_(A.image[ye],!0,s.maxCubemapSize):pe[ye]=V?A.image[ye].image:A.image[ye],pe[ye]=Ke(A,pe[ye]);const Ue=pe[0],He=r.convert(A.format,A.colorSpace),Ne=r.convert(A.type),Qe=T(A.internalFormat,He,Ne,A.colorSpace),H=A.isVideoTexture!==!0,Ce=Z.__version===void 0||K===!0,De=xe.dataReady;let $e=b(A,Ue);te(i.TEXTURE_CUBE_MAP,A);let Ae;if(q){H&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Qe,Ue.width,Ue.height);for(let ye=0;ye<6;ye++){Ae=pe[ye].mipmaps;for(let Ve=0;Ve<Ae.length;Ve++){const it=Ae[Ve];A.format!==Sn?He!==null?H?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve,0,0,it.width,it.height,He,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve,Qe,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve,0,0,it.width,it.height,He,Ne,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve,Qe,it.width,it.height,0,He,Ne,it.data)}}}else{if(Ae=A.mipmaps,H&&Ce){Ae.length>0&&$e++;const ye=Ge(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Qe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(V){H?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,pe[ye].width,pe[ye].height,He,Ne,pe[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Qe,pe[ye].width,pe[ye].height,0,He,Ne,pe[ye].data);for(let Ve=0;Ve<Ae.length;Ve++){const he=Ae[Ve].image[ye].image;H?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve+1,0,0,he.width,he.height,He,Ne,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve+1,Qe,he.width,he.height,0,He,Ne,he.data)}}else{H?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,He,Ne,pe[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Qe,He,Ne,pe[ye]);for(let Ve=0;Ve<Ae.length;Ve++){const it=Ae[Ve];H?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve+1,0,0,He,Ne,it.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ve+1,Qe,He,Ne,it.image[ye])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),Z.__version=xe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function fe(D,A,$,K,xe,Z){const Oe=r.convert($.format,$.colorSpace),Re=r.convert($.type),Xe=T($.internalFormat,Oe,Re,$.colorSpace),q=n.get(A),V=n.get($);if(V.__renderTarget=A,!q.__hasExternalTextures){const pe=Math.max(1,A.width>>Z),Ue=Math.max(1,A.height>>Z);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,Z,Xe,pe,Ue,A.depth,0,Oe,Re,null):t.texImage2D(xe,Z,Xe,pe,Ue,0,Oe,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,xe,V.__webglTexture,0,_e(A)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,xe,V.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(D,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){const K=A.depthTexture,xe=K&&K.isDepthTexture?K.type:null,Z=x(A.stencilBuffer,xe),Oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=_e(A);me(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Z,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,D)}else{const K=A.textures;for(let xe=0;xe<K.length;xe++){const Z=K[xe],Oe=r.convert(Z.format,Z.colorSpace),Re=r.convert(Z.type),Xe=T(Z.internalFormat,Oe,Re,Z.colorSpace),q=_e(A);$&&me(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Xe,A.width,A.height):me(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,Xe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);const xe=K.__webglTexture,Z=_e(A);if(A.depthTexture.format===Br)me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(A.depthTexture.format===zr)me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function ve(D){const A=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const K=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){const xe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",xe)};K.addEventListener("dispose",xe),A.__depthDisposeCallback=xe}A.__boundDepthTexture=K}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const K=D.texture.mipmaps;K&&K.length>0?Se(A.__webglFramebuffer[0],D):Se(A.__webglFramebuffer,D)}else if($){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),Te(A.__webglDepthbuffer[K],D,!1);else{const xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Z)}}else{const K=D.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Te(A.__webglDepthbuffer,D,!1);else{const xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(D,A,$){const K=n.get(D);A!==void 0&&fe(K.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ve(D)}function k(D){const A=D.texture,$=n.get(D),K=n.get(A);D.addEventListener("dispose",M);const xe=D.textures,Z=D.isWebGLCubeRenderTarget===!0,Oe=xe.length>1;if(Oe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,a.memory.textures++),Z){$.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Re]=[];for(let Xe=0;Xe<A.mipmaps.length;Xe++)$.__webglFramebuffer[Re][Xe]=i.createFramebuffer()}else $.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Re=0;Re<A.mipmaps.length;Re++)$.__webglFramebuffer[Re]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Re=0,Xe=xe.length;Re<Xe;Re++){const q=n.get(xe[Re]);q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&me(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Re=0;Re<xe.length;Re++){const Xe=xe[Re];$.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Re]);const q=r.convert(Xe.format,Xe.colorSpace),V=r.convert(Xe.type),pe=T(Xe.internalFormat,q,V,Xe.colorSpace,D.isXRRenderTarget===!0),Ue=_e(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,pe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,$.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Te($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),te(i.TEXTURE_CUBE_MAP,A);for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0)for(let Xe=0;Xe<A.mipmaps.length;Xe++)fe($.__webglFramebuffer[Re][Xe],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Xe);else fe($.__webglFramebuffer[Re],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);g(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Re=0,Xe=xe.length;Re<Xe;Re++){const q=xe[Re],V=n.get(q);let pe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,V.__webglTexture),te(pe,q),fe($.__webglFramebuffer,D,q,i.COLOR_ATTACHMENT0+Re,pe,0),g(q)&&m(pe)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Re=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,K.__webglTexture),te(Re,A),A.mipmaps&&A.mipmaps.length>0)for(let Xe=0;Xe<A.mipmaps.length;Xe++)fe($.__webglFramebuffer[Xe],D,A,i.COLOR_ATTACHMENT0,Re,Xe);else fe($.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,Re,0);g(A)&&m(Re),t.unbindTexture()}D.depthBuffer&&ve(D)}function J(D){const A=D.textures;for(let $=0,K=A.length;$<K;$++){const xe=A[$];if(g(xe)){const Z=S(D),Oe=n.get(xe).__webglTexture;t.bindTexture(Z,Oe),m(Z),t.unbindTexture()}}}const oe=[],re=[];function ae(D){if(D.samples>0){if(me(D)===!1){const A=D.textures,$=D.width,K=D.height;let xe=i.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(D),Re=A.length>1;if(Re)for(let q=0;q<A.length;q++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Xe=D.texture.mipmaps;Xe&&Xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let q=0;q<A.length;q++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[q]);const V=n.get(A[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,$,K,0,0,$,K,xe,i.NEAREST),l===!0&&(oe.length=0,re.length=0,oe.push(i.COLOR_ATTACHMENT0+q),D.depthBuffer&&D.resolveDepthBuffer===!1&&(oe.push(Z),re.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let q=0;q<A.length;q++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[q]);const V=n.get(A[q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function _e(D){return Math.min(s.maxSamples,D.samples)}function me(D){const A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function we(D){const A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Ke(D,A){const $=D.colorSpace,K=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==an&&$!==yi&&(mt.getTransfer($)===St?(K!==Sn||xe!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=R,this.rebindTextures=be,this.setupRenderTarget=k,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=me}function sb(i,e){function t(n,s=yi){let r;const a=mt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kd)return i.BYTE;if(n===Yd)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Jr)return i.HALF_FLOAT;if(n===Qd)return i.ALPHA;if(n===ef)return i.RGB;if(n===Sn)return i.RGBA;if(n===Br)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===tf)return i.RG;if(n===eu)return i.RG_INTEGER;if(n===tu)return i.RGBA_INTEGER;if(n===ja||n===Ka||n===Ya||n===Ja)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===_c||n===yc||n===xc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===wc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Cc||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ai({vertexShader:rb,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lb extends Yi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",g=new ob,m={},S=t.getContextAttributes();let T=null,x=null;const b=[],w=[],M=new Ee;let E=null;const v=new Ft;v.viewport=new vt;const y=new Ft;y.viewport=new vt;const C=[v,y],L=new pg;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let le=b[se];return le===void 0&&(le=new el,b[se]=le),le.getTargetRaySpace()},this.getControllerGrip=function(se){let le=b[se];return le===void 0&&(le=new el,b[se]=le),le.getGripSpace()},this.getHand=function(se){let le=b[se];return le===void 0&&(le=new el,b[se]=le),le.getHandSpace()};function N(se){const le=w.indexOf(se.inputSource);if(le===-1)return;const fe=b[le];fe!==void 0&&(fe.update(se.inputSource,se.frame,c||a),fe.dispatchEvent({type:se.type,data:se.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let se=0;se<b.length;se++){const le=w[se];le!==null&&(w[se]=null,b[se].disconnect(le))}P=null,F=null,g.reset();for(const se in m)delete m[se];e.setRenderTarget(T),f=null,d=null,u=null,s=null,x=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Te=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?zr:Br,Te=S.stencil?Fr:qi);const ve={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ji(d.textureWidth,d.textureHeight,{format:Sn,type:Wn,depthTexture:new Sf(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ji(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(se){for(let le=0;le<se.removed.length;le++){const fe=se.removed[le],Te=w.indexOf(fe);Te>=0&&(w[Te]=null,b[Te].disconnect(fe))}for(let le=0;le<se.added.length;le++){const fe=se.added[le];let Te=w.indexOf(fe);if(Te===-1){for(let ve=0;ve<b.length;ve++)if(ve>=w.length){w.push(fe),Te=ve;break}else if(w[ve]===null){w[ve]=fe,Te=ve;break}if(Te===-1)break}const Se=b[Te];Se&&Se.connect(fe)}}const R=new B,G=new B;function ie(se,le,fe){R.setFromMatrixPosition(le.matrixWorld),G.setFromMatrixPosition(fe.matrixWorld);const Te=R.distanceTo(G),Se=le.projectionMatrix.elements,ve=fe.projectionMatrix.elements,be=Se[14]/(Se[10]-1),k=Se[14]/(Se[10]+1),J=(Se[9]+1)/Se[5],oe=(Se[9]-1)/Se[5],re=(Se[8]-1)/Se[0],ae=(ve[8]+1)/ve[0],_e=be*re,me=be*ae,we=Te/(-re+ae),Ke=we*-re;if(le.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Ke),se.translateZ(we),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Se[10]===-1)se.projectionMatrix.copy(le.projectionMatrix),se.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Ge=be+we,D=k+we,A=_e-Ke,$=me+(Te-Ke),K=J*k/D*Ge,xe=oe*k/D*Ge;se.projectionMatrix.makePerspective(A,$,K,xe,Ge,D),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function U(se,le){le===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(le.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let le=se.near,fe=se.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),L.near=y.near=v.near=le,L.far=y.far=v.far=fe,(P!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,F=L.far),L.layers.mask=se.layers.mask|6,v.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;const Te=se.parent,Se=L.cameras;U(L,Te);for(let ve=0;ve<Se.length;ve++)U(Se[ve],Te);Se.length===2?ie(L,v,y):L.projectionMatrix.copy(v.projectionMatrix),te(se,L,Te)};function te(se,le,fe){fe===null?se.matrix.copy(le.matrixWorld):(se.matrix.copy(fe.matrixWorld),se.matrix.invert(),se.matrix.multiply(le.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(le.projectionMatrix),se.projectionMatrixInverse.copy(le.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Us*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(se){return m[se]};let de=null;function ne(se,le){if(h=le.getViewerPose(c||a),p=le,h!==null){const fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Te=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,Te=!0);for(let k=0;k<fe.length;k++){const J=fe[k];let oe=null;if(f!==null)oe=f.getViewport(J);else{const ae=u.getViewSubImage(d,J);oe=ae.viewport,k===0&&(e.setRenderTargetTextures(x,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(x))}let re=C[k];re===void 0&&(re=new Ft,re.layers.enable(k),re.viewport=new vt,C[k]=re),re.matrix.fromArray(J.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(J.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(oe.x,oe.y,oe.width,oe.height),k===0&&(L.matrix.copy(re.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Te===!0&&L.cameras.push(re)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const k=u.getDepthInformation(fe[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<fe.length;k++){const J=fe[k].camera;if(J){let oe=m[J];oe||(oe=new Mf,m[J]=oe);const re=u.getCameraImage(J);oe.sourceTexture=re}}}}for(let fe=0;fe<b.length;fe++){const Te=w[fe],Se=b[fe];Te!==null&&Se!==void 0&&Se.update(Te,le,c||a)}de&&de(se,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}const ge=new Ff;ge.setAnimationLoop(ne),this.setAnimationLoop=function(se){de=se},this.dispose=function(){}}}const Di=new $n,cb=new lt;function ub(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,df(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,T,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===un&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===un&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),T=S.envMap,x=S.envMapRotation;T&&(g.envMap.value=T,Di.copy(x),Di.x*=-1,Di.y*=-1,Di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(Di)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hb(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){const x=T.program;n.uniformBlockBinding(S,x)}function c(S,T){let x=s[S.id];x===void 0&&(p(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",g));const b=T.program;n.updateUBOMapping(S,b);const w=e.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function h(S){const T=u();S.__bindingPointIndex=T;const x=i.createBuffer(),b=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const T=s[S.id],x=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,M=x.length;w<M;w++){const E=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,y=E.length;v<y;v++){const C=E[v];if(f(C,w,v,b)===!0){const L=C.__offset,P=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let N=0;N<P.length;N++){const O=P[N],z=_(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+F,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,F),F+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,T,x,b){const w=S.value,M=T+"_"+x;if(b[M]===void 0)return typeof w=="number"||typeof w=="boolean"?b[M]=w:b[M]=w.clone(),!0;{const E=b[M];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return b[M]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function p(S){const T=S.uniforms;let x=0;const b=16;for(let M=0,E=T.length;M<E;M++){const v=Array.isArray(T[M])?T[M]:[T[M]];for(let y=0,C=v.length;y<C;y++){const L=v[y],P=Array.isArray(L.value)?L.value:[L.value];for(let F=0,N=P.length;F<N;F++){const O=P[F],z=_(O),R=x%b,G=R%z.boundary,ie=R+G;x+=G,ie!==0&&b-ie<z.storage&&(x+=b-ie),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=z.storage}}}const w=x%b;return w>0&&(x+=b-w),S.__size=x,S.__cache={},this}function _(S){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function g(S){const T=S.target;T.removeEventListener("dispose",g);const x=a.indexOf(T.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Qs{constructor(e={}){const{canvas:t=Dm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const S=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=At;let w=0,M=0,E=null,v=-1,y=null;const C=new vt,L=new vt;let P=null;const F=new Ye(0);let N=0,O=t.width,z=t.height,R=1,G=null,ie=null;const U=new vt(0,0,O,z),te=new vt(0,0,O,z);let de=!1;const ne=new cu;let ge=!1,se=!1;const le=new lt,fe=new B,Te=new vt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function be(){return E===null?R:1}let k=n;function J(I,X){return t.getContext(I,X)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jc}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),k===null){const X="webgl2";if(k=J(X,I),k===null)throw J(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let oe,re,ae,_e,me,we,Ke,Ge,D,A,$,K,xe,Z,Oe,Re,Xe,q,V,pe,Ue,He,Ne,Qe;function H(){oe=new Sy(k),oe.init(),He=new sb(k,oe),re=new my(k,oe,e,He),ae=new nb(k,oe),re.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),_e=new Ey(k),me=new Vx,we=new ib(k,oe,ae,me,re,He,_e),Ke=new vy(x),Ge=new by(x),D=new Lg(k),Ne=new fy(k,D),A=new My(k,D,_e,Ne),$=new Ay(k,A,D,_e),V=new Ty(k,re,we),Re=new gy(me),K=new Gx(x,Ke,Ge,oe,re,Ne,Re),xe=new ub(x,me),Z=new $x,Oe=new Jx(oe),q=new dy(x,Ke,Ge,ae,$,f,l),Xe=new eb(x,$,re),Qe=new hb(k,_e,re,ae),pe=new py(k,oe,_e),Ue=new wy(k,oe,_e),_e.programs=K.programs,x.capabilities=re,x.extensions=oe,x.properties=me,x.renderLists=Z,x.shadowMap=Xe,x.state=ae,x.info=_e}H();const Ce=new lb(x,k);this.xr=Ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const I=oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(I){I!==void 0&&(R=I,this.setSize(O,z,!1))},this.getSize=function(I){return I.set(O,z)},this.setSize=function(I,X,ce=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,z=X,t.width=Math.floor(I*R),t.height=Math.floor(X*R),ce===!0&&(t.style.width=I+"px",t.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(O*R,z*R).floor()},this.setDrawingBufferSize=function(I,X,ce){O=I,z=X,R=ce,t.width=Math.floor(I*ce),t.height=Math.floor(X*ce),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(U)},this.setViewport=function(I,X,ce,ue){I.isVector4?U.set(I.x,I.y,I.z,I.w):U.set(I,X,ce,ue),ae.viewport(C.copy(U).multiplyScalar(R).round())},this.getScissor=function(I){return I.copy(te)},this.setScissor=function(I,X,ce,ue){I.isVector4?te.set(I.x,I.y,I.z,I.w):te.set(I,X,ce,ue),ae.scissor(L.copy(te).multiplyScalar(R).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(I){ae.setScissorTest(de=I)},this.setOpaqueSort=function(I){G=I},this.setTransparentSort=function(I){ie=I},this.getClearColor=function(I){return I.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,ce=!0){let ue=0;if(I){let Y=!1;if(E!==null){const Pe=E.texture.format;Y=Pe===tu||Pe===eu||Pe===Qc}if(Y){const Pe=E.texture.type,Be=Pe===Wn||Pe===qi||Pe===kr||Pe===Fr||Pe===Yc||Pe===Jc,qe=q.getClearColor(),We=q.getClearAlpha(),et=qe.r,tt=qe.g,Ze=qe.b;Be?(p[0]=et,p[1]=tt,p[2]=Ze,p[3]=We,k.clearBufferuiv(k.COLOR,0,p)):(_[0]=et,_[1]=tt,_[2]=Ze,_[3]=We,k.clearBufferiv(k.COLOR,0,_))}else ue|=k.COLOR_BUFFER_BIT}X&&(ue|=k.DEPTH_BUFFER_BIT),ce&&(ue|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),q.dispose(),Z.dispose(),Oe.dispose(),me.dispose(),Ke.dispose(),Ge.dispose(),$.dispose(),Ne.dispose(),Qe.dispose(),K.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",pt),Ce.removeEventListener("sessionend",wt),Gt.stop()};function De(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const I=_e.autoReset,X=Xe.enabled,ce=Xe.autoUpdate,ue=Xe.needsUpdate,Y=Xe.type;H(),_e.autoReset=I,Xe.enabled=X,Xe.autoUpdate=ce,Xe.needsUpdate=ue,Xe.type=Y}function Ae(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ye(I){const X=I.target;X.removeEventListener("dispose",ye),Ve(X)}function Ve(I){it(I),me.remove(I)}function it(I){const X=me.get(I).programs;X!==void 0&&(X.forEach(function(ce){K.releaseProgram(ce)}),I.isShaderMaterial&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,ce,ue,Y,Pe){X===null&&(X=Se);const Be=Y.isMesh&&Y.matrixWorld.determinant()<0,qe=Je(I,X,ce,ue,Y);ae.setMaterial(ue,Be);let We=ce.index,et=1;if(ue.wireframe===!0){if(We=A.getWireframeAttribute(ce),We===void 0)return;et=2}const tt=ce.drawRange,Ze=ce.attributes.position;let dt=tt.start*et,ot=(tt.start+tt.count)*et;Pe!==null&&(dt=Math.max(dt,Pe.start*et),ot=Math.min(ot,(Pe.start+Pe.count)*et)),We!==null?(dt=Math.max(dt,0),ot=Math.min(ot,We.count)):Ze!=null&&(dt=Math.max(dt,0),ot=Math.min(ot,Ze.count));const W=ot-dt;if(W<0||W===1/0)return;Ne.setup(Y,ue,qe,ce,We);let ee,Q=pe;if(We!==null&&(ee=D.get(We),Q=Ue,Q.setIndex(ee)),Y.isMesh)ue.wireframe===!0?(ae.setLineWidth(ue.wireframeLinewidth*be()),Q.setMode(k.LINES)):Q.setMode(k.TRIANGLES);else if(Y.isLine){let Me=ue.linewidth;Me===void 0&&(Me=1),ae.setLineWidth(Me*be()),Y.isLineSegments?Q.setMode(k.LINES):Y.isLineLoop?Q.setMode(k.LINE_LOOP):Q.setMode(k.LINE_STRIP)}else Y.isPoints?Q.setMode(k.POINTS):Y.isSprite&&Q.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Q.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Q.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Me=Y._multiDrawStarts,ke=Y._multiDrawCounts,je=Y._multiDrawCount,Lt=We?D.get(We).bytesPerElement:1,En=me.get(ue).currentProgram.getUniforms();for(let hn=0;hn<je;hn++)En.setValue(k,"_gl_DrawID",hn),Q.render(Me[hn]/Lt,ke[hn])}else if(Y.isInstancedMesh)Q.renderInstances(dt,W,Y.count);else if(ce.isInstancedBufferGeometry){const Me=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,ke=Math.min(ce.instanceCount,Me);Q.renderInstances(dt,W,ke)}else Q.render(dt,W)};function he(I,X,ce){I.transparent===!0&&I.side===cn&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,Xt(I,X,ce),I.side=ai,I.needsUpdate=!0,Xt(I,X,ce),I.side=cn):Xt(I,X,ce)}this.compile=function(I,X,ce=null){ce===null&&(ce=I),m=Oe.get(ce),m.init(X),T.push(m),ce.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),I!==ce&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const ue=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Pe=Y.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){const qe=Pe[Be];he(qe,ce,Y),ue.add(qe)}else he(Pe,ce,Y),ue.add(Pe)}),m=T.pop(),ue},this.compileAsync=function(I,X,ce=null){const ue=this.compile(I,X,ce);return new Promise(Y=>{function Pe(){if(ue.forEach(function(Be){me.get(Be).currentProgram.isReady()&&ue.delete(Be)}),ue.size===0){Y(I);return}setTimeout(Pe,10)}oe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ie=null;function j(I){Ie&&Ie(I)}function pt(){Gt.stop()}function wt(){Gt.start()}const Gt=new Ff;Gt.setAnimationLoop(j),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(I){Ie=I,Ce.setAnimationLoop(I),I===null?Gt.stop():Gt.start()},Ce.addEventListener("sessionstart",pt),Ce.addEventListener("sessionend",wt),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(X),X=Ce.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,X,E),m=Oe.get(I,T.length),m.init(X),T.push(m),le.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ne.setFromProjectionMatrix(le,zn,X.reversedDepth),se=this.localClippingEnabled,ge=Re.init(this.clippingPlanes,se),g=Z.get(I,S.length),g.init(),S.push(g),Ce.enabled===!0&&Ce.isPresenting===!0){const Pe=x.xr.getDepthSensingMesh();Pe!==null&&Le(Pe,X,-1/0,x.sortObjects)}Le(I,X,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(G,ie),ve=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,ve&&q.addToRenderList(g,I),this.info.render.frame++,ge===!0&&Re.beginShadows();const ce=m.state.shadowsArray;Xe.render(ce,I,X),ge===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const ue=g.opaque,Y=g.transmissive;if(m.setupLights(),X.isArrayCamera){const Pe=X.cameras;if(Y.length>0)for(let Be=0,qe=Pe.length;Be<qe;Be++){const We=Pe[Be];Ct(ue,Y,I,We)}ve&&q.render(I);for(let Be=0,qe=Pe.length;Be<qe;Be++){const We=Pe[Be];on(g,I,We,We.viewport)}}else Y.length>0&&Ct(ue,Y,I,X),ve&&q.render(I),on(g,I,X);E!==null&&M===0&&(we.updateMultisampleRenderTarget(E),we.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(x,I,X),Ne.resetDefaultState(),v=-1,y=null,T.pop(),T.length>0?(m=T[T.length-1],ge===!0&&Re.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Le(I,X,ce,ue){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ne.intersectsSprite(I)){ue&&Te.setFromMatrixPosition(I.matrixWorld).applyMatrix4(le);const Be=$.update(I),qe=I.material;qe.visible&&g.push(I,Be,qe,ce,Te.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ne.intersectsObject(I))){const Be=$.update(I),qe=I.material;if(ue&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Te.copy(I.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Te.copy(Be.boundingSphere.center)),Te.applyMatrix4(I.matrixWorld).applyMatrix4(le)),Array.isArray(qe)){const We=Be.groups;for(let et=0,tt=We.length;et<tt;et++){const Ze=We[et],dt=qe[Ze.materialIndex];dt&&dt.visible&&g.push(I,Be,dt,ce,Te.z,Ze)}}else qe.visible&&g.push(I,Be,qe,ce,Te.z,null)}}const Pe=I.children;for(let Be=0,qe=Pe.length;Be<qe;Be++)Le(Pe[Be],X,ce,ue)}function on(I,X,ce,ue){const Y=I.opaque,Pe=I.transmissive,Be=I.transparent;m.setupLightsView(ce),ge===!0&&Re.setGlobalState(x.clippingPlanes,ce),ue&&ae.viewport(C.copy(ue)),Y.length>0&&$t(Y,X,ce),Pe.length>0&&$t(Pe,X,ce),Be.length>0&&$t(Be,X,ce),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Ct(I,X,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ue.id]===void 0&&(m.state.transmissionRenderTarget[ue.id]=new ji(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Jr:Wn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const Pe=m.state.transmissionRenderTarget[ue.id],Be=ue.viewport||C;Pe.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);const qe=x.getRenderTarget(),We=x.getActiveCubeFace(),et=x.getActiveMipmapLevel();x.setRenderTarget(Pe),x.getClearColor(F),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),ve&&q.render(ce);const tt=x.toneMapping;x.toneMapping=Ei;const Ze=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),m.setupLightsView(ue),ge===!0&&Re.setGlobalState(x.clippingPlanes,ue),$t(I,ce,ue),we.updateMultisampleRenderTarget(Pe),we.updateRenderTargetMipmap(Pe),oe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let ot=0,W=X.length;ot<W;ot++){const ee=X[ot],Q=ee.object,Me=ee.geometry,ke=ee.material,je=ee.group;if(ke.side===cn&&Q.layers.test(ue.layers)){const Lt=ke.side;ke.side=un,ke.needsUpdate=!0,ea(Q,ce,ue,Me,ke,je),ke.side=Lt,ke.needsUpdate=!0,dt=!0}}dt===!0&&(we.updateMultisampleRenderTarget(Pe),we.updateRenderTargetMipmap(Pe))}x.setRenderTarget(qe,We,et),x.setClearColor(F,N),Ze!==void 0&&(ue.viewport=Ze),x.toneMapping=tt}function $t(I,X,ce){const ue=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Pe=I.length;Y<Pe;Y++){const Be=I[Y],qe=Be.object,We=Be.geometry,et=Be.group;let tt=Be.material;tt.allowOverride===!0&&ue!==null&&(tt=ue),qe.layers.test(ce.layers)&&ea(qe,X,ce,We,tt,et)}}function ea(I,X,ce,ue,Y,Pe){I.onBeforeRender(x,X,ce,ue,Y,Pe),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(x,X,ce,ue,I,Pe),Y.transparent===!0&&Y.side===cn&&Y.forceSinglePass===!1?(Y.side=un,Y.needsUpdate=!0,x.renderBufferDirect(ce,X,ue,Y,I,Pe),Y.side=ai,Y.needsUpdate=!0,x.renderBufferDirect(ce,X,ue,Y,I,Pe),Y.side=cn):x.renderBufferDirect(ce,X,ue,Y,I,Pe),I.onAfterRender(x,X,ce,ue,Y,Pe)}function Xt(I,X,ce){X.isScene!==!0&&(X=Se);const ue=me.get(I),Y=m.state.lights,Pe=m.state.shadowsArray,Be=Y.state.version,qe=K.getParameters(I,Y.state,Pe,X,ce),We=K.getProgramCacheKey(qe);let et=ue.programs;ue.environment=I.isMeshStandardMaterial?X.environment:null,ue.fog=X.fog,ue.envMap=(I.isMeshStandardMaterial?Ge:Ke).get(I.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",ye),et=new Map,ue.programs=et);let tt=et.get(We);if(tt!==void 0){if(ue.currentProgram===tt&&ue.lightsStateVersion===Be)return tr(I,qe),tt}else qe.uniforms=K.getUniforms(I),I.onBeforeCompile(qe,x),tt=K.acquireProgram(qe,We),et.set(We,tt),ue.uniforms=qe.uniforms;const Ze=ue.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ze.clippingPlanes=Re.uniform),tr(I,qe),ue.needsLights=ta(I),ue.lightsStateVersion=Be,ue.needsLights&&(Ze.ambientLightColor.value=Y.state.ambient,Ze.lightProbe.value=Y.state.probe,Ze.directionalLights.value=Y.state.directional,Ze.directionalLightShadows.value=Y.state.directionalShadow,Ze.spotLights.value=Y.state.spot,Ze.spotLightShadows.value=Y.state.spotShadow,Ze.rectAreaLights.value=Y.state.rectArea,Ze.ltc_1.value=Y.state.rectAreaLTC1,Ze.ltc_2.value=Y.state.rectAreaLTC2,Ze.pointLights.value=Y.state.point,Ze.pointLightShadows.value=Y.state.pointShadow,Ze.hemisphereLights.value=Y.state.hemi,Ze.directionalShadowMap.value=Y.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ze.spotShadowMap.value=Y.state.spotShadowMap,Ze.spotLightMatrix.value=Y.state.spotLightMatrix,Ze.spotLightMap.value=Y.state.spotLightMap,Ze.pointShadowMap.value=Y.state.pointShadowMap,Ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),ue.currentProgram=tt,ue.uniformsList=null,tt}function er(I){if(I.uniformsList===null){const X=I.currentProgram.getUniforms();I.uniformsList=Za.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function tr(I,X){const ce=me.get(I);ce.outputColorSpace=X.outputColorSpace,ce.batching=X.batching,ce.batchingColor=X.batchingColor,ce.instancing=X.instancing,ce.instancingColor=X.instancingColor,ce.instancingMorph=X.instancingMorph,ce.skinning=X.skinning,ce.morphTargets=X.morphTargets,ce.morphNormals=X.morphNormals,ce.morphColors=X.morphColors,ce.morphTargetsCount=X.morphTargetsCount,ce.numClippingPlanes=X.numClippingPlanes,ce.numIntersection=X.numClipIntersection,ce.vertexAlphas=X.vertexAlphas,ce.vertexTangents=X.vertexTangents,ce.toneMapping=X.toneMapping}function Je(I,X,ce,ue,Y){X.isScene!==!0&&(X=Se),we.resetTextureUnits();const Pe=X.fog,Be=ue.isMeshStandardMaterial?X.environment:null,qe=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:an,We=(ue.isMeshStandardMaterial?Ge:Ke).get(ue.envMap||Be),et=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,tt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ze=!!ce.morphAttributes.position,dt=!!ce.morphAttributes.normal,ot=!!ce.morphAttributes.color;let W=Ei;ue.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(W=x.toneMapping);const ee=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Q=ee!==void 0?ee.length:0,Me=me.get(ue),ke=m.state.lights;if(ge===!0&&(se===!0||I!==y)){const nn=I===y&&ue.id===v;Re.setState(ue,I,nn)}let je=!1;ue.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==ke.state.version||Me.outputColorSpace!==qe||Y.isBatchedMesh&&Me.batching===!1||!Y.isBatchedMesh&&Me.batching===!0||Y.isBatchedMesh&&Me.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Me.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Me.instancing===!1||!Y.isInstancedMesh&&Me.instancing===!0||Y.isSkinnedMesh&&Me.skinning===!1||!Y.isSkinnedMesh&&Me.skinning===!0||Y.isInstancedMesh&&Me.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Me.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Me.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Me.instancingMorph===!1&&Y.morphTexture!==null||Me.envMap!==We||ue.fog===!0&&Me.fog!==Pe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Re.numPlanes||Me.numIntersection!==Re.numIntersection)||Me.vertexAlphas!==et||Me.vertexTangents!==tt||Me.morphTargets!==Ze||Me.morphNormals!==dt||Me.morphColors!==ot||Me.toneMapping!==W||Me.morphTargetsCount!==Q)&&(je=!0):(je=!0,Me.__version=ue.version);let Lt=Me.currentProgram;je===!0&&(Lt=Xt(ue,X,Y));let En=!1,hn=!1,nr=!1;const Rt=Lt.getUniforms(),gn=Me.uniforms;if(ae.useProgram(Lt.program)&&(En=!0,hn=!0,nr=!0),ue.id!==v&&(v=ue.id,hn=!0),En||y!==I){ae.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Rt.setValue(k,"projectionMatrix",I.projectionMatrix),Rt.setValue(k,"viewMatrix",I.matrixWorldInverse);const ln=Rt.map.cameraPosition;ln!==void 0&&ln.setValue(k,fe.setFromMatrixPosition(I.matrixWorld)),re.logarithmicDepthBuffer&&Rt.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Rt.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,hn=!0,nr=!0)}if(Y.isSkinnedMesh){Rt.setOptional(k,Y,"bindMatrix"),Rt.setOptional(k,Y,"bindMatrixInverse");const nn=Y.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Rt.setValue(k,"boneTexture",nn.boneTexture,we))}Y.isBatchedMesh&&(Rt.setOptional(k,Y,"batchingTexture"),Rt.setValue(k,"batchingTexture",Y._matricesTexture,we),Rt.setOptional(k,Y,"batchingIdTexture"),Rt.setValue(k,"batchingIdTexture",Y._indirectTexture,we),Rt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Rt.setValue(k,"batchingColorTexture",Y._colorsTexture,we));const vn=ce.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&V.update(Y,ce,Lt),(hn||Me.receiveShadow!==Y.receiveShadow)&&(Me.receiveShadow=Y.receiveShadow,Rt.setValue(k,"receiveShadow",Y.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(gn.envMap.value=We,gn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&X.environment!==null&&(gn.envMapIntensity.value=X.environmentIntensity),hn&&(Rt.setValue(k,"toneMappingExposure",x.toneMappingExposure),Me.needsLights&&Ro(gn,nr),Pe&&ue.fog===!0&&xe.refreshFogUniforms(gn,Pe),xe.refreshMaterialUniforms(gn,ue,R,z,m.state.transmissionRenderTarget[I.id]),Za.upload(k,er(Me),gn,we)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Za.upload(k,er(Me),gn,we),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Rt.setValue(k,"center",Y.center),Rt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),Rt.setValue(k,"normalMatrix",Y.normalMatrix),Rt.setValue(k,"modelMatrix",Y.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const nn=ue.uniformsGroups;for(let ln=0,Io=nn.length;ln<Io;ln++){const Ci=nn[ln];Qe.update(Ci,Lt),Qe.bind(Ci,Lt)}}return Lt}function Ro(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function ta(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,X,ce){const ue=me.get(I);ue.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),me.get(I.texture).__webglTexture=X,me.get(I.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ce,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){const ce=me.get(I);ce.__webglFramebuffer=X,ce.__useDefaultFramebuffer=X===void 0};const Po=k.createFramebuffer();this.setRenderTarget=function(I,X=0,ce=0){E=I,w=X,M=ce;let ue=!0,Y=null,Pe=!1,Be=!1;if(I){const We=me.get(I);if(We.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(k.FRAMEBUFFER,null),ue=!1;else if(We.__webglFramebuffer===void 0)we.setupRenderTarget(I);else if(We.__hasExternalTextures)we.rebindTextures(I,me.get(I.texture).__webglTexture,me.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ze=I.depthTexture;if(We.__boundDepthTexture!==Ze){if(Ze!==null&&me.has(Ze)&&(I.width!==Ze.image.width||I.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(I)}}const et=I.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Be=!0);const tt=me.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?Y=tt[X][ce]:Y=tt[X],Pe=!0):I.samples>0&&we.useMultisampledRTT(I)===!1?Y=me.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?Y=tt[ce]:Y=tt,C.copy(I.viewport),L.copy(I.scissor),P=I.scissorTest}else C.copy(U).multiplyScalar(R).floor(),L.copy(te).multiplyScalar(R).floor(),P=de;if(ce!==0&&(Y=Po),ae.bindFramebuffer(k.FRAMEBUFFER,Y)&&ue&&ae.drawBuffers(I,Y),ae.viewport(C),ae.scissor(L),ae.setScissorTest(P),Pe){const We=me.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,We.__webglTexture,ce)}else if(Be){const We=X;for(let et=0;et<I.textures.length;et++){const tt=me.get(I.textures[et]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+et,tt.__webglTexture,ce,We)}}else if(I!==null&&ce!==0){const We=me.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,We.__webglTexture,ce)}v=-1},this.readRenderTargetPixels=function(I,X,ce,ue,Y,Pe,Be,qe=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(We=We[Be]),We){ae.bindFramebuffer(k.FRAMEBUFFER,We);try{const et=I.textures[qe],tt=et.format,Ze=et.type;if(!re.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-ue&&ce>=0&&ce<=I.height-Y&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qe),k.readPixels(X,ce,ue,Y,He.convert(tt),He.convert(Ze),Pe))}finally{const et=E!==null?me.get(E).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,X,ce,ue,Y,Pe,Be,qe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(We=We[Be]),We)if(X>=0&&X<=I.width-ue&&ce>=0&&ce<=I.height-Y){ae.bindFramebuffer(k.FRAMEBUFFER,We);const et=I.textures[qe],tt=et.format,Ze=et.type;if(!re.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,dt),k.bufferData(k.PIXEL_PACK_BUFFER,Pe.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qe),k.readPixels(X,ce,ue,Y,He.convert(tt),He.convert(Ze),0);const ot=E!==null?me.get(E).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,ot);const W=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Um(k,W,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,dt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Pe),k.deleteBuffer(dt),k.deleteSync(W),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,ce=0){const ue=Math.pow(2,-ce),Y=Math.floor(I.image.width*ue),Pe=Math.floor(I.image.height*ue),Be=X!==null?X.x:0,qe=X!==null?X.y:0;we.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,ce,0,0,Be,qe,Y,Pe),ae.unbindTexture()};const na=k.createFramebuffer(),Lo=k.createFramebuffer();this.copyTextureToTexture=function(I,X,ce=null,ue=null,Y=0,Pe=null){Pe===null&&(Y!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=Y,Y=0):Pe=0);let Be,qe,We,et,tt,Ze,dt,ot,W;const ee=I.isCompressedTexture?I.mipmaps[Pe]:I.image;if(ce!==null)Be=ce.max.x-ce.min.x,qe=ce.max.y-ce.min.y,We=ce.isBox3?ce.max.z-ce.min.z:1,et=ce.min.x,tt=ce.min.y,Ze=ce.isBox3?ce.min.z:0;else{const vn=Math.pow(2,-Y);Be=Math.floor(ee.width*vn),qe=Math.floor(ee.height*vn),I.isDataArrayTexture?We=ee.depth:I.isData3DTexture?We=Math.floor(ee.depth*vn):We=1,et=0,tt=0,Ze=0}ue!==null?(dt=ue.x,ot=ue.y,W=ue.z):(dt=0,ot=0,W=0);const Q=He.convert(X.format),Me=He.convert(X.type);let ke;X.isData3DTexture?(we.setTexture3D(X,0),ke=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(we.setTexture2DArray(X,0),ke=k.TEXTURE_2D_ARRAY):(we.setTexture2D(X,0),ke=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);const je=k.getParameter(k.UNPACK_ROW_LENGTH),Lt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),En=k.getParameter(k.UNPACK_SKIP_PIXELS),hn=k.getParameter(k.UNPACK_SKIP_ROWS),nr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ee.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ee.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,et),k.pixelStorei(k.UNPACK_SKIP_ROWS,tt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);const Rt=I.isDataArrayTexture||I.isData3DTexture,gn=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){const vn=me.get(I),nn=me.get(X),ln=me.get(vn.__renderTarget),Io=me.get(nn.__renderTarget);ae.bindFramebuffer(k.READ_FRAMEBUFFER,ln.__webglFramebuffer),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Io.__webglFramebuffer);for(let Ci=0;Ci<We;Ci++)Rt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,me.get(I).__webglTexture,Y,Ze+Ci),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,me.get(X).__webglTexture,Pe,W+Ci)),k.blitFramebuffer(et,tt,Be,qe,dt,ot,Be,qe,k.DEPTH_BUFFER_BIT,k.NEAREST);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||me.has(I)){const vn=me.get(I),nn=me.get(X);ae.bindFramebuffer(k.READ_FRAMEBUFFER,na),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Lo);for(let ln=0;ln<We;ln++)Rt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vn.__webglTexture,Y,Ze+ln):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vn.__webglTexture,Y),gn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nn.__webglTexture,Pe,W+ln):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,nn.__webglTexture,Pe),Y!==0?k.blitFramebuffer(et,tt,Be,qe,dt,ot,Be,qe,k.COLOR_BUFFER_BIT,k.NEAREST):gn?k.copyTexSubImage3D(ke,Pe,dt,ot,W+ln,et,tt,Be,qe):k.copyTexSubImage2D(ke,Pe,dt,ot,et,tt,Be,qe);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gn?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(ke,Pe,dt,ot,W,Be,qe,We,Q,Me,ee.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,Pe,dt,ot,W,Be,qe,We,Q,ee.data):k.texSubImage3D(ke,Pe,dt,ot,W,Be,qe,We,Q,Me,ee):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Pe,dt,ot,Be,qe,Q,Me,ee.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Pe,dt,ot,ee.width,ee.height,Q,ee.data):k.texSubImage2D(k.TEXTURE_2D,Pe,dt,ot,Be,qe,Q,Me,ee);k.pixelStorei(k.UNPACK_ROW_LENGTH,je),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,En),k.pixelStorei(k.UNPACK_SKIP_ROWS,hn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,nr),Pe===0&&X.generateMipmaps&&k.generateMipmap(ke),ae.unbindTexture()},this.initRenderTarget=function(I){me.get(I).__webglFramebuffer===void 0&&we.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?we.setTextureCube(I,0):I.isData3DTexture?we.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?we.setTexture2DArray(I,0):we.setTexture2D(I,0),ae.unbindTexture()},this.resetState=function(){w=0,M=0,E=null,ae.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}function db(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ot;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=$h(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const p=$h(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function $h(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Kt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Xh(i,e){if(e===om)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Pc||e===nf){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Pc)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class wo extends Ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vb(t)}),this.register(function(t){return new _b(t)}),this.register(function(t){return new Ab(t)}),this.register(function(t){return new Cb(t)}),this.register(function(t){return new Rb(t)}),this.register(function(t){return new xb(t)}),this.register(function(t){return new bb(t)}),this.register(function(t){return new Sb(t)}),this.register(function(t){return new Mb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new wb(t)}),this.register(function(t){return new yb(t)}),this.register(function(t){return new Tb(t)}),this.register(function(t){return new Eb(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new Pb(t)}),this.register(function(t){return new Lb(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Cr.extractUrlBase(e);a=Cr.resolveURL(c,this.path)}else a=Cr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Of(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vf){try{a[ft.KHR_BINARY_GLTF]=new Ib(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new $b(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new mb;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new Nb(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new Db;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new Ub;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function fb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pb{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],an);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new oi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hg(h),c.distance=u;break;case"spot":c=new cg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),kn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class mb{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(e,t,n){const s=[];e.color=new Ye(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}}class gb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class vb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(o,o)}return Promise.all(r)}}class _b{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class yb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class xb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],an)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,At)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class bb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Sb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(o[0],o[1],o[2],an),Promise.all(r)}}class Mb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class wb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(o[0],o[1],o[2],an),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,At)),Promise.all(r)}}class Eb{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Tb{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Ab{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Cb{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Rb{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Pb{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class Lb{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==yn.TRIANGLES&&c.mode!==yn.TRIANGLE_STRIP&&c.mode!==yn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const _=new lt,g=new B,m=new In,S=new B(1,1,1),T=new lu(p.geometry,p.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&S.fromBufferAttribute(l.SCALE,x),T.setMatrixAt(x,_.compose(g,m,S));for(const x in l)if(x==="_COLOR_0"){const b=l[x];T.instanceColor=new Ic(b.array,b.itemSize,b.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);Mt.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Vf="glTF",pr=12,qh={JSON:1313821514,BIN:5130562};class Ib{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-pr,r=new DataView(e,pr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===qh.JSON){const c=new Uint8Array(e,pr+a,o);this.content=n.decode(c)}else if(l===qh.BIN){const c=pr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Nb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=zc[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=zc[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Cs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(f)},o,c,an,d)})})}}class Db{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Ub{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}}class Wf extends Qr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,g=-2*f+3*d,m=f-d,S=1-g,T=m-d+u;for(let x=0;x!==o;x++){const b=a[_+x+o],w=a[_+x+l]*h,M=a[p+x+o],E=a[p+x]*h;r[x]=S*b+T*w+g*M+m*E}return r}}const Ob=new In;class kb extends Wf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Ob.fromArray(r).normalize().toArray(r),r}}const yn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jh={9728:en,9729:mn,9984:jd,9985:qa,9986:_r,9987:ii},Kh={33071:Si,33648:ro,10497:Xi},_l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fb={CUBICSPLINE:void 0,LINEAR:Gr,STEP:Hr},yl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function Ui(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function kn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Hb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gb(i){let e;const t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xl(t.attributes):e=i.indices+":"+xl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xl(i.targets[n]);return e}function xl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Wb=new lt;class $b{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new kf(this.options.manager):this.textureLoader=new fg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Of(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ui(r,o,s),kn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Cr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=_l[s.type],o=Cs[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Kt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=_l[s.type],c=Cs[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,g;if(f&&f!==u){const m=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let T=t.cache.get(S);T||(_=new c(o,m*f,s.count*f/h),T=new mf(_,f/h),t.cache.add(S,T)),g=new $r(T,l,d%f/h,p)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),g=new Kt(_,l,p);if(s.sparse!==void 0){const m=_l.SCALAR,S=Cs[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,b=new S(a[1],T,s.sparse.count*m),w=new c(a[2],x,s.sparse.count*l);o!==null&&(g=new Kt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,E=b.length;M<E;M++){const v=b[M];if(g.setX(v,w[M*l]),l>=2&&g.setY(v,w[M*l+1]),l>=3&&g.setZ(v,w[M*l+2]),l>=4&&g.setW(v,w[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=jh[d.magFilter]||mn,h.minFilter=jh[d.minFilter]||ii,h.wrapS=Kh[d.wrapS]||Xi,h.wrapT=Kh[d.wrapT]||Xi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==en&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(_){const g=new Bt(_);g.needsUpdate=!0,d(g)}),t.load(Cr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),kn(u,a),u.userData.mimeType=a.mimeType||Vb(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new bf,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new xf,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return at}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){const u=s[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],an),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,At)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=cn);const h=r.alphaMode||yl.OPAQUE;if(h===yl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mn){const u=r.emissiveFactor;o.emissive=new Ye().setRGB(u[0],u[1],u[2],an)}return r.emissiveTexture!==void 0&&a!==Mn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),kn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ui(s,u,r),u})}createUniqueName(e){const t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Yh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Gb(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Yh(new Ot,c,t),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Bb(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],g=a[f];let m;const S=c[f];if(g.mode===yn.TRIANGLES||g.mode===yn.TRIANGLE_STRIP||g.mode===yn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new l0(_,S):new nt(_,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===yn.TRIANGLE_STRIP?m.geometry=Xh(m.geometry,nf):g.mode===yn.TRIANGLE_FAN&&(m.geometry=Xh(m.geometry,Pc));else if(g.mode===yn.LINES)m=new p0(_,S);else if(g.mode===yn.LINE_STRIP)m=new uu(_,S);else if(g.mode===yn.LINE_LOOP)m=new m0(_,S);else if(g.mode===yn.POINTS)m=new g0(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Hb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),kn(m,r),g.extensions&&Ui(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ui(s,u[0],r),u[0];const d=new yt;r.extensions&&Ui(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(af.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new So(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new lt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ou(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],p=s.samplers[f.sampler],_=f.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let T=0,x=d.length;T<x;T++){const b=d[T],w=f[T],M=p[T],E=_[T],v=g[T];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const y=n._createAnimationTracks(b,w,M,E,v);if(y)for(let C=0;C<y.length;C++)m.push(y[C])}const S=new kc(r,void 0,m);return kn(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Wb)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new _f:c.length>1?h=new yt:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),kn(h,r),r.extensions&&Ui(n,h,r),r.matrix!==void 0){const u=new lt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new yt;n.name&&(r.name=s.createUniqueName(n.name)),kn(r,n),n.extensions&&Ui(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Nn||d instanceof Bt)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];mi[r.path]===mi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(mi[r.path]){case mi.weights:c=zs;break;case mi.rotation:c=Hs;break;case mi.translation:case mi.scale:c=Gs;break;default:n.itemSize===1?c=zs:c=Gs;break}const h=s.interpolation!==void 0?Fb[s.interpolation]:Gr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+mi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Hc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Hs?kb:Wf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Xb(i,e,t){const n=e.attributes,s=new tn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),o.normalized){const h=Hc(Cs[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new B,l=new B;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=Hc(Cs[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Xn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Yh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=zc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),kn(i,e),Xb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?zb(i,e.targets,t):i})}function qb(i){const e=new Map,t=new Map,n=i.clone();return $f(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $f(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)$f(i.children[n],e.children[n],t)}const Jh={charcoal:"/models/characters/dark-hoodie-avatar-playable.glb",trail:"/models/characters/red-trail-adventurer-motion.glb"},jb=1.7,vs={charcoal:2.05,trail:1.8},Oa={curly:{file:"adventurer-short-curly-hair",kind:"hair",fit:1.14,lift:.21,forward:0},swept:{file:"adventurer-side-swept-hair",position:[0,1.65,-.015],scale:[.148,.106,.139]},red:{file:"adventurer-red-cap",position:[0,1.7,-.041],scale:[.395,.423,.402],yaw:Math.PI}},Zh={top:["Spine","Spine01","Spine02","LeftShoulder","RightShoulder","LeftArm","RightArm"],bottom:["Hips","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg"]},ka="#ffffff",Fa=new Map;function Kb(i){const e=Jh[i]||Jh.charcoal;return Fa.has(e)||Fa.set(e,new wo().loadAsync(e).catch(t=>{throw Fa.delete(e),t})),Fa.get(e)}const Ba=new Map;function Qh(i){return Ba.has(i)||Ba.set(i,new wo().loadAsync(`/models/characters/${i}.glb`).then(e=>e.scene).catch(e=>{throw Ba.delete(i),e})),Ba.get(i)}function Yb(i){const e=new tn,t=new B;return i.traverse(n=>{if(!n.isSkinnedMesh)return;const{position:s,skinIndex:r,skinWeight:a}=n.geometry.attributes;if(!s||!r||!a)return;const o=n.skeleton.bones.map(l=>l.name);for(let l=0;l<s.count;l++){let c=0;for(let h=0;h<4;h++)o[r.getComponent(l,h)]==="Head"&&(c+=a.getComponent(l,h));c>.5&&e.expandByPoint(t.fromBufferAttribute(s,l))}}),e.isEmpty()?null:e}function Jb(i,e,t){const n=new tn().setFromObject(i),s=n.getSize(new B),r=n.getCenter(new B),a=t.getSize(new B),o=t.getCenter(new B),l=e.kind==="cap"?a.x*e.fit/s.x:a.y*e.fit/s.y;i.scale.setScalar(l),i.position.set(o.x-r.x*l,e.kind==="cap"?t.max.y+e.top-n.max.y*l:o.y+a.y*e.lift-r.y*l,(e.kind==="cap"?o.z+a.z*e.back:o.z+a.z*e.forward)-r.z*l)}function Zb(i,e){const t=new Ye(e.outfitTop||ka),n=new Ye(e.outfitBottom||ka),s=!!e.outfitTop&&e.outfitTop!==ka,r=!!e.outfitBottom&&e.outfitBottom!==ka;if(!s&&!r)return()=>{};for(const u of[t,n])u.multiplyScalar(1/Math.max(u.r,u.g,u.b,.001));const a=[],o=new Set(Zh.top),l=new Set(Zh.bottom),c=new Set(["LeftHand","RightHand","Head","head_end","headfront","neck"]),h=af.smoothstep;return i.traverse(u=>{if(!u.isSkinnedMesh)return;const d=u.geometry,{position:f,skinIndex:p,skinWeight:_}=d.attributes;if(!f||!p||!_)return;const g=u.skeleton.bones.map(x=>x.name),m=new Float32Array(f.count*3);for(let x=0;x<f.count;x++){const b=f.getZ(x)>-.02;let w=0,M=0,E=0;for(let te=0;te<4;te++){const de=_.getComponent(x,te),ne=g[p.getComponent(x,te)];de<=0||(o.has(ne)?w+=de:l.has(ne)?M+=de:c.has(ne)&&(b||ne==="LeftHand"||ne==="RightHand")&&(E+=de))}const v=Math.abs(f.getX(x)),y=f.getY(x),C=f.getZ(x),L=w+M,P=Math.max(0,1-E),F=h(y,.918,.942),O=(1-h(v,.18,.225))*(1-h(y,1.31,1.38)),z=b?(1-h(v,.056,.08))*h(C,-.012,.016)*h(y,1.369,1.391):0,R=(1-h(v,.065,.096))*h(C,-.123,-.082)*h(y,1.41,1.443),G=h(v+Math.max(0,1.091-y)*.65,.326,.348);let ie=(L>0?w/L:0)*P;ie=(ie*(1-O)+F*O)*(1-Math.max(z,R))*(1-G);const U=h(M,.25,.85)*(1-F)*(1-ie);m[x*3]=1+(t.r-1)*ie+(n.r-1)*U,m[x*3+1]=1+(t.g-1)*ie+(n.g-1)*U,m[x*3+2]=1+(t.b-1)*ie+(n.b-1)*U}const S=d.clone();S.setAttribute("color",new Kt(m,3));const T=u.material.clone();T.vertexColors=!0,u.geometry=S,u.material=T,a.push(S,T)}),()=>{for(const u of a)u.dispose?.()}}function Qb(i,{onReady:e=()=>{},onError:t=()=>{}}={}){const n=new qs,s=new Ft(30,1,.1,60),r=new Qs({antialias:!0,alpha:!0});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.outputColorSpace=At,i.append(r.domElement),n.add(new Js(16777215,7310687,2.6));const a=new oi(16777215,2.7);a.position.set(2.4,5,3.4),n.add(a);const o=new oi(16770736,1.5);o.position.set(-3,2.4,-2.6),n.add(o);const l=new nt(new yo(.6,48),new Mn({color:2038550,transparent:!0,opacity:.16,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.004,n.add(l);let c=null,h=null,u=!0,d=0,f=[];const p=new mg;function _(){const x=Math.max(120,i.clientWidth||320),b=Math.max(120,i.clientHeight||400);r.setSize(x,b,!1),s.aspect=x/b,s.updateProjectionMatrix()}function g(x){const b=x*.52;s.position.set(x*.11,x*.56,x*2.02),s.lookAt(0,b,0),l.scale.setScalar(Math.max(.75,x*.42))}function m(){h?.stopAllAction(),h=null;for(const x of f)x();f=[],c&&n.remove(c),c=null,_(),g(vs.charcoal)}async function S(x){const b=++d;m();try{const[w,M,E]=await Promise.all([Kb(x.avatar),x.avatar==="charcoal"&&x.avatarHair!=="none"?Qh(Oa[x.avatarHair].file).catch(()=>null):null,x.avatar==="charcoal"&&x.avatarCap==="red"?Qh(Oa.red.file).catch(()=>null):null]);if(!u||b!==d)return;const v=vs[x.avatar]||vs.charcoal,y=new yt;y.scale.setScalar(v/jb);const C=qb(w.scene);if(C.traverse(P=>{!P.isMesh&&!P.isSkinnedMesh||(P.frustumCulled=!1)}),y.add(C),x.avatar==="charcoal"){const P=C.getObjectByName("Head");if(P){const F=new yt;y.add(F),P.attach(F);const N=Yb(C),O=[];x.avatarHair!=="none"&&M&&O.push([M,Oa[x.avatarHair]]),x.avatarCap==="red"&&E&&O.push([E,Oa.red]);for(const[z,R]of O){const G=z.clone(!0);G.rotation.y=R.yaw||0,R.position?(G.position.set(...R.position),G.scale.set(...R.scale)):N&&Jb(G,R,N),F.add(G)}}}f.push(Zb(C,x)),h=new Cg(C);const L=w.animations.find(P=>/idle/i.test(P.name))||w.animations[0];L&&h.clipAction(L).play(),c=new yt,c.add(y),n.add(c),_(),g(v),e(x)}catch(w){b===d&&t(w)}}const T=new ResizeObserver(()=>{_(),c&&g(vs[c.userData.height]||vs.charcoal)});return T.observe(i),_(),g(vs.charcoal),r.setAnimationLoop(()=>{const x=Math.min(p.getDelta(),.05);h?.update(x),r.render(n,s)}),{show:S,dispose(){u=!1,T.disconnect(),r.setAnimationLoop(null),m(),l.geometry.dispose(),l.material.dispose(),r.dispose(),r.domElement.remove()}}}const ed=[{id:"player",label:"Player",route:"games"},{id:"game",label:"Game",route:"games"},{id:"hostjoin",label:"Host or Join",route:"games"},{id:"play",label:"Play",route:null}],e1={trainer:"player",mode:"hostjoin"};function li(i){const e=e1[i]||i,t=Math.max(0,ed.findIndex(n=>n.id===e));return`<ol class="steps" aria-label="Lobby steps">
    ${ed.map((n,s)=>{const r=s<t?"done":s===t?"now":"todo",a=`<span class="step-num" aria-hidden="true">${r==="done"?"✓":s+1}</span><span class="step-label">${n.label}</span>`;return`<li class="step is-${r}">${r==="done"&&n.route?`<button class="step-btn" type="button" data-route="${n.route}">${a}</button>`:`<span class="step-btn"${r==="now"?' aria-current="step"':""}>${a}</span>`}</li>`}).join("")}
  </ol>`}function t1(i){const e=i.trainers();let t=null,n={...zl},s="",r=null;return{html:`
      ${li("trainer")}
      <header class="screen-head">
        <span class="kicker">${ze.trainer} Character creation</span>
        <h1>Create your trainer</h1>
        <p class="lead">Name your trainer and change the look. The preview uses the game's own rigged model.</p>
      </header>

      <div class="create-grid">
        <section class="preview-wrap">
          <div class="preview-stage">
            <div id="preview-canvas" style="position:absolute;inset:0"></div>
            <div class="preview-loader"><span class="ball spin small" aria-hidden="true"></span><span>Loading model</span></div>
            <div class="preview-badge">
              <span class="name-tag" id="badge-name">New trainer</span>
              <span class="lvl-tag">LV 1</span>
            </div>
          </div>
          <div class="preview-foot">
            <span id="model-note">Charcoal Adventurer · hoodie and cargo trousers</span>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h2>Look and name</h2>
              <p class="sub">Your trainer, save and Pokémon are stored in the JesseWorld database.</p>
            </div>
            <span class="status-line" id="edit-state">New character</span>
          </div>

          <label class="field">
            <span>Trainer name</span>
            <input id="t-name" type="text" maxlength="24" placeholder="Type a name" autocomplete="nickname" />
          </label>

          <div class="field">
            <span class="label">Player model</span>
            <div class="chip-set" id="model-chips"></div>
          </div>

          <div class="field" id="hair-field">
            <span class="label">Hairstyle</span>
            <div class="chip-set" id="hair-chips"></div>
          </div>

          <div class="field" id="cap-field">
            <span class="label">Cap</span>
            <div class="chip-set" id="cap-chips"></div>
          </div>

          <div class="field">
            <span class="label">Outfit colours</span>
            <div class="color-row">
              <label><input type="color" id="c-top" value="#ffffff" /> Upper clothing</label>
              <label><input type="color" id="c-bottom" value="#ffffff" /> Lower clothing</label>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn primary" type="button" id="save">${ze.check} Save trainer</button>
            <button class="btn ghost" type="button" id="reset">Reset look</button>
          </div>
        </section>
      </div>

      <section class="panel" style="margin-top:16px">
        <div class="panel-head">
          <div>
            <h2>Your trainers</h2>
            <p class="sub">The selected trainer is used by solo and online play.</p>
          </div>
          <span class="status-line" id="saved-count">${e.length} saved</span>
        </div>
        <div class="trainer-list" id="trainer-list"></div>
      </section>
    `,mount(a){const o=x=>a.querySelector(x),l=o(".preview-loader"),c=o("#badge-name"),h=o("#model-note"),u=o("#t-name");r=Qb(o("#preview-canvas"),{onReady(){l.classList.add("hidden")},onError(){l.classList.remove("hidden"),l.innerHTML="<strong>Model did not load</strong><span>Keep the model files in public/models/characters.</span>"}});function d(){const x=n.avatar==="charcoal";o("#hair-field").hidden=!x,o("#cap-field").hidden=!x,h.textContent=x?"Charcoal Adventurer · hoodie and cargo trousers":"Red Trail Adventurer · fixed look, hair and cap locked"}function f(x,b,w,M){x.innerHTML=Object.entries(b).map(([E,v])=>`<button type="button" class="chip" data-value="${E}" aria-pressed="${E===w}">${i.esc(v)}</button>`).join(""),x.addEventListener("click",E=>{const v=E.target.closest("button[data-value]");v&&M(v.dataset.value)})}function p(){c.textContent=s.trim()||"New trainer"}function _(x,b=!1){d(),o("#c-top").value=x.outfitTop,o("#c-bottom").value=x.outfitBottom,b&&r.show(x)}function g(x){t=x.id,s=x.name,n={...x.look},u.value=x.name,o("#edit-state").textContent="Editing "+x.name,o("#save").innerHTML=`${ze.check} Save changes`,p(),_(n,!0),S()}function m(){t=null,s="",n={...zl},u.value="",o("#edit-state").textContent="New character",o("#save").innerHTML=`${ze.check} Save trainer`,p(),_(n,!0),S()}function S(){const x=o("#trainer-list"),b=i.trainers(),w=i.active();if(o("#saved-count").textContent=`${b.length} saved`,!b.length){x.innerHTML='<div class="empty-state">No trainers yet. Name your first trainer above and save.</div>';return}x.innerHTML=b.map(M=>{const E=[`Lv ${M.level||1}`,`${M.pokemonCount||0} Pokémon`].join(" · ");return`
          <div class="trainer-row${w?.id===M.id?" is-active":""}">
            <div class="avatar-dot" aria-hidden="true">${i.esc($i(M.name))}</div>
            <div class="who">
              <b>${i.esc(M.name)}</b>
              <small>${i.esc(Fl[M.look.avatar].label)}${M.look.avatar==="charcoal"?" · "+i.esc(Bl[M.look.avatarHair]):""} · ${i.esc(E)}</small>
            </div>
            <div class="row-actions">
              <button class="btn small ${w?.id===M.id?"grass":"ghost"}" type="button" data-act="select" data-id="${M.id}">${w?.id===M.id?"Selected":"Select"}</button>
              <button class="btn small ghost" type="button" data-act="edit" data-id="${M.id}">Edit</button>
              <button class="btn small ghost" type="button" data-act="delete" data-id="${M.id}" aria-label="Delete ${i.esc(M.name)}">${ze.trash}</button>
            </div>
          </div>`}).join(""),x.querySelectorAll("[data-act]").forEach(M=>{M.addEventListener("click",()=>{const E=i.trainers().find(v=>v.id===M.dataset.id);if(E)if(M.dataset.act==="select")i.setActiveTrainer(E.id),i.syncChrome(),S(),i.toast(E.name+" is now your trainer.");else if(M.dataset.act==="edit")g(E),a.querySelector(".create-grid").scrollIntoView({behavior:"smooth",block:"start"});else{if(!window.confirm(`Delete ${E.name}? This also deletes their JesseWorld save and Pokémon. This cannot be undone.`))return;M.disabled=!0,i.removeTrainer(E.id).then(()=>{i.syncChrome(),t===E.id?m():S(),i.toast("Trainer deleted.")}).catch(v=>{M.disabled=!1,i.toast(v.message||"Could not delete the trainer.")})}})})}f(o("#model-chips"),Object.fromEntries(Object.entries(Fl).map(([x,b])=>[x,b.label])),n.avatar,x=>{n.avatar=x,_(n,!0)}),f(o("#hair-chips"),Bl,n.avatarHair,x=>{n.avatarHair=x,_(n,!0)}),f(o("#cap-chips"),zd,n.avatarCap,x=>{n.avatarCap=x,_(n,!0)});function T(){for(const[x,b]of[["#model-chips",n.avatar],["#hair-chips",n.avatarHair],["#cap-chips",n.avatarCap]])o(x).querySelectorAll(".chip").forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.value===b)))}a.querySelectorAll(".chip-set").forEach(x=>x.addEventListener("click",T)),u.addEventListener("input",()=>{s=u.value,p()}),o("#c-top").addEventListener("input",x=>{n.outfitTop=x.target.value,r.show(n)}),o("#c-bottom").addEventListener("input",x=>{n.outfitBottom=x.target.value,r.show(n)}),o("#save").addEventListener("click",async()=>{const x=o("#save");x.disabled=!0;try{const b=await i.saveTrainer({id:t,name:Ls(s,"Trainer"),look:n});i.syncChrome(),i.toast(`${b.name} is ready. Choose a game.`),i.go("games")}catch(b){i.toast(b.message||"Could not save the trainer.")}finally{x.disabled=!1}}),o("#reset").addEventListener("click",m),p(),_(n,!0),S()},destroy(){r?.dispose(),r=null}}}const Xf=[{id:"world",title:"Build and explore",games:[{id:"jesse-craft",name:"Jesse Craft",tag:"Build",players:"both",max:8,accent:"#c8d8a3",icon:"craft",blurb:"Mine blocks, build a base and craft tools with your friends."},{id:"horizon",name:"Pokémon Horizon",tag:"World",players:"both",max:8,accent:"#b7e4ff",icon:"world",blurb:"Explore the horizon islands solo, or sail with friends in open rooms."},{id:"jesseworld",name:"JesseWorld",tag:"World",players:"both",max:8,accent:"#f4c97a",icon:"ship",blurb:"Sail, build and battle in the shared open world with your trainer."}]},{id:"board",title:"Board and card games",games:[{id:"chess",name:"Chess",tag:"Board",players:"both",max:2,accent:"#e7d7b1",icon:"crown",blurb:"Play a friend or the island champion on the garden boards."},{id:"uno",name:"Pokémon UNO",tag:"Cards",players:"both",max:4,accent:"#ffd166",icon:"cards",blurb:"Match colours and numbers. Call out when you hold one card."},{id:"snakes",name:"Pokémon Snakes and Ladders",tag:"Board",players:"both",max:4,accent:"#b8e986",icon:"ladder",blurb:"Climb the ladders and dodge the snakes to the last square."},{id:"yugioh",name:"Yu-Gi-Oh!",tag:"Cards",players:"both",max:2,accent:"#c9b3ff",icon:"duel",blurb:"Build a small deck and win the duel on the island table."},{id:"monopoly",name:"Monopoly",tag:"Board",players:"both",max:8,accent:"#f2b8c6",icon:"dice",blurb:"Play Harbour City. Buy streets, take rent and stay out of the red."}]},{id:"action",title:"Action games",games:[{id:"racing",name:"Racing",tag:"Race",players:"both",max:6,accent:"#a9c8ff",icon:"car",blurb:"Race cars and boats around the island tracks."},{id:"mechfall",name:"Mechfall",tag:"Arena",players:"both",max:4,accent:"#a5f3d0",icon:"mech",blurb:"Pick a mech and fight in the indoor arena."}]}],n1=Xf.flatMap(i=>i.games.map(e=>({...e,group:i.title}))),qf="jesse-games-choice-v1";function Vs(i){return n1.find(e=>e.id===i)||null}function Kn(){try{const i=JSON.parse(localStorage.getItem(qf)||"null");return!i||!Vs(i.gameId)?null:{gameId:i.gameId,mode:i.mode==="online"?"online":"solo"}}catch{return null}}function jt(i,e){try{return localStorage.setItem(qf,JSON.stringify({gameId:i,mode:e==="online"?"online":"solo"})),!0}catch{return!1}}const i1={solo:"Single player",online:"Multiplayer"},jf="jesse-games-world-launch-v1",s1=1800*1e3;function Kr(i){try{sessionStorage.setItem(jf,JSON.stringify({...i,at:Date.now()}))}catch{}}function r1(){try{const i=JSON.parse(sessionStorage.getItem(jf)||"null");return!i||typeof i!="object"||Date.now()-Number(i.at||0)>s1?null:i}catch{return null}}const td=4e3;function a1(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function o1(){const i=new URL("/horizon",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function l1(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.searchParams.set("mode","racing"),i.href}const mr=()=>({uno:null,snakes:null,monopoly:null,yugioh:null,racing:[],horizon:[]});function Kf({onChange:i=()=>{}}={}){const e={status:"idle",rooms:"idle",roomList:[],game:null,role:null,started:!1,message:"",error:"",trainer:null,live:mr()};let t=null,n=!1,s=null,r=null,a=0,o=null,l=null,c=null,h=null,u=null;const d=3,f=()=>i(e);function p(P){Object.assign(e,P),f()}function _(P){return t?.readyState!==WebSocket.OPEN?!1:(t.send(JSON.stringify(P)),!0)}function g(){const P=e.trainer;P&&_({type:"identify",token:go(),name:P.name,appearance:P.look,level:1})}function m(P){p({trainer:P,live:mr()}),n=!0,a=0,v(),T(),b()}function S(){clearTimeout(c),c=null;const P=l;l=null;try{P?.close()}catch{}}function T(){if(l||!n)return;let P;try{P=new WebSocket(o1())}catch{return}l=P,P.addEventListener("open",()=>{if(l===P)try{P.send(JSON.stringify({t:"rooms"}))}catch{}}),P.addEventListener("message",F=>{let N;try{N=JSON.parse(F.data)}catch{return}if(!(!N||typeof N!="object")&&N.t==="rooms"&&Array.isArray(N.rooms)){const O=N.rooms.filter(z=>z&&z.room&&Number(z.count)>0).map(z=>({room:String(z.room),count:Number(z.count)||0,names:Array.isArray(z.names)?z.names:[]}));w({horizon:O})}}),P.addEventListener("close",F=>{if(l===P){if(l=null,F.code===4403){n=!1,bi();return}n&&(c=setTimeout(T,6e3))}}),P.addEventListener("error",()=>{})}function x(){clearTimeout(u),u=null;const P=h;h=null;try{P?.close()}catch{}}function b(){if(h||!n)return;let P;try{P=new WebSocket(l1())}catch{return}h=P,P.addEventListener("open",()=>{if(h===P)try{P.send(JSON.stringify({type:"raceList"}))}catch{}}),P.addEventListener("message",F=>{let N;try{N=JSON.parse(F.data)}catch{return}if(!(!N||typeof N!="object")&&N.type==="raceList"&&Array.isArray(N.rooms)){const O=N.rooms.filter(z=>z&&z.code).map(z=>({code:String(z.code),name:String(z.name||"Racer")}));w({racing:O})}}),P.addEventListener("close",F=>{if(h===P){if(h=null,F.code===4403){n=!1,bi();return}n&&(u=setTimeout(b,6e3))}}),P.addEventListener("error",()=>{})}function w(P){const F={...e.live,...P};JSON.stringify(F)!==JSON.stringify(e.live)&&p({live:F})}function M(){if(t?.readyState===WebSocket.OPEN&&(_({type:"unoPresence"}),_({type:"arcadePresence",game:"snakes"}),_({type:"arcadePresence",game:"monopoly"}),_({type:"arcadePresence",game:"duel"})),l?.readyState===WebSocket.OPEN)try{l.send(JSON.stringify({t:"rooms"}))}catch{}if(h?.readyState===WebSocket.OPEN)try{h.send(JSON.stringify({type:"raceList"}))}catch{}}function E(){n=!0,a=0,v()}function v(){if(t&&(t.readyState===WebSocket.OPEN||t.readyState===WebSocket.CONNECTING)){g();return}clearTimeout(s),p({status:"connecting",error:""});try{t=new WebSocket(a1())}catch{p({status:"offline",error:"The game server address is not valid."}),y();return}const P=t;r=setTimeout(()=>{P.readyState!==WebSocket.OPEN&&P.close()},td),P.addEventListener("open",()=>{clearTimeout(r),p({status:"online",error:""}),g(),L(),M(),clearInterval(o),o=setInterval(M,3e3)}),P.addEventListener("message",F=>{let N;try{N=JSON.parse(F.data)}catch{return}if(!(!N||typeof N!="object")){if(N.type==="welcome"){g(),M();return}if(N.type==="unoState"){const O=Array.isArray(N.players)?N.players:[];w({uno:O.length?{count:O.length,names:O.map(z=>z.name||"Trainer"),started:!!N.started,result:N.result||null}:null});return}if(N.type==="arcadeState"&&(N.game==="snakes"||N.game==="monopoly"||N.game==="duel")){const O=Array.isArray(N.players)?N.players:[],z=N.game==="duel"?"yugioh":N.game;w({[z]:O.length?{count:O.length,names:O.map(R=>R.name||"Trainer"),started:!!(N.started||N.locked),locked:!!N.locked,result:N.result||null}:null});return}if(N.type==="hostedGame"){p({game:N.game||null,role:N.role||null,started:!!N.started,message:N.message||"",error:""}),L();return}(N.type==="hostedGameError"||N.type==="error")&&p({error:N.error||N.message||"The server refused that action."})}}),P.addEventListener("close",F=>{if(clearTimeout(r),t===P){if(t=null,F.code===4403){n=!1,a=d,clearInterval(o),o=null,S(),x(),p({status:"offline",game:null,role:null,live:mr()}),bi();return}a+=1,clearInterval(o),o=null,p({status:n?"offline":"idle",game:null,role:null,live:mr()}),y()}}),P.addEventListener("error",()=>{})}function y(){clearTimeout(s),!(!n||a>=d)&&(s=setTimeout(()=>{n&&v()},6e3))}function C(){n=!1,a=0,clearTimeout(s),clearTimeout(r),clearInterval(o),o=null,S(),x(),t?.close(),t=null,p({status:"idle",game:null,role:null,rooms:"idle",roomList:[],message:"",error:"",live:mr()})}async function L(){p({rooms:"loading"});try{const P=new AbortController,F=setTimeout(()=>P.abort(),td),N=await fetch("/api/games",{signal:P.signal,cache:"no-store"});if(clearTimeout(F),Gd(N.status))throw bi(),Error("Access is restricted in your region.");if(!N.ok)throw Error(`Server replied ${N.status}`);const O=await N.json();p({rooms:"ready",roomList:Array.isArray(O.games)?O.games:[],error:""})}catch{p({rooms:"error",roomList:[],status:e.status==="online"?"online":"offline"})}}return{state:e,connect:m,retry:E,disconnect:C,refreshRooms:L,probe:M,host:P=>_({type:"hostedGameHost",name:P}),join:P=>_({type:"hostedGameJoin",gameId:P}),leave:()=>_({type:"hostedGameLeave"}),start:()=>_({type:"hostedGameStart"})}}const c1=["chess","uno","snakes","monopoly","yugioh","racing","horizon"],u1=["jesse-craft","mechfall"],nd={uno:2,snakes:2,yugioh:2,monopoly:8};function h1(i){let t=Kn()?.gameId||null,n=i.active()?.id||null,s=1,r=!0,a=null,o=null,l=!0;const c=u=>u.look?.avatar==="trail"?"Red Trail Adventurer":"Charcoal Adventurer",h=u=>`
    <button class="game-card" type="button" data-game="${u.id}" aria-pressed="false" style="--accent:${u.accent}">
      <span class="game-ico" aria-hidden="true">${ze[u.icon]||ze.play}</span>
      <span class="game-badges">
        <span class="badge">${i.esc(u.tag)}</span>
        <span class="badge">${u.max>1?`1–${u.max} players`:"1 player"}</span>
      </span>
      <h3>${i.esc(u.name)}</h3>
      <p>${i.esc(u.blurb)}</p>
      <span class="go">Host or join ${ze.arrow}</span>
    </button>`;return{html:`
      <header class="screen-head">
        <span class="kicker">${ze.dice} Game menu</span>
        <h1>Multiplayer games</h1>
        <p class="lead">${i.active()?`You are playing as ${i.esc(i.active().name)}. All games are multiplayer. Three steps: select player, select game, then host or join.`:"Create a trainer first. Then select player, select game, and host or join."}</p>
      </header>

      <div id="wizard">
        <div id="flow"></div>
        <section class="panel step-panel" id="step-zone"></section>
      </div>
    `,mount(u){const d=u.querySelector("#flow"),f=u.querySelector("#step-zone");function p(){d.innerHTML=i.trainers().length?li(s===1?"player":s===2?"game":"hostjoin"):""}function _(y,C){return`<div class="step-head">
          <span class="step-tag">Step ${s} of 3</span>
          <h2>${i.esc(y)}</h2>
          ${C?`<p class="sub">${i.esc(C)}</p>`:""}
        </div>`}function g(){o=null;const y=a;a=null,y?.disconnect()}function m(y){a||(a=Kf({onChange:S}),a.connect(y))}function S(y){if(!r||s!==3)return;const C=f.querySelector("#join-dot"),L=f.querySelector("#join-status");!C||!L||(C.className="dot-live "+(y.status==="online"?"on":y.status==="connecting"?"":"off"),L.textContent=y.status==="online"?"Game server connected":y.status==="connecting"?"Connecting to the game server…":"Game server offline",M(y))}function T(){const y=i.trainers();if(!y.length){f.innerHTML=`
            ${_("Select player","Create a trainer to start.")}
            <div class="empty-state">
              <p style="margin:0 0 12px">Create a trainer before you choose a game.</p>
              <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
            </div>`;return}y.some(C=>C.id===n)||(n=i.active()?.id||y[0].id),f.innerHTML=`
          ${_("Select player","Pick the trainer you play as.")}
          <div class="player-list">
            ${y.map(C=>`
              <button class="player-pick" type="button" data-player="${C.id}" aria-pressed="${C.id===n}">
                <span class="player-pick-face" aria-hidden="true">${i.esc($i(C.name))}</span>
                <span class="player-pick-text">
                  <b>${i.esc(C.name)}</b>
                  <small>${i.esc(c(C))} · Lv ${C.level||1}</small>
                </span>
                <span class="go">${ze.arrow}</span>
              </button>`).join("")}
          </div>
          <div class="step-nav">
            <button class="btn ghost" type="button" data-route="create">${ze.plus} New trainer</button>
          </div>`,f.querySelectorAll("button[data-player]").forEach(C=>{C.addEventListener("click",()=>{n=C.dataset.player,i.setActiveTrainer(n),i.syncChrome(),s=2,v()})})}function x(){const y=i.trainers().find(L=>L.id===n)||i.active();if(!y){s=1,v();return}n=y.id,f.innerHTML=`
          ${_("Select game",`Playing as ${y.name}. Pick a game to host or join.`)}
          <div id="game-groups">
            ${Xf.map(L=>`
              <section class="game-group">
                <div class="group-head"><span class="ball small" aria-hidden="true"></span><h2>${i.esc(L.title)}</h2></div>
                <div class="game-grid">${L.games.map(h).join("")}</div>
              </section>`).join("")}
          </div>
          <div class="step-nav">
            <button class="btn ghost" type="button" id="back">${ze.arrow} Back</button>
          </div>`;const C=f.querySelector("#game-groups");C&&(C.querySelectorAll(".game-card").forEach(L=>{L.classList.toggle("is-selected",L.dataset.game===t),L.setAttribute("aria-pressed",String(L.dataset.game===t))}),C.addEventListener("click",L=>{const P=L.target.closest("button[data-game]");P&&(t=P.dataset.game,s=3,v())}),f.querySelector("#back").addEventListener("click",()=>{s=1,v()}))}function b(y){if(g(),jt(y.id,"online"),i.toast(`Hosting ${y.name}…`),y.id==="horizon"){const C=`hz-${Math.random().toString(36).slice(2,6)}`;try{localStorage.setItem("horizon-room",C)}catch{}i.toast(`Hosting Horizon room ${C.toUpperCase()}…`),i.go("horizon");return}if(c1.includes(y.id)){if(y.id==="racing")try{sessionStorage.setItem("jesse-racing-intent-v1","host")}catch{}i.go(y.id);return}Kr({shared:!0,roomName:`${y.name} room`}),i.go("jesseworld")}function w(y,C){const L=C.live||{uno:null,snakes:null,monopoly:null,yugioh:null,racing:[],horizon:[]},P=[];if(nd[y.id]){const F=L[y.id];if(F&&F.count>0){const N=nd[y.id],O=F.count>=N,z=!F.started&&!F.result&&!O;P.push({key:y.id,name:y.name,small:`${F.names.join(", ")} · ${F.result?"Round over":F.started?"In play":O?"Table full":"Open table"}`,badge:`${F.count}/${N}`,label:z?"Join":F.started||F.result?"In play":"Full",enabled:z})}}else if(y.id==="horizon")for(const F of L.horizon||[])P.push({key:"horizon",room:F.room,name:"Pokémon Horizon room",small:`${(F.names||[]).join(", ")||"Open room"} · Room ${String(F.room).toUpperCase()}`,badge:`${F.count} trainer${F.count===1?"":"s"}`,label:"Join",enabled:!0});else if(y.id==="chess")P.push({key:"chess",name:"Chess table",small:"First trainer is White, second trainer is Black.",badge:"2 seats",label:"Join",enabled:!0});else if(y.id==="racing"){const F=L.racing||[];for(const N of F)P.push({key:"racing",room:N.code,name:"Racing · Race Island",small:`${N.name||"Host"} is waiting · Room ${String(N.code).toUpperCase()}`,badge:"1/2 racers",label:"Join",enabled:!0});F.length||P.push({key:"racing",name:"Racing · Race Island",small:"Open a new race, or join the next trainer on the track.",badge:"2 seats",label:"Join",enabled:!0})}else(y.id==="jesseworld"||u1.includes(y.id))&&P.push({key:"jesseworld",name:"JesseWorld shared world",small:y.id==="jesseworld"?"Sail, build and battle together in the open world.":`Shared world room for ${y.name}.`,badge:"Shared world",label:"Enter",enabled:!0});return P}function M(y){const C=f.querySelector("#join-list"),L=Vs(t);if(!C||!L)return;const P=`${L.id}|${y.status}|${JSON.stringify(y.live)}`;if(P===o)return;o=P;const F=w(L,y);if(!F.length){C.innerHTML=`<div class="empty-state">${y.status==="online"?`No open ${i.esc(L.name)} game yet. Host one, or press Refresh.`:y.status==="offline"?"The game server is offline. Start the server, then press Refresh.":"Looking for open games…"}</div>`;return}C.innerHTML=F.map(N=>`
          <div class="room">
            <div>
              <b>${i.esc(N.name)}</b>
              <small>${i.esc(N.small)}</small>
            </div>
            <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
              <span class="players-count">${i.esc(N.badge)}</span>
              <button class="btn small blue" type="button" data-join="${i.esc(N.key)}"${N.room?` data-room="${i.esc(N.room)}"`:""}${N.enabled?"":" disabled"}>${i.esc(N.label)}</button>
            </div>
          </div>`).join(""),C.querySelectorAll("button[data-join]").forEach(N=>{N.addEventListener("click",()=>{if(N.disabled)return;const O=N.dataset.join;if(O==="horizon"){const z=N.dataset.room;if(z)try{localStorage.setItem("horizon-room",z)}catch{}jt("horizon","online"),i.go("horizon");return}if(O==="jesseworld"){jt(L.id,"online"),Kr({shared:!0,roomName:L.id==="jesseworld"?"JesseWorld room":`${L.name} room`}),i.go("jesseworld");return}if(O==="racing"){const z=N.dataset.room;try{sessionStorage.setItem("jesse-racing-intent-v1",z?`join:${z}`:"auto")}catch{}jt("racing","online"),i.go("racing");return}jt(O,"online"),i.go(O)})})}function E(){const y=Vs(t),C=i.trainers().find(L=>L.id===n)||i.active();if(!y||!C){s=1,v();return}n=C.id,f.innerHTML=`
          ${_("Host or join?",`${C.name} · ${y.name}. Host a new table, or select an open game to join.`)}
          <div class="review">
            <div class="review-row"><span>Player</span><b>${i.esc(C.name)}</b></div>
            <div class="review-row"><span>Game</span><b>${i.esc(y.name)}</b></div>
          </div>
          <div class="mode-picks" style="margin-top:14px">
            <button class="mode-pick" type="button" id="pick-host">
              <b>${ze.plus} Host a ${i.esc(y.name)} game</b>
              <small>Open a new table or room. You are the host. Friends join you.</small>
            </button>
            <button class="mode-pick" type="button" id="pick-lobby">
              <b>${ze.online} Open the multiplayer lobby</b>
              <small>See all open games and rooms. Join with a room code.</small>
            </button>
          </div>
          <section class="panel" style="margin-top:16px">
            <div class="panel-head">
              <div><h2>Select to join</h2><p class="sub">Open ${i.esc(y.name)} games on the server. Select one to join.</p></div>
              <button class="btn small ghost" type="button" id="join-refresh">${ze.refresh} Refresh</button>
            </div>
            <p class="status-line"><span class="dot-live" id="join-dot" aria-hidden="true"></span><span id="join-status">Connecting to the game server…</span></p>
            <div class="room-list" id="join-list" style="margin-top:10px"></div>
          </section>
          <div class="step-nav">
            <button class="btn ghost" type="button" id="back">${ze.arrow} Back</button>
          </div>`,f.querySelector("#pick-host").addEventListener("click",()=>b(y)),f.querySelector("#pick-lobby").addEventListener("click",()=>{g(),jt(y.id,"online"),i.go("online")}),f.querySelector("#back").addEventListener("click",()=>{g(),s=2,v()}),f.querySelector("#join-refresh").addEventListener("click",()=>{o=null,a&&a.state.status!=="online"&&a.retry(),a?.refreshRooms?.(),a?.probe?.(),a&&S(a.state)}),m(C),S(a.state)}function v(){p(),s!==3&&g(),s===1?T():s===2?x():E(),l||f.scrollIntoView({behavior:"smooth",block:"nearest"}),l=!1}v()},destroy(){r=!1;const u=a;a=null,u?.disconnect()}}}const id="jesse-games-solo-v1";function d1(i){const e=i.trainers(),t=Kn(),n=t?Vs(t.gameId):null;let s={};try{s=JSON.parse(localStorage.getItem(id)||"null")||{}}catch{}let r=i.active()?.id||e[0]?.id||null,a=Object.hasOwn(Gi,s?.mode)?s.mode:"adventure",o=typeof s?.worldName=="string"&&s.worldName.trim()?s.worldName.trim():"Monster Island";return{html:`
      ${li("play")}
      <header class="screen-head">
        <span class="kicker">${ze.solo} Single player</span>
        <h1>Start a solo adventure</h1>
        <p class="lead">${n?`Solo session for ${i.esc(n.name)}. `:""}Choose your trainer, a mode and a world. This step saves the setup for the world that comes next.</p>
      </header>

      <div class="solo-grid">
        <section class="panel">
          <div class="panel-head">
            <div><h2>Who is playing?</h2><p class="sub">Pick one of your saved trainers.</p></div>
            <button class="btn small ghost" type="button" data-route="create">${ze.plus} New</button>
          </div>
          <div class="chip-set" id="trainer-chips"></div>
          ${e.length?"":'<div class="empty-state" style="margin-top:12px">No trainers yet. Create one before you start.</div>'}

          <div class="panel-head" style="margin-top:20px;margin-bottom:10px">
            <div><h2>Game mode</h2><p class="sub">You can change this before every session.</p></div>
          </div>
          <div id="mode-options"></div>

          <label class="field" style="margin-top:6px">
            <span>World name</span>
            <input id="world-name" type="text" maxlength="32" value="${i.esc(o)}" />
          </label>
        </section>

        <aside class="panel" id="summary"></aside>
      </div>
    `,mount(l){const c=T=>l.querySelector(T),h=c("#trainer-chips"),u=c("#mode-options"),d=c("#summary"),f=c("#world-name");function p(){return i.trainers().find(T=>T.id===r)||null}function _(){const T=i.trainers();if(!T.length){h.innerHTML="";return}h.innerHTML=T.map(x=>`
          <button type="button" class="chip" data-id="${x.id}" aria-pressed="${x.id===r}">
            <span aria-hidden="true">${i.esc($i(x.name))}</span> ${i.esc(x.name)}
          </button>`).join("")}function g(){u.innerHTML=Object.entries(Gi).map(([T,x])=>`
          <button type="button" class="mode-option" data-mode="${T}" aria-pressed="${T===a}">
            <span class="dot" aria-hidden="true">${T==="creative"?ze.leaf:ze.flame}</span>
            <span><b>${i.esc(x.label)}</b><small>${i.esc(x.note)}</small></span>
          </button>`).join("")}function m(){const T=p();d.innerHTML=`
          <div class="panel-head"><div><h2>Session</h2><p class="sub">Ready when you are.</p></div></div>
          <div class="trainer-card">
            <div class="trainer-face" aria-hidden="true">${T?i.esc($i(T.name)):"?"}</div>
            <div>
              <p class="name">${T?i.esc(T.name):"No trainer"}</p>
              <p class="sub">${T?T.look.avatar==="trail"?"Red Trail Adventurer":"Charcoal Adventurer":"Create a trainer first"}</p>
            </div>
          </div>
          <div class="divider"></div>
          ${n?`<p class="sub" style="margin:0 0 8px;font-size:12.5px">Game: <b>${i.esc(n.name)}</b></p>`:""}
          <div class="mini-stats">
            <div class="mini-stat"><b>${i.esc(Gi[a].label)}</b><span>Mode</span></div>
            <div class="mini-stat"><b style="font-size:15px;word-break:break-word">${i.esc(o)}</b><span>World</span></div>
          </div>
          <button class="btn primary wide" type="button" id="start" style="margin-top:14px"${T?"":" disabled"}>${ze.play} Start adventure</button>
          <p class="sub" style="margin:10px 0 0;font-size:12px;color:var(--muted);line-height:1.5">The lobby saves this setup. Start adventure opens the world for your trainer.</p>
          <p id="start-status" role="status" style="margin:8px 0 0;font-size:13px;font-weight:700;color:var(--grass)"></p>
        `,c("#start")?.addEventListener("click",S)}function S(){const T=p();if(!T)return;const x={trainerId:T.id,name:Ls(T.name),look:T.look,mode:a,worldName:Ls(o,"Monster Island"),game:n?.id||null,savedAt:new Date().toISOString()};try{localStorage.setItem(id,JSON.stringify(x)),c("#start-status").textContent=`${x.mode==="creative"?"Creative":"Adventure"} saved for ${x.name}.`,i.toast("Solo setup saved.")}catch{i.toast("This browser blocked local storage.")}n?.id==="chess"?(jt("chess","solo"),i.go("chess")):n?.id==="uno"?(jt("uno","solo"),i.go("uno")):n?.id==="snakes"?(jt("snakes","solo"),i.go("snakes")):n?.id==="monopoly"?(jt("monopoly","solo"),i.go("monopoly")):n?.id==="horizon"?(jt("horizon","solo"),i.go("horizon")):n?.id==="yugioh"||n?.id==="racing"?(jt(n.id,"online"),i.toast(`${n.name} opens the multiplayer host/join screen.`),i.go(n.id)):(!n||n.id==="jesseworld")&&(Kr({shared:!1}),i.go("jesseworld"))}h.addEventListener("click",T=>{const x=T.target.closest("button[data-id]");x&&(r=x.dataset.id,i.setActiveTrainer(r),i.syncChrome(),_(),m())}),u.addEventListener("click",T=>{const x=T.target.closest("button[data-mode]");x&&(a=x.dataset.mode,g(),m())}),f.addEventListener("input",()=>{o=f.value;const T=d.querySelectorAll(".mini-stat b")[1];T&&(T.textContent=o.trim()||"Monster Island")}),_(),g(),m()}}}function f1(i){const e=i.active(),t=Kn(),n=t?Vs(t.gameId):null,s=["chess","uno","snakes","monopoly","yugioh","racing","horizon"],r=!n||n.id==="jesseworld",a=n&&s.includes(n.id)?n.id:null;let o=!1;const l=n?`${n.name} room`:e?`${e.name}'s room`:"Trainer room";let c=null,h=null,u=null,d=null;return{html:`
      ${li("play")}
      <header class="screen-head">
        <span class="kicker">${ze.online} Multiplayer</span>
        <h1>Multiplayer lobby</h1>
        <p class="lead">${n?`Room for ${i.esc(n.name)}. `:""}Join an active game table, or open a room for your friends with a room code. Every room holds up to eight trainers.${r?" When the host starts, everyone enters the shared JesseWorld.":""}</p>
      </header>

      ${e?`
      <div class="online-grid">
        <section class="panel">
          <div class="panel-head">
            <div><h2>Active games</h2><p class="sub">Live tables on the JesseWorld game server. Tap Join to go in.</p></div>
            <button class="btn small ghost" type="button" id="refresh">${ze.refresh} Refresh</button>
          </div>
          <p class="status-line"><span class="dot-live" id="conn-dot" aria-hidden="true"></span><span id="conn-text">Connecting to the game server…</span></p>
          <div class="offline-note" id="notice" hidden>
            <span aria-hidden="true">!</span>
            <span>No game server answered. Start the JesseWorld server, then press Refresh. You can still set up a room list here.</span>
          </div>
          <p id="msg" role="status" style="margin:10px 0 0;font-size:13px;font-weight:700;min-height:18px"></p>
          <div class="room-list" id="active-zone"></div>
          <div class="divider" style="margin:18px 0"></div>
          <div class="panel-head">
            <div><h2>Open rooms</h2><p class="sub">Private rooms that share a room code.</p></div>
          </div>
          <div class="room-list" id="room-zone"></div>
        </section>

        <aside class="panel" id="side"></aside>
      </div>`:`
      <section class="panel">
        <div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer before you join a room.</p>
          <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
        </div>
      </section>`}
    `,mount(f){if(!e)return;const p=y=>f.querySelector(y),_=p("#active-zone"),g=p("#room-zone"),m=p("#side"),S=p("#msg"),T=p("#notice"),x=p("#conn-dot"),b=p("#conn-text");c=Kf({onChange:w}),c.connect(e);function w(y){x.className="dot-live "+(y.status==="online"?"on":y.status==="connecting"?"":"off"),b.textContent=y.status==="online"?"Game server connected":y.status==="connecting"?"Connecting to the game server…":"Game server offline",T.hidden=y.status!=="offline",S.textContent=y.error||y.message||"",S.style.color=y.error?"var(--red-dark)":"var(--ink-soft)",M(y),E(y),v(y),y.started&&y.game&&!o&&(r?(o=!0,Kr({shared:!0,roomId:y.game.id,roomName:y.game.name}),i.toast("Starting the shared world…"),i.go("jesseworld")):a&&(o=!0,jt(a,"online"),i.go(a)))}function M(y){const C=y.live||{uno:null,snakes:null,monopoly:null,yugioh:null,racing:[],horizon:[]},L=`${y.status}|${JSON.stringify(C)}`;if(L===d)return;d=L;const P=[],F=C.uno;if(F&&F.count>0){const R=F.count>=2,G=!F.started&&!R;P.push({key:"uno",name:"Pokémon UNO",small:`${F.names.join(", ")} · ${F.result?"Round over":F.started?"In play":R?"Table full":"Waiting for a second trainer"}`,badge:`${F.count}/2`,join:G,disabledLabel:F.started||F.result?"In play":"Full"})}const N=C.snakes;if(N&&N.count>0){const R=N.count>=2,G=!N.started&&!R;P.push({key:"snakes",name:"Pokémon Snakes and Ladders",small:`${N.names.join(", ")} · ${N.result?N.result:N.started?"In play":R?"Table full":"Waiting for a second trainer"}`,badge:`${N.count}/2`,join:G,disabledLabel:N.started||N.result?"In play":"Full"})}const O=C.monopoly;if(O&&O.count>0){const R=O.count>=8,G=!O.started&&!R;P.push({key:"monopoly",name:"Monopoly · Harbour City",small:`${O.names.join(", ")} · ${O.result?"Round over":O.started?"In play":`${O.count}/8 at the table`}`,badge:`${O.count}/8`,join:G,disabledLabel:O.started||O.result?"In play":"Full"})}const z=C.yugioh;if(z&&z.count>0){const R=z.count>=2,G=!z.started&&!R;P.push({key:"yugioh",name:"Yu-Gi-Oh!",small:`${z.names.join(", ")} · ${z.result?"Duel over":z.started?"In play":R?"Table full":"Waiting for a second duelist"}`,badge:`${z.count}/2`,join:G,disabledLabel:z.started||z.result?"In play":"Full"})}for(const R of C.racing||[])P.push({key:"racing",room:R.code,name:"Racing · Race Island",small:`${R.name||"Host"} is waiting · Room ${String(R.code).toUpperCase()}`,badge:"1/2 racers",join:!0});for(const R of C.horizon||[])P.push({key:"horizon",room:R.room,name:"Pokémon Horizon",small:`${(R.names||[]).join(", ")||"Open room"} · Room ${String(R.room).toUpperCase()}`,badge:`${R.count} trainer${R.count===1?"":"s"}`,join:!0});P.push({key:"chess",name:"Chess",small:"Poké Ball chess board · first trainer is White, second is Black",badge:"2 seats",join:!0}),P.push({key:"jesseworld",name:"JesseWorld",small:"Shared open world · sail, build and battle together",badge:"Shared world",join:!0,action:"Enter"}),_.innerHTML=P.map(R=>`
          <div class="room">
            <div>
              <b>${i.esc(R.name)}</b>
              <small>${i.esc(R.small)}</small>
            </div>
            <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
              <span class="players-count">${i.esc(R.badge)}</span>
              <button class="btn small blue" type="button" data-live="${R.key}"${R.room?` data-room="${i.esc(R.room)}"`:""}${R.join?"":" disabled"}>
                ${i.esc(R.join?R.action||"Join":R.disabledLabel||"Join")}
              </button>
            </div>
          </div>`).join(""),_.querySelectorAll("button[data-live]").forEach(R=>{R.addEventListener("click",()=>{if(R.disabled)return;const G=R.dataset.live;if(G==="horizon"){const ie=R.dataset.room;if(ie)try{localStorage.setItem("horizon-room",ie)}catch{}jt("horizon","online"),i.go("horizon");return}if(G==="jesseworld"){jt("jesseworld","online"),Kr({shared:!0,roomName:"JesseWorld room"}),i.go("jesseworld");return}if(G==="racing"){const ie=R.dataset.room;try{sessionStorage.setItem("jesse-racing-intent-v1",ie?`join:${ie}`:"auto")}catch{}jt("racing","online"),i.go("racing");return}jt(G,"online"),i.go(G)})})}function E(y){const C=[y.rooms,y.game?.id||"",y.roomList.map(L=>`${L.id}:${L.players}`).join(","),y.status].join("|");if(C!==u){if(u=C,y.rooms==="loading"){g.innerHTML='<div class="empty-state">Looking for open rooms…</div>';return}if(y.rooms==="error"||y.status==="offline"){g.innerHTML='<div class="empty-state">The room list is not reachable. Start the game server, then press Refresh.</div>';return}if(!y.roomList.length){g.innerHTML='<div class="empty-state">No open rooms yet. Create one below and share the room code.</div>';return}g.innerHTML=y.roomList.map(L=>{const P=L.id===y.game?.id,F=L.players>=L.max;return`
            <div class="room${P?" mine":""}">
              <div>
                <b>${i.esc(L.name)}</b>
                <small>Host ${i.esc(L.host)} · ${i.esc((L.playerNames||[]).join(", "))||"No trainers listed"}</small>
              </div>
              <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
                <span class="players-count">${L.players}/${L.max}</span>
                <button class="btn small ${P?"grass":"blue"}" type="button" data-room="${L.id}"${F&&!P?" disabled":""}>
                  ${P?"In room":"Join"}
                </button>
              </div>
            </div>`}).join(""),g.querySelectorAll("button[data-room]").forEach(L=>{L.addEventListener("click",()=>{L.disabled||(c.join(L.dataset.room),i.toast("Joining room…"))})})}}function v(y){const C=y.game?`${y.game.id}:${y.role}`:"forms";if(C===h)return;if(h=C,!y.game){m.innerHTML=`
            <div class="panel-head"><div><h2>Create a room</h2><p class="sub">You become the host.</p></div></div>
            <label class="field">
              <span>Room name</span>
              <input id="host-name" type="text" maxlength="40" value="${i.esc(l)}" />
            </label>
            <button class="btn red wide" type="button" id="host">${ze.plus} Open room</button>
            <div class="divider" style="margin:18px 0"></div>
            <div class="panel-head"><div><h2>Join with a code</h2><p class="sub">Ask the host for the room code.</p></div></div>
            <label class="field">
              <span>Room code</span>
              <input id="join-code" type="text" maxlength="64" placeholder="Paste the room code" autocomplete="off" spellcheck="false" />
            </label>
            <button class="btn blue wide" type="button" id="join">${ze.arrow} Join room</button>
          `,m.querySelector("#host").addEventListener("click",()=>{const N=m.querySelector("#host-name").value.trim();c.host(N||l),i.toast("Opening room…")}),m.querySelector("#join").addEventListener("click",()=>{const N=m.querySelector("#join-code").value.trim();if(N.length<8){i.toast("Paste the full room code.");return}c.join(N),i.toast("Joining room…")});return}const L=y.game,P=L.playerNames||[],F=Array.from({length:L.max||8},(N,O)=>P[O]||null);m.innerHTML=`
          <div class="room-card">
            <div class="panel-head" style="margin-bottom:8px">
              <div>
                <h2 style="font-size:20px">${i.esc(L.name)}</h2>
                <p class="sub">Host ${i.esc(L.host)} · you are the ${y.role==="host"?"host":"guest"}</p>
              </div>
            </div>
            <p class="label" style="margin:0 0 6px">Room code</p>
            <button class="room-code" type="button" id="copy-code" title="Copy the room code">${ze.copy} ${i.esc(L.id)}</button>
            <div class="slot-grid">
              ${F.map((N,O)=>N?`<div class="slot filled${O===0?" host":""}"><span class="slot-initials">${i.esc($i(N))}</span><span class="slot-name">${i.esc(N)}</span></div>`:'<div class="slot" aria-label="Empty seat">+</div>').join("")}
            </div>
            ${y.started?r?'<p class="sub" style="font-size:13px">The room has started. Opening the shared JesseWorld…</p>':`<p class="sub" style="font-size:13px">The game has started. Opening ${a?i.esc(Vs(a)?.name||"the game"):"the game"}…</p>`:`<button class="btn primary wide" type="button" id="start"${y.role==="host"?"":" disabled"}>${ze.play} ${y.role==="host"?r?"Start shared world":"Start game":"Waiting for the host"}</button>`}
            <button class="btn ghost wide" type="button" id="leave" style="margin-top:8px">Leave room</button>
          </div>
        `,m.querySelector("#copy-code").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(L.id),i.toast("Room code copied.")}catch{i.toast("Copy failed. Select the code and copy it by hand.")}}),m.querySelector("#start")?.addEventListener("click",()=>c.start()),m.querySelector("#leave").addEventListener("click",()=>{c.leave(),i.toast("You left the room.")})}f.querySelector("#refresh").addEventListener("click",()=>{u=null,d=null,c.state.status!=="online"&&c.retry(),c.refreshRooms(),c.probe?.()}),w(c.state)},destroy(){c?.disconnect(),c=null}}}function p1(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function m1(i,e,t,n,s){const r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function g1(...i){const[e,...t]=i;let n=e;for(const s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function v1(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function _1(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Ws(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Ws.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}_1(Ws,Error);function bl(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Ws.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(t){var o=this.location.end,l=bl("",r.line.toString().length," "),c=t[s.line-1],h=s.line===o.line?o.column:c.length+1,u=h-s.column||1;e+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+bl("",s.column-1," ")+bl("",u,"^")}else e+=`
 at `+a}return e};Ws.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function a(c){return t[c.type](c)}function o(c){var h=c.map(a),u,d;if(h.sort(),h.length>0){for(u=1,d=1;u<h.length;u++)h[u-1]!==h[u]&&(h[d]=h[u],d++);h.length=d}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(i)+" but "+l(e)+" found."};function y1(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:ta},r=ta,a="[",o='"',l="]",c=".",h="O-O-O",u="O-O",d="0-0-0",f="0-0",p="$",_="{",g="}",m=";",S="(",T=")",x="1-0",b="0-1",w="1/2-1/2",M="*",E=/^[a-zA-Z]/,v=/^[^"]/,y=/^[0-9]/,C=/^[.]/,L=/^[a-zA-Z1-8\-=]/,P=/^[+#]/,F=/^[!?]/,N=/^[^}]/,O=/^[^\r\n]/,z=/^[ \t\r\n]/,R=Xt("tag pair"),G=Ct("[",!1),ie=Ct('"',!1),U=Ct("]",!1),te=Xt("tag name"),de=$t([["a","z"],["A","Z"]],!1,!1),ne=Xt("tag value"),ge=$t(['"'],!0,!1),se=Xt("move number"),le=$t([["0","9"]],!1,!1),fe=Ct(".",!1),Te=$t(["."],!1,!1),Se=Xt("standard algebraic notation"),ve=Ct("O-O-O",!1),be=Ct("O-O",!1),k=Ct("0-0-0",!1),J=Ct("0-0",!1),oe=$t([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),re=$t(["+","#"],!1,!1),ae=Xt("suffix annotation"),_e=$t(["!","?"],!1,!1),me=Xt("NAG"),we=Ct("$",!1),Ke=Xt("brace comment"),Ge=Ct("{",!1),D=$t(["}"],!0,!1),A=Ct("}",!1),$=Xt("rest of line comment"),K=Ct(";",!1),xe=$t(["\r",`
`],!0,!1),Z=Xt("variation"),Oe=Ct("(",!1),Re=Ct(")",!1),Xe=Xt("game termination marker"),q=Ct("1-0",!1),V=Ct("0-1",!1),pe=Ct("1/2-1/2",!1),Ue=Ct("*",!1),He=Xt("whitespace"),Ne=$t([" ","	","\r",`
`],!1,!1),Qe=function(W,ee){return v1(W,ee)},H=function(W){return Object.fromEntries(W)},Ce=function(W,ee){return[W,ee]},De=function(W,ee){return{root:W,marker:ee}},$e=function(W,ee){return g1(p1(W),...ee.flat())},Ae=function(W,ee,Q,Me,ke){return m1(W,ee,Q,Me,ke)},ye=function(W){return W},Ve=function(W){return W.replace(/[\r\n]+/g," ")},it=function(W){return W.trim()},he=function(W){return W},Ie=function(W,ee){return{result:W,comment:ee}},j=e.peg$currPos|0,pt=[{line:1,column:1}],wt=j,Gt=e.peg$maxFailExpected||[],Le=e.peg$silentFails|0,on;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function Ct(W,ee){return{type:"literal",text:W,ignoreCase:ee}}function $t(W,ee,Q){return{type:"class",parts:W,inverted:ee,ignoreCase:Q}}function ea(){return{type:"end"}}function Xt(W){return{type:"other",description:W}}function er(W){var ee=pt[W],Q;if(ee)return ee;if(W>=pt.length)Q=pt.length-1;else for(Q=W;!pt[--Q];);for(ee=pt[Q],ee={line:ee.line,column:ee.column};Q<W;)i.charCodeAt(Q)===10?(ee.line++,ee.column=1):ee.column++,Q++;return pt[W]=ee,ee}function tr(W,ee,Q){var Me=er(W),ke=er(ee),je={source:n,start:{offset:W,line:Me.line,column:Me.column},end:{offset:ee,line:ke.line,column:ke.column}};return je}function Je(W){j<wt||(j>wt&&(wt=j,Gt=[]),Gt.push(W))}function Ro(W,ee,Q){return new Ws(Ws.buildMessage(W,ee),W,ee,Q)}function ta(){var W,ee,Q;return W=j,ee=Po(),Q=X(),W=Qe(ee,Q),W}function Po(){var W,ee,Q;for(W=j,ee=[],Q=na();Q!==t;)ee.push(Q),Q=na();return Q=ot(),W=H(ee),W}function na(){var W,ee,Q,Me,ke,je,Lt;return Le++,W=j,ot(),i.charCodeAt(j)===91?(ee=a,j++):(ee=t,Le===0&&Je(G)),ee!==t?(ot(),Q=Lo(),Q!==t?(ot(),i.charCodeAt(j)===34?(Me=o,j++):(Me=t,Le===0&&Je(ie)),Me!==t?(ke=I(),i.charCodeAt(j)===34?(je=o,j++):(je=t,Le===0&&Je(ie)),je!==t?(ot(),i.charCodeAt(j)===93?(Lt=l,j++):(Lt=t,Le===0&&Je(U)),Lt!==t?W=Ce(Q,ke):(j=W,W=t)):(j=W,W=t)):(j=W,W=t)):(j=W,W=t)):(j=W,W=t),Le--,W===t&&Le===0&&Je(R),W}function Lo(){var W,ee,Q;if(Le++,W=j,ee=[],Q=i.charAt(j),E.test(Q)?j++:(Q=t,Le===0&&Je(de)),Q!==t)for(;Q!==t;)ee.push(Q),Q=i.charAt(j),E.test(Q)?j++:(Q=t,Le===0&&Je(de));else ee=t;return ee!==t?W=i.substring(W,j):W=ee,Le--,W===t&&(ee=t,Le===0&&Je(te)),W}function I(){var W,ee,Q;for(Le++,W=j,ee=[],Q=i.charAt(j),v.test(Q)?j++:(Q=t,Le===0&&Je(ge));Q!==t;)ee.push(Q),Q=i.charAt(j),v.test(Q)?j++:(Q=t,Le===0&&Je(ge));return W=i.substring(W,j),Le--,ee=t,Le===0&&Je(ne),W}function X(){var W,ee,Q;return W=j,ee=ce(),ot(),Q=dt(),Q===t&&(Q=null),ot(),W=De(ee,Q),W}function ce(){var W,ee,Q,Me;for(W=j,ee=We(),ee===t&&(ee=null),Q=[],Me=ue();Me!==t;)Q.push(Me),Me=ue();return W=$e(ee,Q),W}function ue(){var W,ee,Q,Me,ke,je,Lt,En;if(W=j,ot(),Y(),ot(),ee=Pe(),ee!==t){for(Q=Be(),Q===t&&(Q=null),Me=[],ke=qe();ke!==t;)Me.push(ke),ke=qe();for(ke=ot(),je=We(),je===t&&(je=null),Lt=[],En=Ze();En!==t;)Lt.push(En),En=Ze();W=Ae(ee,Q,Me,je,Lt)}else j=W,W=t;return W}function Y(){var W,ee,Q,Me,ke,je;for(Le++,W=j,ee=[],Q=i.charAt(j),y.test(Q)?j++:(Q=t,Le===0&&Je(le));Q!==t;)ee.push(Q),Q=i.charAt(j),y.test(Q)?j++:(Q=t,Le===0&&Je(le));if(i.charCodeAt(j)===46?(Q=c,j++):(Q=t,Le===0&&Je(fe)),Q!==t){for(Me=ot(),ke=[],je=i.charAt(j),C.test(je)?j++:(je=t,Le===0&&Je(Te));je!==t;)ke.push(je),je=i.charAt(j),C.test(je)?j++:(je=t,Le===0&&Je(Te));ee=[ee,Q,Me,ke],W=ee}else j=W,W=t;return Le--,W===t&&(ee=t,Le===0&&Je(se)),W}function Pe(){var W,ee,Q,Me,ke,je;if(Le++,W=j,ee=j,i.substr(j,5)===h?(Q=h,j+=5):(Q=t,Le===0&&Je(ve)),Q===t&&(i.substr(j,3)===u?(Q=u,j+=3):(Q=t,Le===0&&Je(be)),Q===t&&(i.substr(j,5)===d?(Q=d,j+=5):(Q=t,Le===0&&Je(k)),Q===t&&(i.substr(j,3)===f?(Q=f,j+=3):(Q=t,Le===0&&Je(J)),Q===t))))if(Q=j,Me=i.charAt(j),E.test(Me)?j++:(Me=t,Le===0&&Je(de)),Me!==t){if(ke=[],je=i.charAt(j),L.test(je)?j++:(je=t,Le===0&&Je(oe)),je!==t)for(;je!==t;)ke.push(je),je=i.charAt(j),L.test(je)?j++:(je=t,Le===0&&Je(oe));else ke=t;ke!==t?(Me=[Me,ke],Q=Me):(j=Q,Q=t)}else j=Q,Q=t;return Q!==t?(Me=i.charAt(j),P.test(Me)?j++:(Me=t,Le===0&&Je(re)),Me===t&&(Me=null),Q=[Q,Me],ee=Q):(j=ee,ee=t),ee!==t?W=i.substring(W,j):W=ee,Le--,W===t&&(ee=t,Le===0&&Je(Se)),W}function Be(){var W,ee,Q;for(Le++,W=j,ee=[],Q=i.charAt(j),F.test(Q)?j++:(Q=t,Le===0&&Je(_e));Q!==t;)ee.push(Q),ee.length>=2?Q=t:(Q=i.charAt(j),F.test(Q)?j++:(Q=t,Le===0&&Je(_e)));return ee.length<1?(j=W,W=t):W=ee,Le--,W===t&&(ee=t,Le===0&&Je(ae)),W}function qe(){var W,ee,Q,Me,ke;if(Le++,W=j,ot(),i.charCodeAt(j)===36?(ee=p,j++):(ee=t,Le===0&&Je(we)),ee!==t){if(Q=j,Me=[],ke=i.charAt(j),y.test(ke)?j++:(ke=t,Le===0&&Je(le)),ke!==t)for(;ke!==t;)Me.push(ke),ke=i.charAt(j),y.test(ke)?j++:(ke=t,Le===0&&Je(le));else Me=t;Me!==t?Q=i.substring(Q,j):Q=Me,Q!==t?W=ye(Q):(j=W,W=t)}else j=W,W=t;return Le--,W===t&&Le===0&&Je(me),W}function We(){var W;return W=et(),W===t&&(W=tt()),W}function et(){var W,ee,Q,Me,ke;if(Le++,W=j,i.charCodeAt(j)===123?(ee=_,j++):(ee=t,Le===0&&Je(Ge)),ee!==t){for(Q=j,Me=[],ke=i.charAt(j),N.test(ke)?j++:(ke=t,Le===0&&Je(D));ke!==t;)Me.push(ke),ke=i.charAt(j),N.test(ke)?j++:(ke=t,Le===0&&Je(D));Q=i.substring(Q,j),i.charCodeAt(j)===125?(Me=g,j++):(Me=t,Le===0&&Je(A)),Me!==t?W=Ve(Q):(j=W,W=t)}else j=W,W=t;return Le--,W===t&&(ee=t,Le===0&&Je(Ke)),W}function tt(){var W,ee,Q,Me,ke;if(Le++,W=j,i.charCodeAt(j)===59?(ee=m,j++):(ee=t,Le===0&&Je(K)),ee!==t){for(Q=j,Me=[],ke=i.charAt(j),O.test(ke)?j++:(ke=t,Le===0&&Je(xe));ke!==t;)Me.push(ke),ke=i.charAt(j),O.test(ke)?j++:(ke=t,Le===0&&Je(xe));Q=i.substring(Q,j),W=it(Q)}else j=W,W=t;return Le--,W===t&&(ee=t,Le===0&&Je($)),W}function Ze(){var W,ee,Q,Me;return Le++,W=j,ot(),i.charCodeAt(j)===40?(ee=S,j++):(ee=t,Le===0&&Je(Oe)),ee!==t?(Q=ce(),Q!==t?(ot(),i.charCodeAt(j)===41?(Me=T,j++):(Me=t,Le===0&&Je(Re)),Me!==t?W=he(Q):(j=W,W=t)):(j=W,W=t)):(j=W,W=t),Le--,W===t&&Le===0&&Je(Z),W}function dt(){var W,ee,Q;return Le++,W=j,i.substr(j,3)===x?(ee=x,j+=3):(ee=t,Le===0&&Je(q)),ee===t&&(i.substr(j,3)===b?(ee=b,j+=3):(ee=t,Le===0&&Je(V)),ee===t&&(i.substr(j,7)===w?(ee=w,j+=7):(ee=t,Le===0&&Je(pe)),ee===t&&(i.charCodeAt(j)===42?(ee=M,j++):(ee=t,Le===0&&Je(Ue))))),ee!==t?(ot(),Q=We(),Q===t&&(Q=null),W=Ie(ee,Q)):(j=W,W=t),Le--,W===t&&(ee=t,Le===0&&Je(Xe)),W}function ot(){var W,ee;for(Le++,W=[],ee=i.charAt(j),z.test(ee)?j++:(ee=t,Le===0&&Je(Ne));ee!==t;)W.push(ee),ee=i.charAt(j),z.test(ee)?j++:(ee=t,Le===0&&Je(Ne));return Le--,ee=t,Le===0&&Je(He),W}if(on=r(),e.peg$library)return{peg$result:on,peg$currPos:j,peg$FAILED:t,peg$maxFailExpected:Gt,peg$maxFailPos:wt};if(on!==t&&j===i.length)return on;throw on!==t&&j<i.length&&Je(ea()),Ro(Gt,wt<i.length?i.charAt(wt):null,wt<i.length?tr(wt,wt+1):tr(wt,wt))}const Qa=0xffffffffffffffffn;function Sl(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function sd(i,e){return i*e&Qa}function x1(i){return function(){let e=BigInt(i&Qa),t=BigInt(i>>64n&Qa);const n=sd(Sl(sd(e,5n),7n),9n);return t^=e,e=(Sl(e,24n)^t^t<<16n)&Qa,t=Sl(t,37n),i=t<<64n|e,n}}const Eo=x1(0xa187eb39cdcaed8f31c4b365b102e01en),b1=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Eo()))),S1=Array.from({length:8},()=>Eo()),M1=Array.from({length:16},()=>Eo()),Ml=Eo(),Zt="w",pn="b",Ut="p",Gc="n",eo="b",br="r",_i="q",kt="k",wl="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class za{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){const{color:n,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=t,h=Wt(r),u=Wt(a);this.color=n,this.piece=s,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const d in rt)rt[d]&o&&(this.flags+=Oi[d]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Oi.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Oi.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Oi.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Oi.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Oi.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Oi.BIG_PAWN)>-1}}const qt=-1,Oi={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},rt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Vc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},w1={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},E1={...Vc,...w1},st={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},El={b:[16,32,17,15],w:[-16,-32,-17,-15]},rd={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},T1=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],A1=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],C1={p:1,n:2,b:4,r:8,q:16,k:32},R1="pnbrqkPNBRQK",ad=[Gc,eo,br,_i],P1=7,L1=6,I1=1,N1=0,Ha={[kt]:rt.KSIDE_CASTLE,[_i]:rt.QSIDE_CASTLE},gi={w:[{square:st.a1,flag:rt.QSIDE_CASTLE},{square:st.h1,flag:rt.KSIDE_CASTLE}],b:[{square:st.a8,flag:rt.QSIDE_CASTLE},{square:st.h8,flag:rt.KSIDE_CASTLE}]},D1={b:I1,w:L1},Tl="--";function Vi(i){return i>>4}function Yr(i){return i&15}function Yf(i){return"0123456789".indexOf(i)!==-1}function Wt(i){const e=Yr(i),t=Vi(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function gr(i){return i===Zt?pn:Zt}function U1(i){const e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(Yf(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:a,regex:o}of r){if(!o.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function O1(i,e){const t=i.from,n=i.to,s=i.piece;let r=0,a=0,o=0;for(let l=0,c=e.length;l<c;l++){const h=e[l].from,u=e[l].to,d=e[l].piece;s===d&&t!==h&&n===u&&(r++,Vi(t)===Vi(h)&&a++,Yr(t)===Yr(h)&&o++)}return r>0?a>0&&o>0?Wt(t):o>0?Wt(t).charAt(1):Wt(t).charAt(0):""}function vi(i,e,t,n,s,r=void 0,a=rt.NORMAL){const o=Vi(n);if(s===Ut&&(o===P1||o===N1))for(let l=0;l<ad.length;l++){const c=ad[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:a|rt.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:a})}function od(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Ut:(e=e.toLowerCase(),e==="o"?kt:e)}function Al(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Cl{_board=new Array(128);_turn=Zt;_header={};_kings={w:qt,b:qt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=wl,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:qt,b:qt},this._turn=Zt,this._castling={w:0,b:0},this._epSquare=qt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...E1},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){const o=["-","-","0","1"];e=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){const{ok:o,error:l}=U1(e);if(!o)throw new Error(l)}const r=s[0];let a=0;this.clear({preserveHeaders:n});for(let o=0;o<r.length;o++){const l=r.charAt(o);if(l==="/")a+=8;else if(Yf(l))a+=parseInt(l,10);else{const c=l<"a"?Zt:pn;this._put({type:l.toLowerCase(),color:c},Wt(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=rt.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=rt.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=rt.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=rt.QSIDE_CASTLE),this._epSquare=s[3]==="-"?qt:st[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let a=st.a8;a<=st.h1;a++){if(this._board[a]){t>0&&(n+=t,t=0);const{color:o,type:l}=this._board[a];n+=o===Zt?l.toUpperCase():l.toLowerCase()}else t++;a+1&136&&(t>0&&(n+=t),a!==st.h1&&(n+="/"),t=0,a+=8)}let s="";this._castling[Zt]&rt.KSIDE_CASTLE&&(s+="K"),this._castling[Zt]&rt.QSIDE_CASTLE&&(s+="Q"),this._castling[pn]&rt.KSIDE_CASTLE&&(s+="k"),this._castling[pn]&rt.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==qt)if(e)r=Wt(this._epSquare);else{const a=this._epSquare+(this._turn===Zt?16:-16),o=[a+1,a-1];for(const l of o){if(l&136)continue;const c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Ut){this._makeMove({color:c,from:l,to:this._epSquare,piece:Ut,captured:Ut,flags:rt.EP_CAPTURE});const h=!this._isKingAttacked(c);if(this._undoMove(),h){r=Wt(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return b1[s][r][e]}_epKey(){return this._epSquare===qt?0n:S1[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return M1[e]}_computeHash(){let e=0n;for(let t=st.a8;t<=st.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Ml),e}_updateSetup(e){this._history.length>0||(e!==wl?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(wl)}get(e){return this._board[st[e]]}findPiece(e){const t=[];for(let n=st.a8;n<=st.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Wt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(R1.indexOf(e.toLowerCase())===-1||!(n in st))return!1;const s=st[n];if(e==kt&&!(this._kings[t]==qt||this._kings[t]==s))return!1;const r=this._board[s];return r&&r.type===kt&&(this._kings[r.color]=qt),this._set(s,{type:e,color:t}),e===kt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(st[e]),t&&t.type===kt&&(this._kings[t.color]=qt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const e=this._board[st.e1]?.type===kt&&this._board[st.e1]?.color===Zt,t=this._board[st.e8]?.type===kt&&this._board[st.e8]?.color===pn;(!e||this._board[st.a1]?.type!==br||this._board[st.a1]?.color!==Zt)&&(this._castling.w&=-65),(!e||this._board[st.h1]?.type!==br||this._board[st.h1]?.color!==Zt)&&(this._castling.w&=-33),(!t||this._board[st.a8]?.type!==br||this._board[st.a8]?.color!==pn)&&(this._castling.b&=-65),(!t||this._board[st.h8]?.type!==br||this._board[st.h8]?.color!==pn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===qt)return;const e=this._epSquare+(this._turn===Zt?-16:16),t=this._epSquare+(this._turn===Zt?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==gr(this._turn)||this._board[t]?.type!==Ut){this._hash^=this._epKey(),this._epSquare=qt;return}const s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Ut;n.some(s)||(this._hash^=this._epKey(),this._epSquare=qt)}_attacked(e,t,n){const s=[];for(let r=st.a8;r<=st.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const a=this._board[r],o=r-t;if(o===0)continue;const l=o+119;if(T1[l]&C1[a.type]){if(a.type===Ut){if(o>0&&a.color===Zt||o<=0&&a.color===pn)if(n)s.push(Wt(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(n){s.push(Wt(r));continue}else return!0;const c=A1[l];let h=r+c,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(n){s.push(Wt(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,st[e],!0):this._attacked(this._turn,st[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(gr(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,st[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,s=0;for(let r=st.a8;r<=st.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}const a=this._board[r];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===eo&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[eo]===1||e[Gc]===1))return!0;if(n===e[eo]+2){let r=0;const a=t.length;for(let o=0;o<a;o++)r+=t[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const s=this._moves({square:t,piece:n});return e?s.map(r=>new za(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){const s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),a=[],o=this._turn,l=gr(o);let c=st.a8,h=st.h1,u=!1;if(s)if(s in st)c=h=st[s],u=!0;else return[];for(let f=c;f<=h;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;const{type:p}=this._board[f];let _;if(p===Ut){if(r&&r!==p)continue;_=f+El[o][0],this._board[_]||(vi(a,o,f,_,Ut),_=f+El[o][1],D1[o]===Vi(f)&&!this._board[_]&&vi(a,o,f,_,Ut,void 0,rt.BIG_PAWN));for(let g=2;g<4;g++)_=f+El[o][g],!(_&136)&&(this._board[_]?.color===l?vi(a,o,f,_,Ut,this._board[_].type,rt.CAPTURE):_===this._epSquare&&vi(a,o,f,_,Ut,Ut,rt.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let g=0,m=rd[p].length;g<m;g++){const S=rd[p][g];for(_=f;_+=S,!(_&136);){if(!this._board[_])vi(a,o,f,_,p);else{if(this._board[_].color===o)break;vi(a,o,f,_,p,this._board[_].type,rt.CAPTURE);break}if(p===Gc||p===kt)break}}}}if((r===void 0||r===kt)&&(!u||h===this._kings[o])){if(this._castling[o]&rt.KSIDE_CASTLE){const f=this._kings[o],p=f+2;!this._board[f+1]&&!this._board[p]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f+1)&&!this._attacked(l,p)&&vi(a,o,this._kings[o],p,kt,void 0,rt.KSIDE_CASTLE)}if(this._castling[o]&rt.QSIDE_CASTLE){const f=this._kings[o],p=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f-1)&&!this._attacked(l,p)&&vi(a,o,this._kings[o],p,kt,void 0,rt.QSIDE_CASTLE)}}if(!e||this._kings[o]===-1)return a;const d=[];for(let f=0,p=a.length;f<p;f++)this._makeMove(a[f]),this._isKingAttacked(o)||d.push(a[f]),this._undoMove();return d}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Tl,t);else if(typeof e=="object"){const r=this._moves();for(let a=0,o=r.length;a<o;a++)if(e.from===Wt(r[a].from)&&e.to===Wt(r[a].to)&&(!("promotion"in r[a])||e.promotion===r[a].promotion)){n=r[a];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&rt.NULL_MOVE)throw new Error("Null move not allowed when in check");const s=new za(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){const t=this._turn,n=gr(t);if(this._push(e),e.flags&rt.NULL_MOVE){t===pn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=qt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&rt.EP_CAPTURE&&(this._turn===pn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===kt){if(this._kings[t]=e.to,e.flags&rt.KSIDE_CASTLE){const s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&rt.QSIDE_CASTLE){const s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=gi[t].length;s<r;s++)if(e.from===gi[t][s].square&&this._castling[t]&gi[t][s].flag){this._castling[t]^=gi[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=gi[n].length;s<r;s++)if(e.to===gi[n][s].square&&this._castling[n]&gi[n][s].flag){this._castling[n]^=gi[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&rt.BIG_PAWN){let s;t===pn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Ut&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Ut&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=qt}else this._epSquare=qt;e.piece===Ut?this._halfMoves=0:e.flags&(rt.CAPTURE|rt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===pn&&this._moveNumber++,this._turn=n,this._hash^=Ml}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new za(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Ml;const n=this._turn,s=gr(n);if(t.flags&rt.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&rt.EP_CAPTURE){let r;n===pn?r=t.to-16:r=t.to+16,this._set(r,{type:Ut,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(rt.KSIDE_CASTLE|rt.QSIDE_CASTLE)){let r,a;t.flags&rt.KSIDE_CASTLE?(r=t.to+1,a=t.to-1):(r=t.to-2,a=t.to+1),this._movePiece(a,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let s=!1;for(const d in this._header)this._header[d]&&n.push(`[${d} "${this._header[d]}"]`+e),s=!0;s&&this._history.length&&n.push(e);const r=d=>{const f=this._comments[this.fen()];if(typeof f<"u"){const p=d.length>0?" ":"";d=`${d}${p}{${f}}`}return d},a=[];for(;this._history.length>0;)a.push(this._undoMove());const o=[];let l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);const d=a.pop();if(!d)break;if(!this._history.length&&d.color==="b"){const f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else d.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(d,this._moves({legal:!0})),this._makeMove(d)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),t===0)return n.join("")+o.join(" ");const c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(d,f){for(const p of f.split(" "))if(p){if(d+p.length>t){for(;c();)d--;n.push(e),d=0}n.push(p),d+=p.length,n.push(" "),d++}return c()&&d--,d};let u=0;for(let d=0;d<o.length;d++){if(u+o[d].length>t&&o[d].includes("{")){u=h(u,o[d]);continue}u+o[d].length>t&&d!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):d!==0&&(n.push(" "),u++),n.push(o[d]),u+=o[d].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Vc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Vc[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const s=y1(e);this.reset();const r=s.headers;let a="";for(const c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){const c=this._moveFromSan(o.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}const l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&rt.KSIDE_CASTLE)n="O-O";else if(e.flags&rt.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&rt.NULL_MOVE)return Tl;if(e.piece!==Ut){const s=O1(e,t);n+=e.piece.toUpperCase()+s}e.flags&(rt.CAPTURE|rt.EP_CAPTURE)&&(e.piece===Ut&&(n+=Wt(e.from)[0]),n+="x"),n+=Wt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Al(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Tl)return{color:this._turn,from:0,to:0,piece:"k",flags:rt.NULL_MOVE};let s=od(n),r=this._moves({legal:!0,piece:s});for(let d=0,f=r.length;d<f;d++)if(n===Al(this._moveToSan(r[d],r)))return r[d];if(t)return null;let a,o,l,c,h,u=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(u=!0)):(o=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(u=!0))),s=od(n),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let d=0,f=r.length;d<f;d++)if(l){if((!a||a.toLowerCase()==r[d].piece)&&st[l]==r[d].from&&st[c]==r[d].to&&(!h||h.toLowerCase()==r[d].promotion))return r[d];if(u){const p=Wt(r[d].from);if((!a||a.toLowerCase()==r[d].piece)&&st[c]==r[d].to&&(l==p[0]||l==p[1])&&(!h||h.toLowerCase()==r[d].promotion))return r[d]}}else if(n===Al(this._moveToSan(r[d],r)).replace("x",""))return r[d];return null}ascii(){let e=`   +------------------------+
`;for(let t=st.a8;t<=st.h1;t++){if(Yr(t)===0&&(e+=" "+"87654321"[Vi(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===Zt?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const s=this._turn;for(let r=0,a=t.length;r<a;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=st.a8;n<=st.h1;n++)this._board[n]==null?t.push(null):t.push({square:Wt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in st){const t=st[e];return(Vi(t)+Yr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const s=t.pop();if(!s)break;e?n.push(new za(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const s of[kt,_i])t[s]!==void 0&&(t[s]?this._castling[e]|=Ha[s]:this._castling[e]&=~Ha[s]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[kt]===void 0||t[kt]===n[kt])&&(t[_i]===void 0||t[_i]===n[_i])}getCastlingRights(e){return{[kt]:(this._castling[e]&Ha[kt])!==0,[_i]:(this._castling[e]&Ha[_i])!==0}}moveNumber(){return this._moveNumber}}function k1({root:i,limbs:e,gear:t,color:n,explorer:s=!1}){if(!Object.keys(t).length)return()=>{};const r=new Set,a=new Map,o=b=>(r.add(b),b),l=o(new Et(1,1,1)),c=o(new Nt(1,16,12)),h=o(new Tt(1,1,1,12)),u=o(new Bn(1,1,6));function d(b,w=!1){const M=b+w;return a.has(M)||a.set(M,new at({color:b,roughness:w?.3:.8,metalness:w?.65:0})),a.get(M)}function f(b,w,M,E,v,y=!1){const C=new nt(w,d(v,y));return C.position.set(...M),C.scale.set(...E),C.castShadow=C.receiveShadow=!0,b.add(C),C}const p=(b,w,M,E,v=!1)=>f(b,l,w,M,E,v);function _(b,w,M,E){const v=new yt;return v.name=w,v.userData.gearSlot=M,v.position.set(...E),b.add(v),v}const g="#d7b66d",m="#614733",S="#d9e5e9",T=t.weapon||t.tool;if(T){const b=T,w=b.replace(/^(wooden|stone|metal|crystal)-/,""),M=_(e[3],`Crafted ${b}`,t.weapon?"weapon":"tool",s?[.03,-.512,-.063]:[.07,-.43,-.1]),E=n(t.weapon?"weapon":"tool");M.rotation.set(s?-.1:-.5,0,s?-.06:-.18),(w==="sword"||b==="sword"||w==="dagger")&&(M.rotation.y=Math.PI/2,M.userData.gripBase=M.rotation.clone(),i.userData.weapon=M);const y=b.startsWith("metal-")||b==="sword",C=b.startsWith("wooden-"),L=b.startsWith("crystal-"),P=C?"#8c5f37":L?"#8fb6b0":y?"#6a7277":"#777875",F=C?"#8c5f37":L?"#a9f4e6":y?"#c5d1d4":"#989d9c";if(w==="sword"||b==="sword"){const N=new Ar([[-.065,.12],[-.075,.72],[0,.91],[.075,.72],[.065,.12]].map(R=>new Ee(...R)));N.closePath();const O=o(new As(N,{depth:.035,bevelEnabled:!0,bevelThickness:.009,bevelSize:.009,bevelSegments:1,steps:1}));f(M,O,[0,0,-.018],[1,1,1],E,!0),p(M,[0,.44,-.029],[.018,.58,.012],S,!0);const z=p(M,[0,.105,0],[.32,.045,.075],g,!0);z.rotation.z=.06,f(M,h,[0,-.015,0],[.035,.19,.035],m);for(let R=0;R<5;R++)p(M,[0,-.085+R*.034,-.033],[.055,.012,.012],"#a48663");f(M,c,[0,-.13,0],[.055,.05,.045],g,!0)}else if(w==="bow"||b==="bow"){s&&M.position.add(new B(-.057,-.445,.003));for(const[N,O]of[[.76,-.26],[.14,.26]]){const z=p(M,[.1,N,0],[.055,.66,.06],F,!0);z.rotation.z=O}p(M,[.03,.45,0],[.075,.3,.08],E),p(M,[.03,.45,-.048],[.05,.17,.02],m),p(M,[.185,.45,0],[.012,1.24,.012],S);for(const N of[1.06,-.16])f(M,c,[.185,N,0],[.026,.026,.018],g,!0)}else if(w==="lantern"||b==="lantern"){const N=p(M,[0,.52,0],[.16,.34,.16],E);N.material=d(E),N.material.emissive.set(E),N.material.emissiveIntensity=.65,p(M,[0,.32,0],[.19,.05,.19],g,!0);for(const[O,z]of[[-1,0],[1,0],[0,-1],[0,1]])p(M,[O*.085,.52,z*.085],[.02,.36,.02],g,!0);p(M,[0,.72,0],[.19,.05,.19],g,!0),f(M,u,[0,.79,0],[.11,.14,.11],g,!0),p(M,[0,.87,0],[.018,.08,.018],g,!0),f(M,o(new Bs(.076,.012,6,16,Math.PI)),[0,.92,0],[1,1,1],g,!0)}else if(w==="dagger"){const N=new Ar([[-.05,.08],[-.06,.44],[0,.6],[.06,.44],[.05,.08]].map(z=>new Ee(...z)));N.closePath();const O=o(new As(N,{depth:.03,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1,steps:1}));f(M,O,[0,0,-.016],[1,1,1],F,!0),p(M,[0,.34,-.026],[.014,.36,.01],S,!0),p(M,[0,.055,0],[.22,.035,.06],g,!0),f(M,h,[0,-.02,0],[.032,.16,.032],m),f(M,c,[0,-.11,0],[.05,.045,.04],E,!0)}else if(["staff","hammer","pickaxe","spade","fishing-rod","axe","spear"].includes(w)||b==="staff"){const N=w==="staff"||b==="staff",O=w==="hammer",z=w==="pickaxe",R=w==="spade",G=w==="fishing-rod",ie=w==="axe",U=w==="spear";f(M,h,[0,.12,0],[G?.018:.027,1.35,G?.018:.027],P);for(const te of[-.1,.05,.2])f(M,h,[0,te,0],[.035,.045,.035],g,!0);if(p(M,[0,.6,0],[.06,.09,.06],E,!0),N){const te=o(new Bs(.13,.022,8,20));f(M,te,[0,.88,0],[1,1,1],g,!0);const de=f(M,u,[0,.88,0],[.09,.27,.09],E,!0);de.material=d(E,!0),de.material.emissive.set(E),de.material.emissiveIntensity=.45;const ne=f(M,u,[0,.72,0],[.07,.15,.07],E,!0);ne.rotation.z=Math.PI;for(const ge of[-1,1]){const se=p(M,[ge*.105,.8,0],[.025,.21,.035],g,!0);se.rotation.z=ge*-.35}}else if(O)p(M,[0,.9,0],[.43,.17,.2],F,!0),p(M,[0,.9,-.012],[.12,.2,.22],F,!0);else if(z){const te=f(M,h,[0,.92,0],[.035,.49,.035],F,!0);te.rotation.z=Math.PI/2;for(const de of[-1,1]){const ne=f(M,u,[de*.24,.92,0],[.055,.22,.07],F,!0);ne.rotation.z=de===1?Math.PI/2:-Math.PI/2}}else if(R)f(M,l,[0,.88,0],[.24,.31,.08],F,!0),f(M,u,[0,.68,0],[.12,.17,.08],F,!0).rotation.z=Math.PI;else if(G){const te=f(M,h,[.13,.93,0],[.008,.64,.008],S);te.rotation.z=-.48,f(M,c,[.28,.63,0],[.045,.045,.045],E)}else if(ie){p(M,[0,.7,0],[.095,.32,.15],g,!0),p(M,[.125,.7,0],[.19,.21,.11],F,!0),p(M,[.225,.7,0],[.12,.3,.06],F,!0),p(M,[.288,.7,0],[.03,.27,.045],S,!0);const te=f(M,u,[-.02,.7,0],[.045,.1,.1],F,!0);te.rotation.z=Math.PI/2,p(M,[0,.42,0],[.05,.22,.05],m)}else if(U){f(M,u,[0,.93,0],[.075,.34,.05],F,!0),p(M,[0,.76,0],[.09,.055,.09],g,!0),p(M,[0,.91,-.036],[.012,.2,.01],S,!0);for(let te=0;te<3;te++)p(M,[0,.16+te*.06,0],[.055,.025,.055],m)}else f(M,h,[0,.81,0],[.045,.14,.045],g,!0),f(M,u,[0,1.02,0],[.075,.32,.045],E,!0),p(M,[0,.96,-.041],[.014,.17,.012],S,!0);f(M,h,[0,-.57,0],[.035,.09,.035],g,!0)}}if(t.shield&&(t.shield==="shield"||t.shield.endsWith("-shield"))){const b=_(e[1],`Crafted ${t.shield}`,"shield",[-.13,-.34,-.16]);b.rotation.y=-.16;const w=new Ar([[-.27,.3],[.27,.3],[.25,-.08],[0,-.4],[-.25,-.08]].map(E=>new Ee(...E)));w.closePath();const M=o(new As(w,{depth:.055,bevelEnabled:!0,bevelThickness:.012,bevelSize:.025,bevelSegments:2,steps:1}));f(b,M,[0,0,-.04],[1,1,1],n("shield"));for(const E of[-.15,-.05,.05,.15])p(b,[E,.065,-.057],[.009,.44,.012],m);p(b,[0,.08,-.075],[.48,.035,.025],g,!0),p(b,[0,-.03,-.078],[.035,.56,.025],g,!0),f(b,c,[0,.08,-.095],[.075,.075,.045],S,!0);for(const E of[-1,1])for(const v of[.23,-.03])f(b,c,[E*.2,v,-.065],[.018,.018,.014],g,!0)}if(t.head==="iron-helm"){const b=_(i,"Crafted iron helm","head",[0,0,0]),w=n("head");f(b,c,[0,.1,.02],[.31,.26,.31],w,!0),f(b,h,[0,-.01,.02],[.315,.05,.315],w,!0),p(b,[0,-.04,-.27],[.055,.2,.06],w,!0);for(const M of[-1,1])f(b,c,[M*.235,.04,.06],[.075,.11,.19],w,!0);for(const[M,E]of[[-.19,.17],[.19,.17],[0,.3]])f(b,c,[M,E,-.19],[.022,.022,.012],g,!0)}if(t.head==="hood"){const b=_(i,"Crafted trail hood","head",[0,0,0]),w=n("head");f(b,c,[0,.08,.06],[.28,.21,.25],w);for(const M of[-1,1])f(b,c,[M*.22,-.08,.02],[.075,.24,.18],w);f(b,c,[0,-.31,.04],[.32,.075,.24],w);for(const M of[-1,1])p(b,[M*.08,-.38,-.19],[.015,.13,.015],g)}if(t.chest==="coat"){const b=_(i,"Crafted ranger coat","chest",[0,0,0]);for(const w of[-1,1]){const M=p(b,[w*.1,-.47,-.195],[.1,.22,.035],m);M.rotation.z=w*-.32,p(b,[w*.18,-.83,-.13],[.17,.12,.045],n("chest"))}for(const w of[-.58,-.69,-.8])f(b,c,[0,w,-.213],[.018,.018,.012],g,!0)}if(t.legs==="trousers")for(const b of[0,2]){const w=_(e[b],"Crafted trouser knee","legs",[0,-.29,-.12]);f(w,c,[0,0,0],[.105,.12,.035],n("legs")),p(w,[0,-.09,-.025],[.13,.018,.012],m)}if(t.feet==="boots")for(const b of[0,2]){const w=_(e[b],"Crafted explorer boot","feet",[0,0,0]),M=n("feet");f(w,c,[0,-.48,0],[.14,.15,.16],M),f(w,c,[0,-.58,-.07],[.15,.085,.22],M),p(w,[0,-.64,-.055],[.29,.045,.39],"#27393b");for(const E of[-.42,-.47,-.52])p(w,[0,E,-.158],[.13,.018,.025],g)}if(t.back==="travel-cloak"){const b=_(i,"Crafted travel cloak","back",[0,0,0]),w=n("back");f(b,u,[0,-.62,.28],[.46,.6,.28],w),f(b,c,[0,-.36,.22],[.33,.16,.16],w),p(b,[0,-.35,.3],[.2,.055,.04],g,!0);for(const M of[-1,1])f(b,c,[M*.145,-.35,.3],[.035,.035,.02],g,!0)}if(t.back==="pack"){const b=_(i,"Crafted expedition pack details","back",[0,0,0]),w=f(b,h,[0,-.32,.3],[.09,.48,.09],n("back"));w.rotation.z=Math.PI/2;for(const M of[-1,1])p(b,[M*.15,-.32,.39],[.035,.16,.025],m);p(b,[0,-.53,.43],[.08,.065,.025],g,!0)}if(t.head==="sun-hat"){const b=_(i,"Crafted straw sun hat","head",[0,0,0]),w=n("head");f(b,h,[0,.2,.01],[.4,.035,.4],w),f(b,h,[0,.3,.01],[.21,.19,.21],w),f(b,h,[0,.39,.01],[.215,.025,.215],n("back")||m),p(b,[0,.28,-.19],[.2,.045,.03],"#8c5f37")}if(t.chest==="work-apron"){const b=_(i,"Crafted workshop apron","chest",[0,0,0]),w=n("chest");p(b,[0,-.66,-.196],[.4,.52,.03],w),p(b,[0,-.5,-.214],[.26,.2,.025],w),p(b,[0,-.55,-.208],[.23,.05,.04],m),p(b,[0,-.82,-.222],[.26,.14,.025],m);for(const M of[-1,1])p(b,[M*.125,-.4,.1],[.035,.34,.02],w)}if(t.feet==="wellies")for(const b of[0,2]){const w=_(e[b],"Crafted wellies","feet",[0,0,0]),M=n("feet");f(w,h,[0,-.46,0],[.155,.3,.16],M),p(w,[0,-.63,-.05],[.3,.1,.4],M),p(w,[0,-.675,-.05],[.305,.02,.405],"#253438"),p(w,[0,-.31,0],[.16,.03,.17],"#e8e3cf")}if(t.back==="rain-cloak"){const b=_(i,"Crafted rain cloak","back",[0,0,0]),w=n("back");f(b,u,[0,-.6,.26],[.42,.72,.3],w),f(b,c,[0,-.3,.18],[.3,.2,.16],w),p(b,[0,-.305,.28],[.19,.05,.03],g,!0),p(b,[0,-.86,.3],[.44,.05,.03],n("back"))}const x=b=>b.split("-")[0];if(t.head&&t.head!=="iron-helm"&&t.head!=="hood"&&t.head!=="sun-hat"&&t.head.endsWith("-helm")){const b=t.head,w=n("head"),M=x(b)!=="leather",E=_(i,`Crafted ${b}`,"head",[0,0,0]);f(E,c,[0,.1,.02],[.3,.25,.3],w,M),f(E,h,[0,-.005,.02],[.305,.06,.305],w,M),p(E,[0,-.05,-.255],[.06,.19,.06],w,M);for(const v of[-1,1])f(E,c,[v*.24,.02,.06],[.07,.12,.17],w,M);if(x(b)==="crystal")for(const[v,y,C,L]of[[0,.34,-.02,.075],[0,.28,-.2,.05],[-.17,.24,-.12,.045],[.17,.24,-.12,.045]]){const P=f(E,u,[v,y,C],[L,L*2.1,L],w,!0);P.material=d(w,!0),P.material.emissive.set(w),P.material.emissiveIntensity=.5}else if(x(b)==="iron"){const v=p(E,[0,.36,.02],[.035,.16,.22],g,!0);v.rotation.x=-.2;for(const y of[-1,1])f(E,c,[y*.22,-.08,-.1],[.028,.028,.02],g,!0)}else for(const v of[-1,1])p(E,[v*.2,.02,-.02],[.04,.24,.04],m)}if(t.chest&&t.chest.endsWith("-cuirass")){const b=t.chest,w=n("chest"),M=x(b)!=="leather",E=_(i,`Crafted ${b}`,"chest",[0,0,0]);p(E,[0,-.62,-.186],[.52,.42,.055],w,M),p(E,[0,-.62,.186],[.5,.4,.05],w,M);for(const v of[-1,1]){const y=f(E,c,[v*.3,-.36,.01],[.14,.11,.19],w,M);y.rotation.z=v*.22,p(E,[v*.235,-.52,-.1],[.1,.3,.16],w,M)}if(p(E,[0,-.82,0],[.5,.08,.36],m),p(E,[0,-.82,-.19],[.13,.07,.03],g,!0),x(b)==="crystal"){const v=p(E,[0,-.58,-.215],[.1,.14,.04],w,!0);v.material=d(w,!0),v.material.emissive.set(w),v.material.emissiveIntensity=.55;for(const y of[-1,1])p(E,[y*.16,-.58,-.207],[.03,.22,.03],w,!0)}else if(x(b)==="iron")for(const v of[-.46,-.62,-.78])p(E,[0,v,-.216],[.44,.02,.025],"#8b989e",!0);else for(const v of[-1,1])p(E,[v*.17,-.6,-.212],[.035,.34,.02],m)}if(t.legs&&t.legs.endsWith("-greaves"))for(const b of[0,2]){const w=t.legs,M=n("legs"),E=x(w)!=="leather",v=_(e[b],`Crafted ${w}`,"legs",[0,0,0]);if(p(v,[0,-.22,-.145],[.24,.34,.05],M,E),p(v,[0,-.05,-.02],[.27,.1,.31],M,E),x(w)==="crystal")for(const y of[-.18,-.32])p(v,[0,y,-.175],[.16,.03,.03],M,!0);else x(w)==="iron"?p(v,[0,-.38,-.155],[.2,.04,.03],g,!0):p(v,[0,-.12,-.175],[.18,.035,.02],m)}if(t.feet&&t.feet.endsWith("-boots")&&t.feet!=="boots")for(const b of[0,2]){const w=t.feet,M=n("feet"),E=x(w)!=="leather",v=_(e[b],`Crafted ${w}`,"feet",[0,0,0]);if(f(v,c,[0,-.5,0],[.145,.16,.16],M,E),p(v,[0,-.615,-.05],[.3,.11,.4],M,E),p(v,[0,-.675,-.05],[.305,.025,.405],"#253438",!1),x(w)==="crystal")for(const y of[-.44,-.52])p(v,[0,y,-.16],[.16,.025,.025],M,!0);else p(v,[0,-.42,-.155],[.19,.03,.025],g,!0)}return()=>{for(const b of r)b.dispose();for(const b of a.values())b.dispose()}}function Jf(i){for(const t of[...i.children])t.isGroup&&Jf(t);const e=new Map;for(const t of[...i.children])if(t.isMesh){t.updateMatrix();const n=t.geometry.clone().applyMatrix4(t.matrix);e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(n),i.remove(t)}for(const[t,n]of e){const s=db(n);for(const a of n)a.dispose();const r=new nt(s,t);r.castShadow=r.receiveShadow=!0,r.userData.animalGeometry=!0,i.add(r)}}const F1=["head","chest","legs","feet","weapon","tool","shield","back"],Zf=[],B1=[["wooden","Wood","#9c7042",{4:3}],["stone","Stone","#a7aaa4",{2:3,4:1}],["metal","Metal","#c2d1d6",{19:2,11:1,4:1}],["crystal","Crystal","#93f2e0",{27:2,26:2}]],z1=[["sword","weapon"],["dagger","weapon"],["shield","shield"],["staff","weapon"],["hammer","weapon"],["axe","tool"],["pickaxe","tool"],["fishing-rod","tool"],["spade","tool"]];for(const[i,e,t,n]of B1)for(const[s,r]of z1)Zf.push({id:`${i}-${s}`,name:`${e} ${s.replace("-"," ").replace(/^./,a=>a.toUpperCase())}`,slot:r,color:t,cost:{...n}});const H1={leather:{label:"Leather",color:"#8a5f3d",cost:{5:6,4:3}},iron:{label:"Iron",color:"#b9c6cc",cost:{19:4,11:2}},crystal:{label:"Crystal",color:"#8ff0dd",cost:{27:3,26:2}}},G1=[["helm","Helm","head"],["cuirass","Cuirass","chest"],["greaves","Greaves","legs"],["boots","Boots","feet"]],V1=Object.entries(H1).flatMap(([i,e])=>G1.map(([t,n,s])=>({id:`${i}-${t}`,name:`${e.label} ${n}`,slot:s,color:e.color,cost:{...e.cost}}))),vu=[{id:"sun-hat",name:"Straw sun hat",slot:"head",color:"#e8cf92",cost:{5:3,3:2}},{id:"work-apron",name:"Workshop apron",slot:"chest",color:"#a9713f",cost:{5:4,11:1}},{id:"wellies",name:"Garden wellies",slot:"feet",color:"#6f9a58",cost:{5:3,4:2}},{id:"rain-cloak",name:"Rain cloak",slot:"back",color:"#547c8a",cost:{5:5,26:1}},{id:"hood",name:"Trail hood",slot:"head",color:"#527a68",cost:{5:4,4:2}},{id:"coat",name:"Ranger coat",slot:"chest",color:"#487863",cost:{5:8,4:2}},{id:"trousers",name:"Field trousers",slot:"legs",color:"#6c5876",cost:{5:6}},{id:"boots",name:"Explorer boots",slot:"feet",color:"#805c3c",cost:{4:4,5:2}},{id:"sword",name:"Steel sword",slot:"weapon",color:"#c4d6dc",cost:{19:3,4:2}},{id:"spear",name:"Trail spear",slot:"weapon",color:"#d8b56c",cost:{4:4,2:2}},{id:"staff",name:"Crystal staff",slot:"weapon",color:"#75daca",cost:{4:4,8:2,12:1}},{id:"shield",name:"Oak shield",slot:"shield",color:"#a77b49",cost:{4:6,19:1}},{id:"pack",name:"Expedition pack",slot:"back",color:"#a7784a",cost:{5:6,4:3}},{id:"bow",name:"Hunting bow",slot:"weapon",color:"#a97a46",cost:{4:3,2:1}},{id:"lantern",name:"Copper lantern",slot:"tool",color:"#f4cf86",cost:{11:2,8:1}},{id:"iron-helm",name:"Iron helm",slot:"head",color:"#b9c6cc",cost:{19:3,11:1}},{id:"travel-cloak",name:"Travel cloak",slot:"back",color:"#4b6d7a",cost:{5:6,4:2}},...V1,...Zf];function W1(i={}){const e={};for(const t of F1)vu.some(n=>n.id===i?.[t]&&n.slot===t)&&(e[t]=i[t]);return e}function $1(i={}){const e={};for(const t of vu)/^#[0-9a-f]{6}$/i.test(i?.[t.id]||"")&&(e[t.id]=i[t.id].toLowerCase());return e}const X1={auto:"Automatic",short:"Short",swept:"Swept",bob:"Bob",ponytail:"Ponytail",bun:"Bun",buzz:"Buzz cut",curly:"Curly",long:"Long layers",braids:"Twin braids"},q1={trail:"Trail jacket",town:"Town jacket",hoodie:"Hoodie",tee:"Short-sleeve T-shirt",vest:"Utility vest",armor:"Scout armor"},j1={pants:"Trousers",cargo:"Cargo trousers",shorts:"Shorts",skirt:"Skirt",dress:"Dress"},K1={curly:"Short curls",swept:"Side-swept",none:"No hair"},Y1={none:"No cap",red:"Backward red cap"},J1={avatar:"charcoal",avatarHair:"curly",avatarCap:"none",outfitTop:"#ffffff",outfitBottom:"#ffffff",gender:"male",skin:"#b98b69",hair:"#402c24",shirt:"#c96b48",pants:"#345b60",outfit:"cargo",accessory:"none",hairstyle:"auto",jacket:"hoodie"};function Z1(i={}){const e={...J1};["charcoal","classic"].includes(i?.avatar)&&(e.avatar=i.avatar);for(const[t,n]of[["avatarHair",K1],["avatarCap",Y1]])typeof i?.[t]=="string"&&Object.hasOwn(n,i[t])&&(e[t]=i[t]);["female","male"].includes(i?.gender)&&(e.gender=i.gender);for(const t of["skin","hair","shirt","pants","outfitTop","outfitBottom"])/^#[0-9a-f]{6}$/i.test(i?.[t]||"")&&(e[t]=i[t]);return typeof i?.outfit=="string"&&Object.hasOwn(j1,i?.outfit)&&(e.outfit=i.outfit),["none","hat","glasses","backpack"].includes(i?.accessory)&&(e.accessory=i.accessory),typeof i?.hairstyle=="string"&&Object.hasOwn(X1,i?.hairstyle)&&(e.hairstyle=i.hairstyle),typeof i?.jacket=="string"&&Object.hasOwn(q1,i?.jacket)&&(e.jacket=i.jacket),i?.gearColors&&(e.gearColors=$1(i.gearColors)),i?.gear&&(e.gear=W1(i.gear)),e}const Q1=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Un=(i,e)=>new Ye(i).lerp(new Ye(0),e).getHex(),Ga=(i,e)=>new Ye(i).lerp(new Ye(16777215),e).getHex();function eS(i,{sphereSegments:e=16,sphereRings:t=12,explorer:n=!1,apron:s=!1}={}){const r=Z1(i),a=r.gender==="female",o=a&&["dress","skirt"].includes(r.outfit)?r.outfit:"pants",l=Q1(`${r.skin}|${r.hair}`),c=r.outfit==="shorts",h=r.outfit==="cargo",u=r.gear||{},d=q=>vu.find(V=>V.id===u[q]),f=q=>r.gearColors?.[u[q]]||d(q)?.color;d("chest")&&(r.shirt=f("chest")),d("legs")&&(r.pants=f("legs"));const p=a?["bob","ponytail","bun","swept"]:["short","swept","ponytail","bun"],_=n?"swept":r.hairstyle==="auto"?p[Math.floor(l*p.length)]:r.hairstyle,g=["#5b3a26","#3f6d8f","#4f7a4a","#6b5a3a","#32475f"],m=n?"#603820":g[Math.floor(l*977)%g.length],S=new yt;S.name="JesseWorld wayfinder";const T=Math.max(8,e),x=Math.max(6,t),b=new Nt(1,T,x),w=new Nt(1,T,x);{const q=w.attributes.position;for(let V=0;V<q.count;V++){const pe=q.getY(V);if(pe>=0)continue;const Ue=Math.min(1,-pe);q.setX(V,q.getX(V)*(1-Ue*.18)),q.setZ(V,q.getZ(V)*(1-Ue*.04))}w.computeVertexNormals()}const M=new Nt(1,T,x,0,Math.PI*2,0,Math.PI*.5),E=new Et(1,1,1),v=new Tt(1,1,1,Math.max(8,Math.round(T*.75)),1),y=new Tt(.82,1,1,Math.max(8,Math.round(T*.75)),1),C=new Tt(.62,1,1,Math.max(10,Math.round(T*.8)),1),L=new Bn(1,1,Math.max(6,Math.round(T*.5))),P=new xo([new Ee(.98,0),new Ee(.96,.1),new Ee(.88,.3),new Ee(.95,.5),new Ee(1,.72),new Ee(.99,.86),new Ee(.82,1)],Math.max(10,Math.round(T*.9))),F=new Tt(1,.8,1,Math.max(8,Math.round(T*.75)),1),N=new Tt(.95,.7,1,Math.max(8,Math.round(T*.75)),1),O=new Tt(1,.84,1,Math.max(8,Math.round(T*.75)),1),z=new Tt(.9,.68,1,Math.max(8,Math.round(T*.75)),1),R=[b,w,M,E,v,y,C,L,P,F,N,O,z],G=new Map,ie=(q,V="cloth")=>{const pe=`${q}|${V}`;if(G.has(pe))return G.get(pe);const Ue=V==="metal"?.34:V==="skin"?.68:V==="hair"?.78:V==="shoe"?.52:V==="glass"?.08:.82,He=V==="metal"?.58:V==="glass"?.18:0,Ne=V==="glass"?{transparent:!0,opacity:.26,depthWrite:!1}:{},Qe=new at({color:q,roughness:Ue,metalness:He,...Ne});return G.set(pe,Qe),Qe};function U(q,V,pe,Ue,He,Ne=null,Qe="cloth"){const H=new nt(V,ie(pe,Qe));return H.position.set(...Ue),H.scale.set(...He),Ne&&H.rotation.set(...Ne),H.castShadow=!0,q.add(H),H}const te=r.skin,de=r.hair,ne=r.shirt,ge=r.pants,se=Un(te,.13);Ga(te,.12);const le=Un(de,.2),fe=Ga(de,.18),Te=Un(ne,.2),Se=Ga(ne,.18),ve=Un(ge,.24),be="#4b3a2c",k="#6b523c",J="#f2dfb5",oe="#d7b66d",re=r.jacket==="trail"?"#563620":"#2d3a3e",ae="#1b262a",_e=n?"trail":r.jacket,me=_e==="trail",we=_e==="hoodie",Ke=_e==="tee",Ge=_e==="vest",D=_e==="armor",A=me||_e==="town",$=a?.228:.275,K=a?.17:.2;if(U(S,P,ne,[0,-.95,0],[$,.55,K]),U(S,b,ne,[0,-.415,0],[$*.96,.09,K*.94]),A){U(S,b,Te,[0,-.845,0],[$*.83,.05,K*.86]),U(S,E,Te,[0,-.66,-K*.94],[.016,.44,.012]),U(S,v,J,[0,-.365,0],[.105,.05,.095]),me&&U(S,E,Te,[0,-.605,-K*1.005],[.157,.36,.023]);for(const V of[-1,1]){const pe=me?U(S,E,J,[V*.075,-.501,-K*1.09],[.065,.212,.014],[0,0,V*-.34]):U(S,E,Se,[V*.072,-.5,-K*.99],[.06,.21,.022],[0,0,V*.26]);pe.castShadow=!1,U(S,E,Te,[V*.135,-.73,-K*.99],[.09,.1,.025],[0,0,V*.05]),U(S,E,J,[V*.135,-.685,-K*1.06],[.092,.018,.02])}for(let V=0;V<3;V++)U(S,b,oe,[me?.063:0,-.55-V*.1,-K*(me?1.13:1.02)],[.016,.016,.012],null,"metal");U(S,v,be,[0,-.945,0],[$*1.02,.06,K*1.03]),U(S,E,oe,[0,-.945,-K*1.05],[.055,.045,.018],null,"metal"),U(S,E,Te,[0,-.975,0],[$*.97,.028,K*.98]);const q=U(S,E,oe,[.155,-.585,-K*1.02],[.05,.05,.014],[0,0,Math.PI/4],"metal");q.castShadow=!1,U(S,E,"#7a5a2f",[.155,-.585,-K*1.08],[.026,.026,.006],[0,0,Math.PI/4],"metal")}else{if(U(S,v,Te,[0,-.378,0],[.108,.043,.098]),U(S,v,Te,[0,-.94,0],[$,.055,K]),we){U(S,b,Te,[0,-.39,.104],[.16,.115,.13]),U(S,b,ne,[0,-.42,.141],[.147,.1,.11]),U(S,b,Te,[0,-.79,-K*.9],[.15,.087,.035]);for(const q of[-1,1])U(S,E,J,[q*.052,-.5,-K],[.014,.17,.018],[0,0,q*.13])}if(Ke&&U(S,E,Se,[0,-.6,-K*.93],[.28,.06,.025]),Ge){U(S,E,be,[0,-.66,-K],[.02,.45,.016]);for(const q of[-1,1])U(S,E,Te,[q*.115,-.76,-K],[.13,.14,.055]),U(S,E,Se,[q*.115,-.7,-K*1.16],[.13,.032,.024])}}if(s&&(U(S,E,J,[0,-.65,-K*1.17],[.24,.28,.024]),U(S,E,J,[0,-.87,-K*1.17],[.36,.24,.024]),U(S,E,be,[0,-.79,-K*1.25],[.36,.035,.018])),o!=="pants"){const q=o==="dress",V=q?.66:.54,pe=q?-.88:-.92;U(S,C,ge,[0,pe-V/2,0],[q?.36:.33,V,q?.3:.27]),U(S,v,J,[0,pe-V,0],[q?.345:.315,.025,q?.3:.27]),U(S,v,ve,[0,pe+.02,0],[.205,.06,.165])}else U(S,b,ge,[0,-.985,0],[.215,.075,.162]);const xe=[];for(const q of[-1,1]){const V=new yt;V.position.set(q*.145,-.96,0),S.add(V),U(V,F,ge,[0,-.15,0],[.115,.3,.122]),D&&U(V,b,"#687784",[0,-.18,-.07],[.12,.09,.065],null,"metal"),U(V,b,c?te:ge,[0,-.305,0],[.098,.085,.108]),U(V,b,c?te:ge,[0,-.405,.006],[.086,.115,.094]),U(V,N,c?te:ge,[0,-.47,0],[.084,.19,.092]),c&&U(V,v,ve,[0,-.27,0],[.103,.044,.112]),h&&(U(V,E,ve,[q*.106,-.19,0],[.055,.15,.125]),U(V,E,ge,[q*.133,-.14,0],[.024,.045,.14])),me&&!c?(U(V,v,re,[0,-.54,-.008],[.086,.135,.097],null,"shoe"),U(V,v,J,[0,-.475,0],[.091,.044,.097]),U(V,b,ve,[q*.095,-.195,.008],[.022,.09,.08])):U(V,v,"#efe7d5",[0,-.555,0],[.076,.055,.084]),U(V,b,re,[0,-.588,-.025],[.105,.058,.162]),U(V,b,Un(re,.18),[0,-.612,-.118],[.094,.046,.078]),U(V,b,Un(re,.3),[0,-.6,.05],[.088,.05,.07]),U(V,E,ae,[0,-.642,-.03],[.215,.028,.335]);for(const Ue of[-.566,-.588])U(V,E,J,[0,Ue,-.084],[.098,.011,.016]);xe.push(V);const pe=new yt;pe.position.set(q*($+.055),-.39,0),S.add(pe),D&&U(pe,b,"#687784",[0,-.03,-.015],[.14,.11,.13],null,"metal"),U(pe,b,Ge?te:ne,[0,-.02,0],a?[.103,.092,.105]:[.113,.105,.116]),U(pe,O,Ge||Ke?te:ne,[0,-.15,0],[.082,.17,.09]),Ke&&U(pe,v,Se,[0,-.095,0],[.09,.045,.096]),U(pe,b,Ge||Ke?te:ne,[0,-.25,0],[.073,.06,.081]),!Ge&&!Ke&&U(pe,v,me?J:Te,[0,-.3,0],me?[.084,.066,.091]:[.074,.045,.084]),U(pe,z,we?ne:te,[0,-.395,0],[.062,.16,.068]),D&&U(pe,E,"#536371",[0,-.31,-.045],[.13,.18,.07],null,"metal"),U(pe,v,we?Te:se,[0,-.475,0],[.047,.04,.053]);{const Ue=me?be:te,He=q===1&&!!(u.weapon||u.tool);U(pe,b,Ue,[0,-.509,0],[.044,.047,.033]);for(const[Ne,Qe]of[.034,.043,.041,.031].entries()){const H=q*(-.029+Ne*.018);if(He){const Ce=-.48-Ne*.022;U(pe,b,Ue,[.02,Ce,-.037],[.022,.011,.036]),U(pe,b,te,[.036,Ce,-.063],[.018,.01,.019],[0,-.48,0])}else U(pe,b,Ue,[H,-.545,-.007],[.01,.019,.013]),U(pe,b,te,[H,-.55-Qe/2,-.014],[.008,Qe/2,.01],[.21,0,0])}U(pe,b,te,[q*-.041,-.52,He?-.047:-.02],[.015,.028,.015],[.35,0,q*-.39])}xe.push(pe)}if(D){const q=new Ar,V=$*.72;q.moveTo(-V,-.13),q.lineTo(V,-.13),q.lineTo(V*.78,.09),q.lineTo(V*.48,.15),q.lineTo(-V*.48,.15),q.lineTo(-V*.78,.09),q.closePath();const pe=new As(q,{depth:.035,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.008,bevelThickness:.008}),Ue=U(S,pe,"#536371",[0,-.67,-K*1.12],[1,1,1],null,"metal");Ue.castShadow=!1,U(S,E,"#d6b24b",[0,-.56,-K*1.24],[$*.32,.025,.012],null,"metal"),U(S,v,"#d6b24b",[0,-.93,0],[$*1.1,.045,K*1.1],null,"metal")}const Z=new yt;Z.position.set(0,-.12,0),S.add(Z),U(Z,w,te,[0,-.015,0],a?[.19,.232,.194]:[.198,.235,.195]);for(const q of[-1,1])U(Z,b,te,[q*.19,-.01,.012],[.037,.063,.048]),U(Z,b,se,[q*.198,-.012,.016],[.019,.036,.022]);U(Z,b,te,[0,-.035,-.196],[.032,.042,.03]);for(const q of[-1,1]){U(Z,b,"#f7f2e8",[q*.083,.018,-.173],[.048,.041,.023],null,"eye"),U(Z,b,m,[q*.086,.014,-.192],[.026,.03,.012],null,"eye"),U(Z,b,"#151f28",[q*.087,.012,-.2],[.013,.019,.008],null,"eye"),U(Z,b,"#ffffff",[q*.08,.028,-.203],[.008,.008,.005],null,"eye");const V=U(Z,b,de,[q*.083,.075,-.181],[.054,.012,.014]);V.rotation.z=q*.12}U(Z,b,"#8a5b50",[0,-.118,-.19],n?[.056,.021,.014]:[.046,.011,.012]),n&&U(Z,b,J,[0,-.113,-.202],[.039,.008,.005]),U(Z,b,"#9d6859",[0,-.128,-.188],[.031,.007,.01]);const Oe=_;if(Oe==="buzz")U(Z,M,de,[0,.085,.008],[.201,.151,.196]);else if(Oe==="curly"){U(Z,M,de,[0,.095,.012],[.218,.202,.211]);for(let q=0;q<10;q++){const V=q*Math.PI/5;U(Z,b,q%3===0?fe:de,[Math.cos(V)*.164,.156+.025*Math.sin(q*2),Math.sin(V)*.155],[.077,.09,.079])}U(Z,b,de,[0,.239,0],[.153,.089,.157])}else{if(U(Z,M,de,[0,.105,.012],[.207,.18,.202]),U(Z,b,le,[0,-.02,.115],[.175,.16,.085]),Oe==="swept")for(const[q,V,pe,Ue,He]of[[-.145,.168,-.103,-.72,.12],[-.088,.227,-.112,-.85,.135],[-.01,.264,-.115,-.98,.155],[.069,.246,-.098,-1.03,.143],[.132,.17,-.085,-.85,.103]])U(Z,b,q<0?de:fe,[q,V,pe],[.061,He,.084],[-.32,0,Ue]);else for(const[q,V,pe,Ue,He]of[[-.14,.14,-.3,.072,.11],[-.07,.148,-.14,.078,.13],[0,.15,0,.082,.14],[.07,.148,.14,.078,.13],[.14,.14,.3,.072,.11]])U(Z,b,de,[q,V,-.152],[Ue,He,.052],[.1,0,pe]);for(const q of[-1,1])U(Z,b,de,[q*.183,.055,.03],[.048,.1,.11]),(Oe==="bob"||Oe==="ponytail")&&U(Z,b,le,[q*.176,-.085,.035],[.052,.14,.1]);if(Oe==="bob"&&(U(Z,M,de,[0,-.055,.1],[.185,.19,.12]),U(Z,b,le,[0,-.14,.105],[.16,.1,.09])),Oe==="ponytail"){U(Z,v,le,[0,.055,.195],[.045,.065,.045]);for(let q=0;q<3;q++)U(Z,b,q%2?fe:de,[0,.02-q*.075,.225+q*.035],[.062-q*.008,.075,.058-q*.006],[.35+q*.1,0,0])}Oe==="bun"&&(U(Z,b,de,[0,.125,.155],[.115,.1,.11]),U(Z,v,le,[0,.075,.165],[.06,.05,.05]))}if(Oe==="long"||Oe==="braids")for(const q of[-1,1])if(Oe==="long")U(Z,b,le,[q*.157,-.185,.118],[.08,.224,.098],[0,0,q*.12]),U(Z,b,de,[q*.191,-.154,.052],[.055,.226,.082],[.15,0,q*.1]);else{for(let V=0;V<6;V++){const pe=q*(.176+.008*V+(V%2?.011:-.011));U(Z,b,V%2?fe:de,[pe,-.035-V*.054,-.06],[.044,.052,.047],[0,0,q*.24])}U(Z,b,Se,[q*.215,-.331,-.06],[.04,.018,.045])}if(U(S,v,te,[0,-.335,0],[.083,.11,.088]),U(S,b,te,[0,-.345,-.02],[.095,.035,.07]),U(S,b,ne,[0,-.385,0],[.145,.055,.125]),r.accessory==="hat"&&(U(S,v,ge,[0,.187,0],[.182,.15,.182]),U(S,v,ve,[0,.117,0],[.3,.022,.3]),U(S,v,Un(ge,.35),[0,.147,0],[.186,.035,.186])),r.accessory==="glasses"){const q="#202b33",V="#b9e3ee";for(const pe of[-1,1]){U(S,E,V,[pe*.086,-.105,-.213],[.09,.064,.006],null,"glass");for(const Ue of[-.068,-.142])U(S,E,q,[pe*.086,Ue,-.216],[.107,.012,.012],null,"metal");for(const Ue of[.035,.137])U(S,E,q,[pe*Ue,-.105,-.216],[.012,.078,.012],null,"metal");U(S,E,q,[pe*.172,-.105,-.16],[.014,.014,.1],null,"metal")}U(S,E,q,[0,-.105,-.214],[.06,.012,.012],null,"metal")}if(r.accessory==="backpack"||u.back==="pack"){const q=u.back?f("back"):"#9c6c45";U(S,b,q,[0,-.63,.252],[.195,.232,.127]),U(S,E,Ga(q,.12),[0,-.43,.255],[.38,.12,.19]),U(S,E,Un(q,.18),[0,-.7,.345],[.2,.2,.025]),U(S,v,Un(q,.08),[0,-.36,.3],[.055,.34,.055],[0,0,Math.PI/2]);for(const V of[-1,1])U(S,E,k,[V*.135,-.63,-.142],[.045,.42,.022]),U(S,E,oe,[V*.135,-.82,-.152],[.042,.032,.014],null,"metal"),U(S,E,Un(q,.12),[V*.175,-.63,.255],[.045,.26,.14])}if(n){U(S,v,"#bd873d",[0,-.365,.306],[.075,.39,.075],[0,0,Math.PI/2]);for(const q of[-.12,.12])U(S,v,be,[q,-.365,.306],[.078,.025,.078],[0,0,Math.PI/2]);U(S,v,oe,[.146,-.973,-.184],[.039,.021,.039],[Math.PI/2,0,0],"metal"),U(S,v,J,[.146,-.973,-.197],[.031,.006,.031],[Math.PI/2,0,0]),U(S,E,"#9b4028",[.146,-.973,-.201],[.007,.043,.003],[0,0,-.4])}const Re=k1({root:S,limbs:xe,gear:u,color:f,explorer:!0});Object.keys(u).length||Jf(S),S.userData.limbs=xe,S.userData.head=Z,S.userData.appearance=r,S.userData.hairstyle=_;const Xe=new Set(G.values());return S.userData.dispose=()=>{Re();const q=new Set;S.traverse(V=>{if(!V.isMesh)return;!R.includes(V.geometry)&&!q.has(V.geometry)&&(q.add(V.geometry),V.geometry.dispose?.());const pe=Array.isArray(V.material)?V.material:[V.material];for(const Ue of pe)!Ue||Xe.has(Ue)||q.has(Ue)||(q.add(Ue),Ue.dispose?.())});for(const V of R)V.dispose();for(const V of G.values())V.dispose();S.removeFromParent()},S}const Rr=2,tS={p:1.65,r:2.15,n:2.6,b:2.7,q:2.9,k:3.15};function Qf(i){const e=i.charCodeAt(0)-97,t=Number(i[1])-1;return{x:(e-3.5)*Rr,y:0,z:(3.5-t)*Rr}}function Rl(i,e){const t=i.replace("#",""),n=t.length===3?t.split("").map(o=>o+o).join(""):t,s=parseInt(n.slice(0,2),16),r=parseInt(n.slice(2,4),16),a=parseInt(n.slice(4,6),16);return`rgba(${s}, ${r}, ${a}, ${e})`}function nS(i,e){const t=new _o(i);return t.colorSpace=At,t.wrapS=t.wrapT=Xi,t.repeat.set(e,e),t.anisotropy=8,t}function Pr({base:i="#f4ecd9",vein:e="#c8b696",shade:t="#a89372",size:n=256,repeat:s=1,strength:r=1}={}){const a=document.createElement("canvas");a.width=a.height=n;const o=a.getContext("2d");o.fillStyle=i,o.fillRect(0,0,n,n);for(let l=0;l<24;l++){const c=Math.random()*n,h=Math.random()*n,u=n*(.08+Math.random()*.24),d=o.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,Rl(t,(.08+Math.random()*.14)*r)),d.addColorStop(1,Rl(t,0)),o.fillStyle=d,o.beginPath(),o.arc(c,h,u,0,Math.PI*2),o.fill()}o.lineCap="round";for(let l=0;l<10;l++){o.strokeStyle=Rl(e,(.16+Math.random()*.22)*r),o.lineWidth=n*(.003+Math.random()*.008)*(.6+r*.5),o.beginPath();let c=Math.random()*n,h=Math.random()*n;o.moveTo(c,h);for(let u=0;u<5;u++)c+=n*(.08+Math.random()*.16),h+=n*(Math.random()-.5)*.3,o.lineTo(c,h);o.stroke()}return nS(a,s)}class iS{constructor(){this.marbleWhite=Pr({base:"#f8f1e2",vein:"#d5c6aa",shade:"#b8a688",size:128}),this.marbleBlack=Pr({base:"#202730",vein:"#4d5866",shade:"#0b0f14",size:128}),this.materials={w:new at({map:this.marbleWhite,roughness:.3,metalness:.06}),b:new at({map:this.marbleBlack,roughness:.26,metalness:.3}),teal:new at({color:3316635,roughness:.65}),silver:new at({color:12967139,roughness:.3,metalness:.65}),red:new at({color:11087171,roughness:.65}),gold:new at({color:14133845,roughness:.3,metalness:.65}),amber:new at({color:16756021,roughness:.34,metalness:.32,emissive:4727808,emissiveIntensity:.22}),eye:new at({color:1382939,roughness:.2})};const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.62,"rgba(0,0,0,0.34)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),this.shadowTexture=new _o(e),this.shadowMaterial=new Mn({map:this.shadowTexture,transparent:!0,depthWrite:!1,opacity:.9}),this.shadowGeometry=new yo(.95,24),this.templates=new Map,this.sourceGeometry=[],this.images=null;for(const s of["w","b"])for(const r of["p","r","n","b","q","k"])this.templates.set(s+r,this.build(r,s));this.sourceGeometry=[]}geometry(e){return this.sourceGeometry.push(e),e}mesh(e,t,n,s=0,r=0,a=0){const o=new nt(this.geometry(t),n);return o.position.set(s,r,a),e.add(o),o}lathe(e,t,n){return this.mesh(e,new xo(t.map(s=>new Ee(...s)),24),n)}ball(e,t,n,s,r,a=0){return this.mesh(e,new Nt(t,16,12),n,s,r,a)}build(e,t){const n=new yt,s=t==="w",r=this.materials[t],a=s?this.materials.gold:this.materials.silver,o=s?this.materials.red:this.materials.amber,l={p:"Scout pawn",r:"Castle guardian",n:"Armoured knight",b:"Lantern bishop",q:"Star queen",k:"Crown king"};n.name=`${s?"White":"Black"} ${l[e]}`;const c=eS({gender:e==="q"?"female":"male",outfit:e==="q"?"dress":"pants",hairstyle:e==="q"?"bob":"short",jacket:"town",skin:s?"#f5f3eb":"#343b45",hair:s?"#c6cbd0":"#111720",shirt:s?"#f1f1e9":"#222b35",pants:s?"#cbd1d5":"#151d27"});c.position.y=1.625,n.add(c),c.userData.limbs.forEach((S,T)=>S.name=`chess-limb-${T}`);const h=new Set,u=new Set([s?"f1f1e9":"222b35",s?"cbd1d5":"151d27"]);c.traverse(S=>{if(S.isMesh){h.add(S.material);const T=S.material.color.getHexString();S.material=u.has(T)?o:["f5f3eb","343b45","c6cbd0","111720"].includes(T)?r:["243d46","79584d"].includes(T)?this.materials.eye:a}});for(const S of h)S.dispose();const d=1.98;if(e==="p"&&(this.mesh(n,new Tt(.25,.27,.12,20),r,0,d),this.ball(n,.075,a,0,d+.1)),e==="r"){this.mesh(n,new Tt(.29,.25,.25,16),r,0,d);for(let S=0;S<4;S++){const T=S*Math.PI/2;this.mesh(n,new Et(.13,.18,.13),a,Math.sin(T)*.22,d+.19,Math.cos(T)*.22)}this.mesh(n,new Et(.48,.5,.12),r,-.37,1.04,-.23)}if(e==="n"){c.name="Mounted knight rider",c.scale.setScalar(.78),c.position.set(0,2.03,.08),c.userData.limbs.forEach((v,y)=>{v.name=`rider-limb-${y}`,y%2===0?(v.rotation.x=-.42,v.rotation.z=y===0?-.26:.26):v.rotation.x=-.65}),this.mesh(c,new Nt(.28,16,12),r,0,.08),this.mesh(c,new Et(.34,.055,.05),a,0,.05,-.27),this.mesh(c,new Bn(.12,.38,12),a,0,.4),this.mesh(c,new Et(.4,.5,.1),a,-.39,-.65,-.25);const S=new yt;S.name="Knight horse",n.add(S),this.mesh(S,new Nt(1,20,14),r,0,1.02,0).scale.set(.3,.36,.62),this.mesh(S,new Nt(1,16,12),o,0,1.27,.08).scale.set(.34,.14,.28);const b=this.mesh(S,new Nt(1,16,12),r,0,1.39,-.43);b.scale.set(.2,.46,.22),b.rotation.x=.32,this.mesh(S,new Nt(1,20,14),r,0,1.72,-.61).scale.set(.22,.23,.32),this.mesh(S,new Nt(1,16,12),r,0,1.59,-.84).scale.set(.18,.14,.23);for(const v of[-1,1]){this.mesh(S,new Bn(.065,.25,12),r,v*.14,1.98,-.55),this.ball(S,.04,a,v*.205,1.75,-.7);const y=this.mesh(S,new Tt(.015,.015,.65,8),a,v*.2,1.48,-.4);y.rotation.x=-.75}for(let v=0;v<4;v++){const y=new yt;y.name=`chess-limb-${v}`,y.position.set(v%2===0?-.21:.21,.76,v<2?-.38:.38),S.add(y),this.mesh(y,new Tt(.075,.055,.67,12),r,0,-.34),this.mesh(y,new Et(.15,.12,.2),a,0,-.7,-.025)}for(let v=0;v<5;v++)this.mesh(S,new Nt(1,12,8),a,0,1.3+v*.14,-.27-v*.055).scale.set(.075,.12,.14);const E=this.mesh(S,new Tt(.045,.085,.62,12),a,0,.96,.69);E.rotation.x=-.4}if(e==="b"&&this.mesh(n,new Bn(.27,.56,20),r,0,d+.18),e==="q"||e==="k"){this.mesh(n,new Tt(.29,.25,.15,24),a,0,d+.03);const S=e==="q"?7:5;for(let x=0;x<S;x++){const b=x*Math.PI*2/S;this.mesh(n,new Bn(.065,e==="q"?.25:.21,12),a,Math.sin(b)*.24,d+.22,Math.cos(b)*.24)}e==="k"?(this.mesh(n,new Et(.07,.3,.07),a,0,d+.44),this.mesh(n,new Et(.22,.06,.07),a,0,d+.46)):this.ball(n,.08,a,0,d+.4),this.mesh(n,new Nt(1,16,12),o,0,1.02,.16).scale.set(.35,.56,.13)}const f=c.userData.limbs[3],p=new yt;p.name="Chess weapon",p.position.set(0,-.43,-.08),f.add(p);const _=e==="n"?1.15:e==="p"?.85:e==="b"||e==="q"?.8:.5;this.mesh(p,new Tt(.025,.025,_,12),a,0,_/2),e==="r"?this.mesh(p,new Et(.25,.18,.18),r,0,_+.08):e==="b"||e==="q"?this.ball(p,.1,a,0,_+.12):(this.mesh(p,new Bn(e==="p"||e==="n"?.065:.09,.3,12),a,0,_+.15),e==="k"&&this.mesh(p,new Et(.24,.04,.06),a,0,.12));const g=new tn().setFromObject(n),m=Math.min((tS[e]-.02)/g.max.y,.59/Math.max(Math.abs(g.min.x),Math.abs(g.max.x)));return n.scale.setScalar(m),n.rotation.y=s?0:Math.PI,n}create(e,t,n=s=>s.clone(!0)){const s=n(this.templates.get(t+e));s.userData={limbs:[]};for(let a=0;a<4;a++)s.userData.limbs.push(s.getObjectByName(`chess-limb-${a}`));s.userData.weapon=s.getObjectByName("Chess weapon"),s.userData.attackArm=s.getObjectByName(e==="n"?"rider-limb-3":"chess-limb-3"),s.userData.attackArmRest=s.userData.attackArm.rotation.x,s.userData.facing=t==="w"?0:Math.PI,s.rotation.set(0,s.userData.facing,0);const r=new nt(this.shadowGeometry,this.shadowMaterial);return r.name="contact-shadow",r.rotation.x=-Math.PI/2,r.position.y=.06,r.renderOrder=1,s.add(r),s}pieceImage(e,t){if(!this.images){this.images={};let n;try{n=new Qs({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),n.setSize(192,192,!1),n.setClearColor(0,0),n.toneMapping=Xs,n.toneMappingExposure=1.35;const s=new qs,r=new So(-1.75,1.75,1.75,-1.75,.1,30);r.position.set(4,3.2,6),r.lookAt(0,1.45,0),s.add(new Js(15004415,9075037,2.6));const a=new oi(16772820,4);a.position.set(4,7,5),s.add(a);for(const[o,l]of this.templates){const c=l.clone(!0);o[0]==="w"&&(c.rotation.y=Math.PI),s.add(c),n.render(s,r),this.images[o]=n.domElement.toDataURL("image/png"),s.remove(c)}}catch{this.images={}}finally{n?.dispose(),n?.forceContextLoss()}}return this.images[t+e]||null}dispose(){for(const e of this.templates.values())e.traverse(t=>t.geometry?.dispose());for(const e of Object.values(this.materials))e.dispose();this.marbleWhite.dispose(),this.marbleBlack.dispose(),this.shadowTexture.dispose(),this.shadowMaterial.dispose(),this.shadowGeometry.dispose()}}const ep="abcdefgh";function ld(i,e,t){const n=i.image,s=n.getContext("2d"),r=n.width,a=r/2,o=r*.29;return s.save(),s.globalAlpha=t,s.strokeStyle=e,s.lineWidth=r*.022,s.beginPath(),s.arc(a,a,o,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(a-o,a),s.lineTo(a+o,a),s.stroke(),s.beginPath(),s.arc(a,a,o*.34,0,Math.PI*2),s.stroke(),s.restore(),i.needsUpdate=!0,i}function sS(i){const e=[];return i.split(" ")[0].split("/").forEach((t,n)=>{let s=0;for(const r of t){if(r>="1"&&r<="8"){s+=Number(r);continue}e.push({square:ep[s]+(8-n),type:r.toLowerCase(),color:r===r.toUpperCase()?"w":"b"}),s++}}),e}function tp(i){const e=i.isMesh?new nt(i.geometry,i.material):i.isGroup?new yt:new Mt;e.name=i.name,e.position.copy(i.position),e.quaternion.copy(i.quaternion),e.scale.copy(i.scale),e.visible=i.visible,e.castShadow=i.castShadow,e.receiveShadow=i.receiveShadow,e.renderOrder=i.renderOrder,e.userData={...i.userData};for(const t of i.children)e.add(tp(t));return e}class rS{constructor(e){this.scene=e,this.library=new iS,this.pieces=new Map}set(e){const t=sS(e),n=[...this.pieces.values()],s=new Map;for(const r of t){const a=Qf(r.square);let o=n.find(l=>l.square===r.square&&l.type===r.type&&l.color===r.color)||n.find(l=>l.type===r.type&&l.color===r.color);if(o&&n.splice(n.indexOf(o),1),!o){const l=this.library.create(r.type,r.color,tp);this.scene.add(l),o={type:r.type,color:r.color,root:l}}o.square=r.square,o.root.position.set(a.x,a.y,a.z),o.root.userData.square=r.square,s.set(r.square,o)}for(const r of n)r.root.removeFromParent();this.pieces=s}}function aS(i,e){let t;try{t=new Qs({antialias:!0})}catch{return i.innerHTML='<p class="chess-fallback">This browser cannot draw the 3D board. Tap the squares in the move panel.</p>',null}t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.toneMapping=Xs,t.toneMappingExposure=1.12,t.outputColorSpace=At;const n=document.createElement("div");n.className="chess-3d-view";const s=t.domElement;s.style.cssText="display:block;width:100%;border-radius:16px;touch-action:none;background:#1a0409",s.setAttribute("aria-label","3D chess board with the JesseWorld characters. Tap a character, then a lit square. Drag to turn the board."),n.append(s),i.append(n);const r=new qs;r.background=new Ye("#1a0409"),r.add(new Js(16771542,5902618,2.6));const a=new oi(16773334,3.1);a.position.set(-14,26,18),r.add(a);const o=new oi(16756920,1.7);o.position.set(16,12,-20),r.add(o);const l=new Ft(38,1,.1,200),c=new rS(r),h=[],u=[],d=ld(Pr({base:"#f7edd6",vein:"#c8a878",shade:"#a88a5c",size:256,strength:1.5}),"#9c0f1c",.16),f=ld(Pr({base:"#a3162a",vein:"#e0707f",shade:"#6a0714",size:256,strength:1.4}),"#f7edd6",.13);u.push(d,f);const p=new at({map:d,roughness:.34,metalness:.05}),_=new at({map:f,roughness:.4,metalness:.12}),g=new at({color:"#ffcb05",roughness:.32,metalness:.25,emissive:"#8a5c10",emissiveIntensity:.45}),m=new at({color:"#59d48f",roughness:.4,emissive:"#12673a",emissiveIntensity:.4});u.push(p,_,g,m);const S=new Et(Rr-.06,.25,Rr-.06);u.push(S);for(let ve=1;ve<=8;ve++)for(const be of ep){const k=be+ve,J=Qf(k),oe=new nt(S,(be.charCodeAt(0)+ve)%2?p:_);oe.position.set(J.x,-.125,J.z),oe.userData.square=k,oe.userData.base=oe.material,r.add(oe),h.push(oe)}const T=new at({color:"#a8121f",roughness:.36,metalness:.16}),x=new at({color:"#f7efe3",roughness:.3,metalness:.1}),b=new at({color:"#ffcb05",roughness:.24,metalness:.7});u.push(T,x,b);const w=1.6,M=8*Rr,E=M/2,v=(ve,be,k,J,oe)=>{const re=new nt(ve,be);return re.position.set(k,J,oe),r.add(re),u.push(ve),re},y=()=>new Et(M+w*2,1.05,w),C=()=>new Et(w,1.05,M+w*2),L=ve=>new Et(M+w*2,.16,ve),P=ve=>new Et(ve,.16,M+w*2);for(const ve of[-1,1]){v(y(),T,0,-.45,ve*(E+w/2)),v(C(),T,ve*(E+w/2),-.45,0),v(L(.6),x,0,.06,ve*(E+w/2)),v(P(.6),x,ve*(E+w/2),.06,0);const be=new yt;be.position.set(0,.1,ve*(E+w/2));const k=new nt(new Tt(.95,.95,.22,28),x),J=new nt(new Tt(.62,.62,.3,28),b);k.position.y=.02,J.position.y=.08,be.add(k,J),r.add(be)}const F=Pr({base:"#3a0810",vein:"#78202c",shade:"#1a0409",size:256,repeat:6,strength:1.3}),N=new at({map:F,roughness:.85,metalness:.05}),O=new Tt(15.5,15.5,.6,48),z=new nt(O,N);z.position.y=-1.25,r.add(z);const R=new Bs(14.1,.16,8,72),G=new nt(R,b);G.rotation.x=-Math.PI/2,G.position.y=-.94,r.add(G),u.push(F,N,O,R);let ie=0,U="w",te=1,de=null,ne=!1,ge=0;function se(){const ve=24*te;l.position.set(Math.sin(ie)*ve,18*te,Math.cos(ie)*ve),l.lookAt(0,.8,0)}se(),s.addEventListener("pointerdown",ve=>{if(ve.isPrimary){de={x:ve.clientX,y:ve.clientY,startX:ve.clientX,startY:ve.clientY},ne=!1;try{s.setPointerCapture(ve.pointerId)}catch{}}}),s.addEventListener("pointermove",ve=>{de&&(Math.hypot(ve.clientX-de.startX,ve.clientY-de.startY)>10&&(ne=!0),ne&&(ie-=(ve.clientX-de.x)*.009,se()),de.x=ve.clientX)}),s.addEventListener("pointerup",ve=>{if(!de||(de=null,ne))return;const be=s.getBoundingClientRect(),k=new Rg;l.updateMatrixWorld(),r.updateMatrixWorld(!0),k.setFromCamera(new Ee((ve.clientX-be.left)/be.width*2-1,1-(ve.clientY-be.top)/be.height*2),l);const J=[...c.pieces.values()].map(ae=>ae.root),oe=k.intersectObjects([...J,...h],!0)[0];if(!oe)return;let re=oe.object;for(;re;){const ae=J.find(_e=>_e===re);if(ae)return e(ae.userData.square);if(re.userData.square)return e(re.userData.square);re=re.parent}}),s.addEventListener("pointercancel",()=>{de=null}),s.addEventListener("wheel",ve=>{ve.preventDefault(),te=Math.max(.85,Math.min(1.55,te+ve.deltaY*.001)),se()},{passive:!1});const le=document.createElement("div");le.className="chess-zoom";for(const[ve,be,k]of[["+",-.12,"Zoom in"],["−",.12,"Zoom out"]]){const J=document.createElement("button");J.type="button",J.textContent=ve,J.setAttribute("aria-label",k),J.addEventListener("click",()=>{te=Math.max(.85,Math.min(1.55,te+be)),se()}),le.append(J)}n.append(le);function fe(){const ve=Math.max(1,n.clientWidth);if(ve===ge)return;ge=ve;const be=Math.round(ve*(window.innerWidth>900?.78:.92));t.setSize(ve,be,!1),s.style.height=`${be}px`,l.aspect=ve/be,l.updateProjectionMatrix()}function Te(ve){if(!n.isConnected){Se();return}fe(),t.render(r,l),Te.id=requestAnimationFrame(Te)}fe(),t.render(r,l),Te.id=requestAnimationFrame(Te);function Se(){cancelAnimationFrame(Te.id),t.dispose(),t.forceContextLoss(),u.forEach(ve=>ve.dispose?.()),c.library.dispose(),n.remove()}return{update(ve,be,k,J){c.set(ve),J!==U&&(U=J,ie=J==="b"?Math.PI:0,se());for(const oe of h){const re=oe.userData.square;oe.material=re===be?g:k.some(ae=>ae.to===re)?m:oe.userData.base}t.render(r,l)},dispose:Se}}const oS={p:100,n:320,b:335,r:500,q:900,k:0};function cd(i){return i.isCheckmate()?i.turn()==="b"?-1e5:1e5:i.isDraw()?0:i.board().flat().filter(Boolean).reduce((e,t)=>{const n=t.type==="p"?(t.color==="b"?7-Number(t.square[1]):Number(t.square[1])-2)*5:0;return e+(t.color==="b"?1:-1)*(oS[t.type]+n)},0)}function lS(i){let e=-1/0,t=null;for(const n of i.moves({verbose:!0})){i.move(n);let s=cd(i);if(!i.isGameOver()){s=1/0;for(const r of i.moves({verbose:!0}))i.move(r),s=Math.min(s,cd(i)),i.undo()}i.undo(),s>e&&(e=s,t=n)}return t}function cS(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function To({trainer:i,onOpen:e=()=>{},onMessage:t=()=>{},onClose:n=()=>{}}){let s=null,r=!0,a=0,o=null;function l(u){return s?.readyState!==WebSocket.OPEN?!1:(s.send(JSON.stringify(u)),!0)}function c(){i&&l({type:"identify",token:go(),name:i.name,appearance:so(i.look),level:i.level||1})}function h(){if(!r)return;let u;try{u=new WebSocket(cS())}catch{n("offline");return}s=u,u.addEventListener("open",()=>{!r||s!==u||(a=0,c(),e())}),u.addEventListener("message",d=>{let f;try{f=JSON.parse(d.data)}catch{return}f&&typeof f=="object"&&t(f)}),u.addEventListener("close",d=>{if(s===u&&(s=null,!!r)){if(d.code===4403){r=!1,n("blocked"),bi();return}n("closed"),a<3&&(a+=1,o=setTimeout(h,5e3))}}),u.addEventListener("error",()=>{})}return h(),{send:l,close(){r=!1,clearTimeout(o);const u=s;s=null;try{u?.close()}catch{}}}}const uS={p:"Pawn",r:"Rook",n:"Knight",b:"Bishop",q:"Queen",k:"King"};function hS(i){const e=i.active(),t=Kn(),n=t?.gameId==="chess"&&t.mode==="online";return{html:`
      ${li("play")}
      <header class="screen-head">
        <span class="kicker">${ze.crown} Chess</span>
        <h1>Poké Ball chess board</h1>
        <p class="lead">${e?n?`${i.esc(e.name)}, you join the online chess table. The first trainer sits on White, the second on Black.`:`${i.esc(e.name)}, you play White against the island champion. Tap one of your characters, then a green square.`:"Create a trainer before you sit at the board."}</p>
      </header>
      ${e?`
      <div class="chess-layout">
        <section class="panel chess-board-panel">
          <div class="chess-board-head">
            <div>
              <h2>Board</h2>
              <p class="sub">The characters are the JesseWorld chess pieces.</p>
            </div>
            <div class="chess-board-tools">
              <button class="btn small ghost" type="button" id="flip">${ze.refresh} Flip</button>
              <button class="btn small ghost" type="button" id="new-game">${n?"Resign":"New game"}</button>
            </div>
          </div>
          <div id="chess-host"></div>
          <p class="chess-help">Drag to turn the board. Scroll or use + / − to zoom.</p>
        </section>

        <aside class="chess-side panel">
          <div class="chess-turn" id="turn" role="status">White to move</div>
          <div class="review">
            <div class="review-row"><span>Trainer</span><b>${i.esc(e.name)}</b></div>
            <div class="review-row"><span>You play</span><b id="side">White</b></div>
            <div class="review-row"><span>Opponent</span><b id="opponent-name">${n?"Online trainer":"Island champion"}</b></div>
          </div>
          <div class="chess-picked-row">
            <span class="sub" id="picked">Tap a character to start.</span>
          </div>
          <h3>Moves</h3>
          <div class="chess-history" id="history">No moves yet.</div>
          <button class="btn primary wide" type="button" data-route="games" style="margin-top:14px">${ze.dice} Choose another game</button>
        </aside>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=L=>s.querySelector(L);let a=new Cl,o=null,l="w",c=null,h=!1,u=null,d=null,f=!1,p=!0,_=null,g=!1,m=null,S="";const T=()=>n?!o||!m?[]:(m.legal||[]).filter(L=>L.from===o):o?a.moves({square:o,verbose:!0}):[],x=()=>n?m?.color||null:"w",b=()=>!!(m?.seats?.w&&m?.seats?.b),w=()=>!!(m&&m.color&&b()&&!m.result&&m.turn===m.color);function M(){d?.update(a.fen(),o,T(),l);let L;if(!f)L="Setting up the board…";else if(n)S?L=S:g?m?m.result?L=m.result:b()?m.color?m.turn===m.color?L=`Your turn · you play ${m.color==="w"?"White":"Black"}${m.check?" · Check!":""}`:L=`Opponent is thinking…${m.check?" · Check!":""}`:L="The chess table is full. You are watching this game.":L="Waiting for another trainer to join the chess table…":L="Looking for the chess table…":L="Connecting to the game server…";else{const R=a.turn()==="w"?"White":"Black";L=c||(h?"The island champion is thinking…":`${R} to move${a.isCheck()?" · Check!":""}`)}const P=r("#turn");P.textContent=L,P.classList.toggle("is-over",n?!!m?.result:!!c);const F=x();r("#side").textContent=F==="b"?"Black":F==="w"?"White":"Watching";const N=o?a.get(o):null,O=T();r("#picked").textContent=N?`${uS[N.type]} on ${o} · ${O.length} move${O.length===1?"":"s"}`:n?w()?"Tap your character to start.":"Wait for your turn.":"Tap a character to start.";const z=n?m?.history||[]:a.history();r("#history").textContent=z.length?z.map((R,G)=>`${G%2===0?`${Math.floor(G/2)+1}. `:""}${R}`).join(" "):"No moves yet.",r("#new-game").textContent=n?m?.result?"Rematch":"Resign":"New game"}function E(){return a.isCheckmate()?c=`${a.turn()==="w"?"Black":"White"} wins by checkmate`:a.isDraw()?c="Draw":a.isGameOver()&&(c="Game over"),!!c}function v(){h=!0,M(),u=setTimeout(()=>{u=null;const L=lS(a);L&&a.move(L),h=!1,M(),E(),M(),i.toast("Your turn.")},550)}function y(L){if(!f)return;if(n){if(!w())return;const F=T();if(o&&o!==L&&F.some(O=>O.to===L)){_?.send({type:"chessMove",from:o,to:L,promotion:"q"}),o=null,M();return}const N=a.get(L);o=N&&N.color===m.color?L:null,M();return}if(c||h||!a)return;if(o&&T().some(F=>F.to===L)){a.move({from:o,to:L,promotion:"q"}),o=null,M(),E()?M():v();return}const P=a.get(L);o=P&&P.color===a.turn()?L:null,M()}const C=r("#chess-host");C.innerHTML='<div class="chess-loading" role="status">Placing the JesseWorld characters…</div>',setTimeout(()=>{C.isConnected&&(C.innerHTML="",d=aS(C,y),f=!0,M())},30),n&&(_=To({trainer:e,onOpen(){g=!0,S="",_?.send({type:"chessJoin"}),M()},onMessage(L){if(p)if(L.type==="chessState"){m=L,S="";try{a=new Cl(L.fen)}catch{}if(c=L.result||null,L.color&&(l=L.color),o){const P=a.get(o);(!P||P.color!==L.color)&&(o=null)}M()}else L.type==="chessError"&&(S=L.error||"That move is not allowed.",i.toast(S),M())},onClose(){g=!1,p&&M()}})),r("#new-game").addEventListener("click",()=>{if(n){if(!m)return;_?.send({type:m.result?"chessRematch":"chessResign"});return}clearTimeout(u),u=null,a=new Cl,o=null,l="w",c=null,h=!1,M(),i.toast("New game. White starts.")}),r("#flip").addEventListener("click",()=>{l=l==="w"?"b":"w",M()}),M(),this.destroy=()=>{p=!1,clearTimeout(u),n&&(_?.send({type:"chessLeave"}),_?.close(),_=null),d?.dispose(),d=null}}}}const Rs=["red","yellow","green","blue"],Wi={red:"Red",yellow:"Yellow",green:"Green",blue:"Blue",wild:"Wild"},dS=["skip","reverse","draw2"];function ho(i){return{skip:"Skip",reverse:"Reverse",draw2:"Draw two",wild:"Wild",wild4:"Wild draw four"}[i]||i}function fS(i){return{skip:"⊘",reverse:"⇄",draw2:"+2",wild4:"+4"}[i]||i}function Ti(i){return!!i&&i.color==="wild"}function pS(){const i=[];let e=0;for(const t of Rs){i.push({id:e++,color:t,value:"0"});for(let n=1;n<=9;n++)i.push({id:e++,color:t,value:String(n)}),i.push({id:e++,color:t,value:String(n)});for(const n of dS)i.push({id:e++,color:t,value:n}),i.push({id:e++,color:t,value:n})}for(let t=0;t<4;t++)i.push({id:e++,color:"wild",value:"wild"}),i.push({id:e++,color:"wild",value:"wild4"});return i}function np(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function Ao(i,e,t){return!i||!e?!1:Ti(i)?!0:i.color===t||i.value===e.value}function ud(i){const e=np(pS()),t=i.map(()=>[]);for(let s=0;s<7;s++)for(const r of t)r.push(e.pop());let n=e.pop();for(;n&&Ti(n);)e.unshift(n),n=e.pop();return{names:i.slice(),deck:e,discard:[n],hands:t,turn:0,dir:1,currentColor:n.color,phase:"play",drawnId:null,over:null,log:[`The first card is ${Wi[n.color]} ${ho(n.value)}.`]}}function ip(i,e=1){const t=i.hands.length;return((i.turn+i.dir*e)%t+t)%t}function Hi(i,e=1){i.turn=ip(i,e)}function sp(i){if(!i.deck.length){const e=i.discard.slice(0,-1);if(!e.length)return null;i.deck=np(e),i.discard=i.discard.slice(-1)}return i.deck.pop()||null}function fo(i){return i.discard[i.discard.length-1]}function Va(i,e,t,n){if(i.over)return{ok:!1,reason:"The game is over."};if(i.turn!==e)return{ok:!1,reason:"It is not your turn."};const s=i.hands[e],r=s.findIndex(c=>c.id===t);if(r<0)return{ok:!1,reason:"That card is not in your hand."};const a=s[r];if(!Ao(a,fo(i),i.currentColor))return{ok:!1,reason:"That card does not match the table."};const o=ip(i);s.splice(r,1),i.discard.push(a);const l=Ti(a)?Rs.includes(n)?n:Rs[0]:a.color;if(i.currentColor=l,i.phase="play",i.drawnId=null,i.log.unshift(`${i.names[e]} played ${Ti(a)?`${ho(a.value)} and chose ${Wi[l]}`:`${Wi[a.color]} ${ho(a.value)}`}.`),!s.length)return i.over={winner:e},i.log.unshift(`${i.names[e]} wins the round!`),{ok:!0,card:a};if(a.value==="skip")i.log.unshift(`${i.names[o]} loses a turn.`),Hi(i,2);else if(a.value==="reverse")i.dir*=-1,i.log.unshift("The turn order turns around."),Hi(i,1);else if(a.value==="draw2"||a.value==="wild4"){const c=a.value==="draw2"?2:4,h=[];for(let u=0;u<c;u++){const d=sp(i);d&&h.push(d)}i.hands[o].push(...h),i.log.unshift(`${i.names[o]} draws ${c} and loses a turn.`),Hi(i,2)}else Hi(i,1);return{ok:!0,card:a}}function hd(i,e){if(i.over)return{ok:!1,reason:"The game is over."};if(i.turn!==e)return{ok:!1,reason:"It is not your turn."};if(i.phase==="afterDraw")return{ok:!1,reason:"Play the card you drew, or pass."};const t=sp(i);return t?(i.hands[e].push(t),i.log.unshift(`${i.names[e]} draws a card.`),Ao(t,fo(i),i.currentColor)?(i.phase="afterDraw",i.drawnId=t.id,{ok:!0,card:t,playable:!0}):(i.log.unshift(`${i.names[e]} has no play and passes.`),Hi(i,1),{ok:!0,card:t,playable:!1,pass:!0})):(i.log.unshift(`${i.names[e]} cannot draw. The turn passes.`),Hi(i,1),{ok:!0,card:null,pass:!0})}function dd(i,e){return i.over?{ok:!1,reason:"The game is over."}:i.turn!==e?{ok:!1,reason:"It is not your turn."}:i.phase!=="afterDraw"?{ok:!1,reason:"You can only pass after a draw."}:(i.log.unshift(`${i.names[e]} passes.`),i.phase="play",i.drawnId=null,Hi(i,1),{ok:!0})}function fd(i,e){if(Ti(i))return i.value==="wild4"?3:2;let t=i.value==="draw2"?9:i.value==="skip"||i.value==="reverse"?7:5;return i.color===e.currentColor&&(t+=2),t}function mS(i,e){const t=i.hands[e],n=i.discard[i.discard.length-1],s=t.filter(r=>Ao(r,n,i.currentColor));return s.length?s.reduce((r,a)=>fd(a,i)>fd(r,i)?a:r,s[0]):null}function pd(i,e){const t=Object.fromEntries(Rs.map(n=>[n,0]));for(const n of i.hands[e])t[n.color]!==void 0&&(t[n.color]+=1);return Rs.reduce((n,s)=>t[s]>t[n]?s:n,Rs[0])}const Wc={red:[6,4,58,37],yellow:[25,26,81,135],green:[1,2,43,114],blue:[7,8,54,131],wild:[133,151]},gS={1:"Bulbasaur",2:"Ivysaur",4:"Charmander",6:"Charizard",7:"Squirtle",8:"Wartortle",25:"Pikachu",26:"Raichu",37:"Vulpix",43:"Oddish",54:"Psyduck",58:"Growlithe",81:"Magnemite",114:"Tangela",131:"Lapras",133:"Eevee",135:"Jolteon",151:"Mew"},md="jesse-uno-pokemon-names-v1",$c=new Map(Object.entries(gS).map(([i,e])=>[Number(i),e]));function rp(i){const e=Wc[i.color]||Wc.wild;return e[Math.abs(i.id)%e.length]}function Xc(i){return`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`}function vS(i){return $c.get(rp(i))||"Pokémon"}let Wa=null;function _S(){return Wa||(Wa=(async()=>{try{const t=JSON.parse(localStorage.getItem(md)||"null");if(t&&typeof t=="object"&&Object.keys(t).length){for(const[n,s]of Object.entries(t))$c.set(Number(n),String(s));return!0}}catch{}const i=[...new Set(Object.values(Wc).flat())],e={};await Promise.all(i.map(async t=>{try{const n=await fetch(`https://pokeapi.co/api/v2/pokemon/${t}`);if(!n.ok)return;const s=await n.json();if(!s?.name)return;const r=s.name.charAt(0).toUpperCase()+s.name.slice(1);$c.set(t,r),e[t]=r}catch{}}));try{Object.keys(e).length&&localStorage.setItem(md,JSON.stringify(e))}catch{}return!0})(),Wa)}const yS=["Blue","Leaf","Ace"],xS=i=>i.value==="wild"?"★":fS(i.value);function gd(i){const e=xS(i);return`<span class="uno-poke"><img src="${Xc(rp(i))}" alt="" width="96" height="96" loading="lazy" decoding="async" /></span><span class="uno-corner">${e}</span><span class="uno-corner b">${e}</span>`}function vd(i,e={}){const t=`${vS(i)} · ${Wi[i.color]} ${ho(i.value)}`,n=`uno-card c-${i.color}${e.playable?" is-playable":""}${e.dim?" is-dim":""}`;return e.button?`<button type="button" class="${n}" data-card="${i.id}" aria-label="${t}" title="${t}">${gd(i)}</button>`:`<span class="${n}" role="img" aria-label="${t}" title="${t}">${gd(i)}</span>`}function _d(){return'<span class="uno-card back"><span class="uno-back-ball"></span></span>'}const yd=i=>i==="draw4"?"wild4":i;function bS(i){const e=i.active(),t=Kn(),n=t?.gameId==="uno"&&t.mode==="online";return{html:`
      ${li("play")}
      <header class="screen-head">
        <span class="kicker">${ze.cards} Pokémon UNO</span>
        <h1>Poké Ball card table</h1>
        <p class="lead">${e?n?`${i.esc(e.name)}, you join the online UNO table. Match the colour or the number with the other trainer.`:`${i.esc(e.name)}, match the colour or the number on the pile. You sit against three rivals. When you hold one card, call UNO!`:"Create a trainer before you sit at the card table."}</p>
      </header>
      ${e?`
      <div class="uno-layout">
        <section class="panel uno-table-panel">
          <div class="uno-board">
            <div class="uno-seats" id="seats"></div>
            <div class="uno-centre">
              <div class="uno-pile">
                <button class="uno-draw" type="button" id="draw-pile" aria-label="Draw a card"></button>
              </div>
              <div class="uno-pile">
                <div class="uno-slot" id="discard-pile"></div>
                <span class="uno-pile-label" id="colour-chip"></span>
              </div>
            </div>
            <div class="uno-hand-head">
              <span class="label">Your hand</span>
              <span class="sub" id="hand-count"></span>
            </div>
            <div class="uno-hand" id="hand"></div>
            <div class="uno-actions">
              <button class="btn small ghost" type="button" id="draw-btn">${ze.plus} Draw a card</button>
              <button class="btn small ghost" type="button" id="pass-btn">Pass</button>
              <button class="btn small ghost" type="button" id="uno-call" hidden>Call UNO!</button>
              <button class="btn small ghost" type="button" id="uno-catch" hidden>Catch missed UNO</button>
              <button class="btn small ghost" type="button" id="uno-accept" hidden>Accept +4</button>
              <button class="btn small ghost" type="button" id="uno-challenge" hidden>Challenge +4</button>
            </div>
            <div class="uno-colour" id="colour" hidden>
              <div class="uno-colour-box">
                <h3>Choose a colour</h3>
                <div class="uno-colour-grid" id="colour-grid"></div>
                <button class="btn small ghost wide" type="button" id="colour-cancel" style="margin-top:10px">Cancel</button>
              </div>
            </div>
          </div>
        </section>

        <aside class="uno-side panel">
          <div class="uno-turn" id="turn" role="status">Your turn</div>
          <div class="review">
            <div class="review-row"><span>Trainer</span><b>${i.esc(e.name)}</b></div>
            <div class="review-row"><span>Players</span><b>${n?"You and one online trainer":"You and 3 rivals"}</b></div>
            <div class="review-row"><span>Colour in play</span><b id="colour-name">—</b></div>
          </div>
          <h3>Table talk</h3>
          <div class="uno-log" id="log">No plays yet.</div>
          <button class="btn primary wide" type="button" id="new-game" style="margin-top:14px">${n?"Leave table":`${ze.refresh} New game`}</button>
          <button class="btn ghost wide" type="button" data-route="games" style="margin-top:10px">${ze.dice} Choose another game</button>
        </aside>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=R=>s.querySelector(R);let a=n?[e.name,"Waiting…"]:[e.name,...yS],o=ud(a),l=null,c=null,h=!0,u=null,d=!1,f=null,p="",_=[],g=0;n&&(o={names:a,hands:[[],[]],deck:[],discard:[],turn:0,dir:1,currentColor:null,phase:"play",drawnId:null,over:null,log:_,online:{started:!1,seat:-1,pendingUno:null,pendingDrawFour:null}});const m=()=>o.turn===0&&!o.over&&(!n||!!(f?.started&&o.online.seat>=0)),S=R=>n?o.phase==="afterDraw"&&R.id!==o.drawnId||o.online.pendingDrawFour&&o.online.pendingDrawFour.victim===o.online.seat?!1:!!R.playable:o.phase==="afterDraw"?R.id===o.drawnId:Ao(R,fo(o),o.currentColor);function T(){r("#seats").innerHTML=o.hands.map((R,G)=>{if(G===0)return"";const ie=Array.from({length:Math.min(R.length,5)},(U,te)=>`<span class="uno-fan-card" style="margin-left:${te?"-16px":"0"}">${_d()}</span>`).join("");return`<div class="uno-seat${o.turn===G&&!o.over?" is-turn":""}">
            <div class="uno-who">${i.esc(a[G])}${R.length===1?' <span class="uno-call">UNO!</span>':""}</div>
            <div class="uno-fan">${ie}</div>
            <div class="uno-count">${R.length} card${R.length===1?"":"s"}</div>
          </div>`}).join("")}function x(){r("#draw-pile").innerHTML=`${_d()}<span class="uno-deck-count">${o.deck.length}</span>`;const R=fo(o);r("#discard-pile").innerHTML=R?vd(R):"";const G=o.currentColor,ie=r("#colour-chip");ie.className=`uno-pile-label${G?` c-${G}`:""}`,ie.textContent=Wi[G]||"",r("#colour-name").textContent=Wi[G]||"—"}function b(){const R=o.hands[0];if(n&&o.online.seat<0){r("#hand").innerHTML=`<p class="sub" style="margin:0">${i.esc(p||"Looking for the UNO table…")}</p>`,r("#hand-count").textContent="",r("#draw-btn").disabled=!0,r("#pass-btn").disabled=!0,w();return}r("#hand").innerHTML=R.length?R.map(G=>vd(G,{button:!0,playable:m()&&S(G),dim:m()&&!S(G)})).join(""):'<p class="sub" style="margin:0">No cards in your hand yet.</p>',r("#hand-count").textContent=`${R.length} card${R.length===1?"":"s"} left`,r("#draw-btn").disabled=!m()||o.phase==="afterDraw",r("#pass-btn").disabled=!m()||o.phase!=="afterDraw",w()}function w(){if(!n)return;const R=o.online.pendingDrawFour,G=R&&R.victim===o.online.seat,ie=o.online.seat;r("#uno-call").hidden=!(ie>=0&&o.online.pendingUno===ie&&o.hands[0].length===1),r("#uno-catch").hidden=!(ie>=0&&o.online.pendingUno!==null&&o.online.pendingUno!==void 0&&o.online.pendingUno!==ie&&m()),r("#uno-accept").hidden=!G,r("#uno-challenge").hidden=!G}function M(){return p||(o.over?o.over.text||(o.over.winner==null?"The round is a tie.":`${a[o.over.winner]} wins the round!`):n&&(!f||!f.started||o.online.seat<0)?f?.started?"A UNO table is already in play. Waiting for it to close…":"Waiting for a second trainer to join the UNO table…":o.online?.pendingDrawFour?.victim===o.online?.seat?"You must accept or challenge the Wild +4.":o.turn===0?o.phase==="afterDraw"?"You drew a card. Play it or pass.":"Your turn":`${a[1]||"Opponent"} is thinking…`)}function E(){const R=r("#turn");R.textContent=M(),R.classList.toggle("is-over",!!o.over),r("#log").innerHTML=o.log.slice(0,10).map(G=>`<p>${i.esc(G)}</p>`).join("")}function v(){T(),x(),b(),E()}function y(){clearTimeout(l),l=null,!(n||o.over||o.turn===0)&&(v(),l=setTimeout(C,700))}function C(){if(l=null,n||o.over||o.turn===0)return;const R=o.turn,G=mS(o,R);if(G)Va(o,R,G.id,Ti(G)?pd(o,R):null);else{const ie=hd(o,R);if(ie.ok&&ie.playable&&o.turn===R){const U=o.hands[R].find(de=>de.id===o.drawnId);(U?Va(o,R,U.id,Ti(U)?pd(o,R):null):{ok:!1}).ok||dd(o,R)}}if(v(),o.over){i.toast(a[o.over.winner]===e.name?"You win the round!":`${a[o.over.winner]} wins the round.`);return}y()}function L(){if(v(),o.over){i.toast("You win the round!");return}y()}function P(R){return!u||!d?!1:u.send(R)}function F(){!h||!d||!n||P({type:"unoPresence"})}function N(R){const G=Array.isArray(R.players)?R.players:[],ie=Number.isInteger(R.seat)?R.seat:-1,U=!!R.started,te=ie>=0?G[ie]:null,de=ie>=0?G[1-ie]:null,ne=ie>=0&&Array.isArray(R.hand)?R.hand.map((le,fe)=>({id:fe,color:le.color,value:yd(le.value),playable:Array.isArray(R.canPlay)?!!R.canPlay[fe]:!0})):[],ge=R.top?{id:0,color:R.top.color,value:yd(R.top.value)}:null,se=de?.count??(ie<0&&G[0]&&G[0].count||0);a=[te?.name||e.name,de?.name||"Online trainer"],_=_.slice(),R.log&&_[0]!==R.log&&_.unshift(String(R.log)),R.result&&_[0]!==String(R.result)&&_.unshift(String(R.result)),o={names:a,hands:[ne,Array.from({length:se},()=>({id:0,color:"wild",value:"wild"}))],deck:Array.from({length:Number.isFinite(R.deckCount)?R.deckCount:0}),discard:ge?[ge]:[],turn:ie>=0&&R.turn===ie?0:1,dir:1,currentColor:R.color||ge?.color||null,phase:R.drawnIndex!==null&&R.drawnIndex!==void 0&&ie>=0&&R.turn===ie?"afterDraw":"play",drawnId:R.drawnIndex??null,over:R.result?{winner:null,text:String(R.result)}:null,log:_,online:{started:U,seat:ie,pendingUno:R.pendingUno??null,pendingDrawFour:R.pendingDrawFour||null}},f=R,p="",o.log=_,v()}function O(R){if(h){if(R.type==="unoState"){const G=Array.isArray(R.players)?R.players:[];if((Number.isInteger(R.seat)?R.seat:-1)>=0){N(R);return}if(R.started){f=R,p="A UNO table is already in play. Waiting for it to close…",v();return}if(R.locked){p="A UNO table is already in play. Waiting for it to close…",v();return}G.length?Date.now()-g>900&&(g=Date.now(),P({type:"unoJoin"})):Date.now()-g>900&&(g=Date.now(),P({type:"unoCreate",ai:!1})),p=p||"Looking for the UNO table…",v();return}if(R.type==="unoError"){const G=R.error||"The server refused that action.";/already hosted/i.test(G)||/No open/i.test(G)?(p="A UNO table is already in play. Waiting for it to close…",g=Date.now(),v()):(p=G,i.toast(G),v())}}}function z(R){if(!m())return;if(!S(R)){i.toast(o.phase==="afterDraw"?"Play the card you drew, or pass.":"That card does not match the table.");return}if(Ti(R)){c=R.id,r("#colour").hidden=!1;return}if(n){P({type:"unoPlay",index:R.id,color:R.color});return}const G=Va(o,0,R.id,null);if(!G.ok){i.toast(G.reason);return}L()}if(r("#hand").addEventListener("click",R=>{const G=R.target.closest("button[data-card]");if(!G)return;const ie=o.hands[0].find(U=>String(U.id)===G.dataset.card);ie&&z(ie)}),r("#colour-grid").innerHTML=["red","yellow","green","blue"].map(R=>`<button type="button" class="uno-colour-btn c-${R}" data-colour="${R}">${Wi[R]}</button>`).join(""),r("#colour-grid").addEventListener("click",R=>{const G=R.target.closest("button[data-colour]");if(!G||c===null)return;const ie=c;if(c=null,r("#colour").hidden=!0,n){P({type:"unoPlay",index:ie,color:G.dataset.colour});return}const U=Va(o,0,ie,G.dataset.colour);if(!U.ok){i.toast(U.reason);return}L()}),r("#colour-cancel").addEventListener("click",()=>{c=null,r("#colour").hidden=!0}),r("#draw-btn").addEventListener("click",()=>{if(!m())return;if(n){if(o.phase==="afterDraw")return;P({type:"unoDraw"});return}const R=hd(o,0);if(!R.ok){i.toast(R.reason);return}v(),R.pass?(i.toast(R.card?"You cannot play that card. The turn passes.":"No cards left to draw."),y()):i.toast("That card can be played. Tap it, or pass.")}),r("#pass-btn").addEventListener("click",()=>{if(!m())return;if(n){if(o.phase!=="afterDraw")return;P({type:"unoPass"});return}const R=dd(o,0);if(!R.ok){i.toast(R.reason);return}v(),y()}),r("#uno-call").addEventListener("click",()=>{n&&P({type:"unoCall"})}),r("#uno-catch").addEventListener("click",()=>{n&&P({type:"unoCatch"})}),r("#uno-accept").addEventListener("click",()=>{n&&P({type:"unoAcceptFour"})}),r("#uno-challenge").addEventListener("click",()=>{n&&P({type:"unoChallenge"})}),r("#new-game").addEventListener("click",()=>{if(n){P({type:"unoLeave"}),i.go("games");return}clearTimeout(l),l=null,o=ud(a),c=null,r("#colour").hidden=!0,v(),i.toast("New round. You start.")}),n){u=To({trainer:e,onOpen(){d=!0,p="",F()},onMessage:O,onClose(){d=!1,p="The game server connection closed. Trying to reconnect…",h&&v()}});const R=setInterval(()=>{!h||!d||f?.started&&o.online.seat>=0||F()},2500);this.destroy=()=>{h=!1,clearTimeout(l),clearInterval(R),l=null,P({type:"unoLeave"}),u?.close(),u=null}}else this.destroy=()=>{h=!1,clearTimeout(l),l=null};v(),_S().then(()=>{h&&v()})}}}const Ms=100,ap=[[1,38],[4,14],[9,31],[21,42],[28,84],[36,44],[51,67],[71,91],[80,100]],op=[[16,6],[47,26],[49,11],[56,53],[62,19],[64,60],[87,24],[93,73],[95,75],[98,78]];function po(i){const e=Math.floor((i-1)/10),t=(i-1)%10;return{x:(e%2===0?9-t:t)*2-9,z:9-e*2}}const xd=Object.fromEntries(ap),bd=Object.fromEntries(op);function SS(i){return xd[i]?{square:xd[i],kind:"ladder"}:bd[i]?{square:bd[i],kind:"snake"}:null}const MS=6;function wS(){return 1+Math.floor(Math.random()*MS)}function Sd(i){return{names:i.slice(),positions:i.map(()=>1),turn:0,dice:null,over:null,log:["Everyone starts on square 1. Roll the dice to move."]}}function ES(i,e,t=wS()){if(i.over)return{ok:!1,reason:"The game is over."};if(i.turn!==e)return{ok:!1,reason:"It is not your turn."};const n=i.names[e],s=i.positions[e],r=s+t>=Ms,a=r?Ms:s+t;i.dice=t,i.positions[e]=a,i.log.unshift(r?`${n} rolls ${t} and reaches the top square!`:`${n} rolls ${t} and moves to square ${a}.`);let o=null;if(!r){const l=SS(a);l&&(o=l.square,i.positions[e]=l.square,i.log.unshift(l.kind==="ladder"?`${n} climbs a ladder to square ${l.square}.`:`${n} slides down a snake to square ${l.square}.`))}return i.positions[e]===Ms?(i.over={winner:e},i.log.unshift(`${n} wins the race!`),{ok:!0,die:t,from:s,landing:a,jump:o,to:Ms,over:i.over}):(i.turn=(e+1)%i.names.length,{ok:!0,die:t,from:s,landing:a,jump:o,to:i.positions[e]})}const TS=8.8,Md=[5214010,8018476,4156223,9062954,7043637,3099199,10127930,5913178,3824250,6973994];function AS(i){const e=new yt,t=new at({color:i,roughness:.55}),n=new at({color:new Ye(i).multiplyScalar(.72),roughness:.62}),s=new nt(new Nt(.24,14,12),t);s.scale.set(1.05,.72,1.5),s.position.set(0,.17,.05);const r=new nt(new Nt(.18,12,10),n);r.scale.set(.92,.42,1.32),r.position.set(0,.09,.14),e.add(s,r);const a=new at({color:15986652,roughness:.35}),o=new at({color:1315860,roughness:.3});for(const u of[-1,1]){const d=new nt(new Nt(.06,10,8),a);d.position.set(u*.17,.25,.15);const f=new nt(new Nt(.03,8,6),o);f.position.set(u*.2,.255,.2),e.add(d,f)}const l=new yt,c=new at({color:13711954,roughness:.5}),h=new nt(new Tt(.012,.018,.2,6),c);h.rotation.x=Math.PI/2,h.position.z=.1,l.add(h);for(const u of[-1,1]){const d=new nt(new Tt(.009,.012,.12,6),c);d.rotation.set(Math.PI/2,0,u*.4),d.position.set(u*.035,0,.24),l.add(d)}return l.position.set(0,.1,.2),e.add(l),e.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),e.scale.setScalar(1.3),{group:e,tongue:l}}function CS(){const i=document.createElement("canvas");i.width=i.height=1200;const e=i.getContext("2d"),t=(r,a,o)=>{e.save(),e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.clip(),e.fillStyle="#f7f4ec",e.fillRect(r-o,a-o,o*2,o*2),e.fillStyle="#e6473b",e.fillRect(r-o,a-o,o*2,o),e.fillStyle="#1f2733",e.fillRect(r-o,a-o*.2,o*2,o*.4),e.restore(),e.beginPath(),e.arc(r,a,o*.46,0,Math.PI*2),e.fillStyle="#1f2733",e.fill(),e.beginPath(),e.arc(r,a,o*.3,0,Math.PI*2),e.fillStyle="#f7f4ec",e.fill(),e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.lineWidth=Math.max(2,o*.16),e.strokeStyle="#1f2733",e.stroke()},n=["#26313f","#1f3742","#2d2a42","#3a3327"];e.textBaseline="middle";for(let r=1;r<=100;r++){const a=po(r),o=(a.x+10)*60-60,l=(a.z+10)*60-60,c=Math.floor((r-1)/10),h=(r-1)%10,u=n[(c+h)%2+c%2*2];e.fillStyle=u,e.fillRect(o,l,120,120),e.fillStyle="#8fa2bb3d",e.fillRect(o+5,l+5,110,110),e.fillStyle=u,e.fillRect(o+8,l+8,104,104);const d=e.createLinearGradient(o,l,o,l+120);d.addColorStop(0,"#ffffff1f"),d.addColorStop(1,"#05070d59"),e.fillStyle=d,e.fillRect(o+8,l+8,104,104),t(o+92,l+94,17),e.fillStyle="#ece2cd",e.beginPath(),e.roundRect?e.roundRect(o+14,l+14,r>9?68:52,46,12):e.rect(o+14,l+14,r>9?68:52,46),e.fill(),e.fillStyle="#1b2333",e.font="bold 30px system-ui, sans-serif",e.fillText(String(r),o+23,l+38),(r===1||r===100)&&(e.fillStyle=r===100?"#ff8b79":"#7ee6a6",e.font="bold 15px system-ui, sans-serif",e.fillText(r===100?"FINISH":"START",o+16,l+74)),e.strokeStyle="#0b1220",e.lineWidth=4,e.strokeRect(o+2,l+2,116,116)}const s=new _o(i);return s.colorSpace=At,s.anisotropy=8,s}function RS(){const i=document.createElement("canvas");i.width=i.height=1024;const e=i.getContext("2d");e.fillStyle="#c9c4b6",e.fillRect(0,0,1024,1024),e.fillStyle="#a92e26",e.fillRect(0,0,1024,512),e.fillStyle="#1f2733",e.fillRect(0,480,1024,64),e.beginPath(),e.arc(512,512,492,0,Math.PI*2),e.lineWidth=30,e.strokeStyle="#1f2733",e.stroke();const t=new _o(i);t.colorSpace=At,t.anisotropy=8;const n=new at({color:2041651,roughness:.9});return new nt(new Tt(13.5,13.9,.4,64),[n,new at({map:t,roughness:.85}),n])}const Lr=[{id:25,name:"Pikachu"},{id:133,name:"Eevee"},{id:54,name:"Psyduck"},{id:151,name:"Mew"}],qc=new Et(1,1,1);function PS(i,e,t,n,s,r,a,o){const l=new nt(qc,o);return l.position.set(e,t,n),l.scale.set(s,r,a),i.add(l),l}function LS(){const i=new yt;i.name="Six-sided board die";const e=1.65,t=e/2,n=new at({color:16773327,roughness:.6});PS(i,0,0,0,e,e,e,n);const s={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]},r=new Nt(.105,10,8),a=new at({color:4795688,roughness:.6});for(const[o,l,c]of[[1,"y",1],[6,"y",-1],[3,"z",1],[4,"z",-1],[2,"x",1],[5,"x",-1]])for(const[h,u]of s[o]){const d=new nt(r,a),f=c*(t+.005);l==="y"&&(d.position.set(h*.43,f,u*.43),d.scale.y=.22),l==="z"&&(d.position.set(h*.43,u*.43,f),d.scale.z=.22),l==="x"&&(d.position.set(f,u*.43,h*.43),d.scale.x=.22),i.add(d)}return i.rotation.y=.2,i}function IS(i){return i===6?{x:Math.PI,y:0,z:0}:i===3?{x:-Math.PI/2,y:0,z:0}:i===4?{x:Math.PI/2,y:0,z:0}:i===2?{x:0,y:0,z:Math.PI/2}:i===5?{x:0,y:0,z:-Math.PI/2}:{x:0,y:0,z:0}}function NS(){const i=new qs;i.background=new Ye(1712688);const e=new yt;i.add(e),i.add(new Js(16777215,10860705,2.1));const t=new oi(16773334,2.2);t.position.set(10,40,15),t.target.position.set(0,8,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:80}),t.shadow.normalBias=.03,i.add(t,t.target);const n=CS(),s=new at({color:1778224,roughness:.6}),r=new at({color:2831428,roughness:.9}),a=new at({map:n,roughness:.82}),o=new nt(new Et(21,1.1,21),[s,s,r,s,s,s]);o.position.set(0,7.65,0),e.add(o);for(let x=1;x<=100;x++){const b=po(x),w=new Et(1.94,.3,1.94),M=w.attributes.uv;for(let v=8;v<12;v++)M.setXY(v,(b.x-1+M.getX(v)*2+10)/20,(1-b.z+M.getY(v)*2+8)/20);const E=new nt(w,[r,r,a,r,r,r]);E.position.set(b.x,8.35,b.z),E.castShadow=E.receiveShadow=!0,e.add(E)}const l=RS();l.position.set(0,6.78,0),l.receiveShadow=!0,e.add(l);const c=[2831168,3884631,2304565].map(x=>new at({color:x,roughness:1})),h=new Et(.5,.55,.5);for(let x=0;x<42;x++)for(const b of[-1,1])for(const w of["x","z"]){const M=new nt(h,c[x%3]);M.position.set(w==="x"?-10.25+x*.5:b*10.5,8.13,w==="z"?-10.25+x*.5:b*10.5),M.castShadow=M.receiveShadow=!0,e.add(M)}const u=x=>{const b=po(x);return new B(b.x,TS,b.z)},d=new Nt(1,10,8),f=new Mt,p=[],_=[];for(const[x,[b,w]]of op.entries()){const M=u(b),E=u(w),v=M.clone().lerp(E,.5),y=Md[x%Md.length];v.x+=x%2?1.5:-1.5;const C=new wf([M,v,E]),L=Math.max(16,Math.ceil(C.getLength()/.1)),P=new lu(d,new at({color:new Ye(y).multiplyScalar(.84),roughness:.6}),L+1),F=[];for(let z=0;z<=L;z++){const R=z/L,G=.21*(1-.58*R),ie=C.getTangent(R);F.push({t:R,thickness:G,point:C.getPoint(R),side:new B(-ie.z,0,ie.x).normalize()}),f.position.copy(F[z].point),f.scale.set(G*1.2,G,G*1.2),f.updateMatrix(),P.setMatrixAt(z,f.matrix)}P.castShadow=P.receiveShadow=!0,e.add(P),p.push({body:P,rings:F,phase:x*.9});const{group:N,tongue:O}=AS(y);N.position.set(M.x,8.5,M.z),N.rotation.y=Math.atan2(E.x-M.x,E.z-M.z),e.add(N),_.push({tongue:O,phase:x*.8})}const g=new at({color:8080171}),m=new at({color:16765046});for(const[x,b]of ap){const w=u(x),M=u(b),E=M.clone().sub(w),v=E.length(),y=new yt;y.position.copy(w.clone().lerp(M,.5)),y.position.y=9.12,y.rotation.y=Math.atan2(E.x,E.z);for(const L of[-1,1]){const P=new nt(qc,g);P.scale.set(.1,.1,v),P.position.x=L*.36,y.add(P)}const C=Math.ceil(v/.65);for(let L=0;L<=C;L++){const P=new nt(qc,m);P.scale.set(.8,.08,.1),P.position.z=-v/2+L/C*v,y.add(P)}e.add(y)}const S=LS();return S.position.set(-8,9.4,11.7),e.add(S),{scene:i,models:e,animate:(x=0)=>{for(const{tongue:b,phase:w}of _)b.position.z=.2+Math.max(0,Math.sin(x*3.2+w))*.1;for(const{body:b,rings:w,phase:M}of p){for(let E=0;E<w.length;E++){const v=w[E],y=Math.sin(v.t*7-x*2.1+M);f.position.copy(v.point).addScaledVector(v.side,y*(.08+.3*v.t)),f.position.y+=Math.cos(v.t*7-x*2.1+M)*.02,f.scale.set(v.thickness*1.2,v.thickness,v.thickness*1.2),f.updateMatrix(),b.setMatrixAt(E,f.matrix)}b.instanceMatrix.needsUpdate=!0}},die:S}}const $a=new B(0,8,0),wd=[[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]];function Pl(i,e){const t=po(e),[n,s]=wd[i%wd.length];return new B(t.x+n,8.51,t.z+s)}function DS(i,e){const t=new yt,n=new nt(new Tt(.62,.72,.16,24),new at({color:2373708,roughness:.55}));n.position.y=.08,n.castShadow=n.receiveShadow=!0;const s=new nt(new Bs(.64,.06,8,28),new at({color:e,roughness:.35,metalness:.3}));s.rotation.x=Math.PI/2,s.position.y=.17;const r=new kf().load(i,void 0,void 0,()=>{});r.colorSpace=At,r.magFilter=en;const a=new a0(new gf({map:r,transparent:!0,depthWrite:!1}));return a.scale.set(2,2,1),a.center.set(.5,.16),a.position.y=1.05,t.add(n,s,a),t.userData={sprite:a,texture:r,queue:[],walking:!1,onIdle:null,guard:null,seat:0},t}function US(i){let e;try{e=new Qs({antialias:!0})}catch{return i.innerHTML='<p class="sl-fallback">This browser cannot draw the 3D table. Use a newer browser to play.</p>',null}e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.shadowMap.type=$d,e.toneMapping=Xs;const t=document.createElement("div");t.className="sl-canvas",t.append(e.domElement),i.append(t);const{scene:n,animate:s,die:r}=NS(),a=new Ft(42,1,.1,300);let o=.09,l=.88;const c=29;let h=c,u=null,d=!1;const f=[],p={spin:0,tilt:null,bounce:0};t.addEventListener("pointerdown",E=>{u={x:E.clientX,y:E.clientY},t.setPointerCapture(E.pointerId)}),t.addEventListener("pointermove",E=>{u&&(o-=(E.clientX-u.x)*.006,l=Math.max(.25,Math.min(1.35,l+(E.clientY-u.y)*.005)),u={x:E.clientX,y:E.clientY})});const _=()=>{u=null};t.addEventListener("pointerup",_),t.addEventListener("pointercancel",_),t.addEventListener("wheel",E=>{E.preventDefault(),h=Math.max(17,Math.min(55,h*Math.exp(E.deltaY*.001)))},{passive:!1});function g(){const E=t.clientWidth||320,v=t.clientHeight||320;e.domElement.width!==Math.round(E*e.getPixelRatio())&&e.setSize(E,v,!1),a.aspect=E/v,a.updateProjectionMatrix()}function m(){const E=Math.cos(l);a.position.set($a.x+h*E*Math.sin(o),$a.y+h*Math.sin(l),$a.z+h*E*Math.cos(o)),a.lookAt($a)}function S(E){clearTimeout(E.userData.guard),E.userData.walking=!1;const v=E.userData.onIdle;E.userData.onIdle=null,v?.()}function T(E){const v=E.userData.queue.shift();if(!v){S(E);return}E.userData.move={from:E.position.clone(),to:Pl(E.userData.seat,v.square),t:0,duration:v.duration,arc:v.arc}}function x(E,v){const y=E.userData.move;if(!y)return;y.t+=v;const C=Math.min(1,y.t/y.duration);E.position.lerpVectors(y.from,y.to,C),E.position.y+=Math.sin(C*Math.PI)*y.arc,C>=1&&(E.position.copy(y.to),E.userData.move=null,T(E))}let b=performance.now();function w(E){if(d)return;if(!t.isConnected){M.dispose();return}const v=Math.min(.05,(E-b)/1e3);b=E,g(),m(),s(E/1e3);for(const y of f){const C=1+Math.sin(E/420+y.userData.seat)*.03;y.userData.sprite.scale.set(2*C,2*C,1),x(y,v)}p.spin>0?(p.spin-=v,r.rotation.x+=v*13,r.rotation.y+=v*8,r.rotation.z+=v*5,p.spin<=0&&p.tilt&&r.rotation.set(p.tilt.x,.2,p.tilt.z)):p.bounce>0&&(p.bounce=Math.max(0,p.bounce-v),r.position.y=9.4+Math.sin(p.bounce*12)*p.bounce*.7),e.render(n,a),w.id=requestAnimationFrame(w)}const M={setPieces(E){for(const v of f)v.userData.texture.dispose(),v.removeFromParent();f.length=0,E.forEach((v,y)=>{const C=DS(v.url,v.accent);C.userData.seat=y,f.push(C),n.add(C)})},placePiece(E,v){const y=f[E];y&&(y.userData.queue.length=0,y.userData.move=null,y.userData.walking=!1,y.position.copy(Pl(E,v)))},walk(E,v,y){const C=f[E];if(!C||!v.length){y?.();return}C.userData.queue.push(...v),C.userData.onIdle=y||null,clearTimeout(C.userData.guard);const L=v.reduce((P,F)=>P+F.duration,0);C.userData.guard=setTimeout(()=>{const P=v[v.length-1];C.userData.queue.length=0,C.userData.move=null,C.position.copy(Pl(E,P.square)),S(C)},(L+.4)*1e3),C.userData.walking||(C.userData.walking=!0,T(C))},rollDie(E){p.spin=.75,p.tilt=IS(E),p.bounce=.4},zoom(E){h=E==="in"?Math.max(17,h/1.15):E==="out"?Math.min(55,h*1.15):c,o=E==="fit"?.09:o,l=E==="fit"?.88:l},dispose(){if(!d){d=!0,cancelAnimationFrame(w.id);for(const E of f)E.userData.texture.dispose();e.dispose(),e.forceContextLoss(),t.remove()}}};return g(),m(),w.id=requestAnimationFrame(w),M}const OS=["Blue","Leaf","Ace"],kS=[7,1,4],FS=["Squirtle","Bulbasaur","Charmander"],Ll=[16763653,3886282,4173396,14687019],lp="jesse-snakes-piece-v1";function Ed(){try{const i=Number(localStorage.getItem(lp));if(Lr.some(e=>e.id===i))return i}catch{}return Lr[0].id}function BS(i){const e=i.active(),t=Kn(),n=t?.gameId==="snakes"&&t.mode==="online";return{html:`
      ${li("play")}
      <header class="screen-head">
        <span class="kicker">${ze.ladder} Pokémon Snakes and Ladders</span>
        <h1>Ladder island table</h1>
        <p class="lead">${e?n?`${i.esc(e.name)}, you join the online Snakes and Ladders table. Race the other trainer to square 100. Ladders carry you up. Snakes pull you down.`:`${i.esc(e.name)}, roll the dice and race three rivals to square 100. Ladders carry you up. Snakes pull you down. Drag the table to look around it.`:"Create a trainer before you roll the dice."}</p>
      </header>
      ${e?`
      <div class="sl-layout">
        <section class="panel sl-board-panel">
          <div class="sl-bar">
            <button class="btn primary" type="button" id="roll">${ze.dice} Roll the dice</button>
            <span class="sl-die-readout" aria-label="Last roll"><b id="die">–</b></span>
            <span class="sl-hint" id="hint" role="status"></span>
            <span class="sl-zoom">
              <button class="btn small ghost" type="button" id="zoom-in" aria-label="Zoom in">+</button>
              <button class="btn small ghost" type="button" id="zoom-out" aria-label="Zoom out">−</button>
              <button class="btn small ghost" type="button" id="zoom-fit">Fit</button>
            </span>
          </div>
          <div id="sl-host"></div>
          <p class="sl-help">Drag to turn the table. Scroll or use + / − to zoom.</p>
        </section>

        <aside class="panel sl-side">
          <div class="sl-turn" id="turn" role="status">Your turn</div>
          <label class="sl-pick">
            <span>Your piece</span>
            <select id="piece">
              ${Lr.map(s=>`<option value="${s.id}">${s.name}</option>`).join("")}
            </select>
          </label>
          <div id="seats"></div>
          <h3>Table talk</h3>
          <div class="sl-log" id="log"></div>
          <button class="btn primary wide" type="button" id="new-game" style="margin-top:14px">${n?"Leave table":`${ze.refresh} New game`}</button>
          <button class="btn ghost wide" type="button" data-route="games" style="margin-top:10px">${ze.dice} Choose another game</button>
        </aside>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=O=>s.querySelector(O);let a=n?[e.name,"Online trainer"]:[e.name,...OS],o=n?[Ed(),Lr[1].id]:[Ed(),...kS],l=Sd(a),c=null,h=!1,u=!0,d=null,f=!1,p=null,_="",g=0,m=[],S=null,T=0;const x=US(r("#sl-host")),b=O=>Lr.find(z=>z.id===o[O])?.name||FS[O-1]||"Pokémon";function w(){x&&(x.setPieces(o.map((O,z)=>({url:Xc(O),accent:Ll[z%Ll.length]}))),l.positions.forEach((O,z)=>x.placePiece(z,Math.max(1,O))))}const M=()=>n?Number.isInteger(p?.seat)?p.seat:-1:0,E=()=>n?!!(p?.started&&M()>=0&&p.turn===M()&&!h):l.turn===0&&!l.over&&!h;function v(){return n?f?p?p.result?p.result:M()<0?_||"Looking for the Snakes table…":p.started?p.turn===M()?"Your turn. Tap Roll the dice.":`${a[1-M()]||"The other trainer"} is rolling…`:"Waiting for a second trainer to join the table…":_||"Looking for the Snakes table…":"Connecting to the game server…":l.over?`${a[l.over.winner]} wins the race!`:h?`${a[l.turn]} ${l.dice?"moves":"waits"}…`:l.turn===0?"Your turn":`${a[l.turn]} is rolling…`}function y(){const O=n?Array.isArray(p?.board?.positions)?p.board.positions:[1,1]:l.positions,z=n?p?.started?p.turn:-1:l.turn,R=n?S:l.dice;r("#die").textContent=R??"–",r("#seats").innerHTML=a.map((ie,U)=>{if(n&&U>1)return"";const te=O[U]??0;return`
          <div class="sl-seat${z===U&&!(n?p?.result:l.over)?" is-turn":""}" style="--seat:#${Ll[U].toString(16).padStart(6,"0")}">
            <span class="sl-avatar"><img src="${Xc(o[U])}" alt="" width="96" height="96" /></span>
            <span class="sl-seat-name">${i.esc(ie)}${n&&U===M()?" (you)":""}<small>${i.esc(b(U))} token</small></span>
            <span class="sl-square${te>=Ms?" is-done":""}">${te>=Ms?"100 ✓":Math.max(1,te)}</span>
          </div>`}).join("");const G=r("#turn");G.textContent=v(),G.classList.toggle("is-over",n?!!p?.result:!!l.over),r("#log").innerHTML=(n?m:l.log).slice(0,10).map(ie=>`<p>${i.esc(ie)}</p>`).join(""),r("#roll").disabled=!E(),r("#new-game").textContent=n?p?.result?"Play again":"Leave table":"New game",r("#hint").textContent=n?p?.result?"Tap Play again for a rematch.":E()?"Tap the button to roll.":"":l.over?"Start a new game to play again.":E()?"Tap the button to roll.":`Wait for ${a[l.turn]}.`}function C(O){const z=[];for(let R=O.from+1;R<=O.landing;R++)z.push({square:R,duration:.16,arc:.6});return O.jump&&z.push({square:O.jump,duration:.9,arc:2}),z}function L(O){if(l.over)return;const z=ES(l,O);if(!z.ok)return;h=!0,x?.rollDie(z.die),y();const R=()=>{if(h=!1,!!u){if(y(),l.over){i.toast(O===0?"You win the race!":`${a[O]} wins the race.`);return}l.turn!==0&&(c=setTimeout(()=>L(l.turn),380))}};x?x.walk(O,C(z),R):R()}function P(O){return!d||!f?!1:d.send(O)}function F(O){if(u){if(O.type==="arcadeState"&&O.game==="snakes"){const z=Array.isArray(O.players)?O.players:[],R=Number.isInteger(O.seat)?O.seat:-1;if(R<0){if(p=O,O.locked||O.started){_="A Snakes table is already in play. Waiting for it to close…",y();return}z.length&&Date.now()-g>900?(g=Date.now(),P({type:"arcadeJoin",game:"snakes"})):!z.length&&Date.now()-g>900&&(g=Date.now(),P({type:"arcadeCreate",game:"snakes"})),_="Looking for the Snakes table…",y();return}p=O,_="";const G=O.board||{},ie=Array.isArray(G.positions)?G.positions:[1,1],U=z[R],te=z[1-R];a=[R===0?U?.name||e.name:te?.name||"Online trainer",R===0?te?.name||"Online trainer":U?.name||e.name],l={names:a,positions:ie.map(ne=>Math.max(1,ne)),turn:Number.isInteger(O.turn)?O.turn:0,dice:G.move?.roll??S,over:O.result?{winner:null,text:O.result}:null,log:m},O.log&&m[0]!==O.log&&m.unshift(String(O.log)),O.result&&m[0]!==String(O.result)&&m.unshift(String(O.result)),l.log=m;const de=G.move;if(de&&de.id!==T){T=de.id,S=de.roll,x?.rollDie(de.roll);const ne=[];for(let ge=Math.max(0,de.from)+1;ge<=de.landing;ge++)ne.push({square:Math.max(1,ge),duration:.16,arc:.6});de.to!==de.landing&&ne.push({square:Math.max(1,de.to),duration:.9,arc:2}),ne.length&&x?(h=!0,x.walk(de.seat,ne,()=>{h=!1,u&&(w(),y())})):w()}else w();y();return}if(O.type==="arcadeError"&&(!O.game||O.game==="snakes")){const z=O.error||"The server refused that action.";/already open/i.test(z)?Date.now()-g>900&&(g=Date.now(),P({type:"arcadeJoin",game:"snakes"})):/No open/i.test(z)?(_="A Snakes table is already in play. Waiting for it to close…",Date.now()-g>900&&(g=Date.now(),P({type:"arcadeCreate",game:"snakes"})),y()):(_=z,i.toast(z),y())}}}r("#roll").addEventListener("click",()=>{if(E()){if(n){P({type:"arcadeAction",game:"snakes",action:"roll"});return}L(0)}}),r("#piece").value=String(o[0]),r("#piece").addEventListener("change",O=>{o[0]=Number(O.target.value);try{localStorage.setItem(lp,String(o[0]))}catch{}w(),y()});const N=O=>()=>x?.zoom(O);if(r("#zoom-in").addEventListener("click",N("in")),r("#zoom-out").addEventListener("click",N("out")),r("#zoom-fit").addEventListener("click",N("fit")),r("#new-game").addEventListener("click",()=>{if(n){if(p?.result){P({type:"arcadeRematch",game:"snakes"});return}P({type:"arcadeLeave",game:"snakes"}),i.go("games");return}clearTimeout(c),c=null,h=!1,l=Sd(a),l.positions.forEach((O,z)=>x?.placePiece(z,O)),w(),y(),i.toast("New race. You start.")}),n){r(".sl-pick").hidden=!0,d=To({trainer:e,onOpen(){f=!0,_="",P({type:"arcadePresence",game:"snakes"})},onMessage:F,onClose(){f=!1,_="The game server connection closed. Trying to reconnect…",u&&y()}});const O=setInterval(()=>{!u||!f||p?.started&&M()>=0||P({type:"arcadePresence",game:"snakes"})},2500);this.destroy=()=>{u=!1,clearTimeout(c),clearInterval(O),c=null,p&&M()>=0&&P({type:"arcadeLeave",game:"snakes"}),d?.close(),d=null,x?.dispose()}}else this.destroy=()=>{u=!1,clearTimeout(c),c=null,x?.dispose()};w(),y()}}}const _u=["Launch Wharf","Moss Lane","Seafarer Chest","Pine Lane","Port Duty","Cloud Ferry","Coral Road","Tide Cache","Driftwood Way","Glass Beach","Storm Shelter","Starfall Street","Wind Utility","Aurora Walk","Crystal Court","Moon Rail","Moon Market","Seafarer Chest","Frostpine Road","Willow Gardens","Calm Anchorage","Ember Boulevard","Tide Cache","Sunstone Way","Dragon Gate","Star Rail","Veyxia Plaza","Kingdom Avenue","Water Utility","Jesse Tower","Weather Detour","Crown Heights","Cloud Nine","Seafarer Chest","Moonlit Marina","Azure Rail","Tide Cache","Aurora Crown","Harbor Tax","Summit Estate"],zS=[["brown",["Moss Lane","Pine Lane"],[60,60],[[2,10,30,90,160,250],[4,20,60,180,320,450]],50],["light-blue",["Coral Road","Driftwood Way","Glass Beach"],[100,100,120],[[6,30,90,270,400,550],[6,30,90,270,400,550],[8,40,100,300,450,600]],50],["pink",["Starfall Street","Aurora Walk","Crystal Court"],[140,140,160],[[10,50,150,450,625,750],[10,50,150,450,625,750],[12,60,180,500,700,900]],100],["orange",["Moon Market","Frostpine Road","Willow Gardens"],[180,180,200],[[14,70,200,550,750,950],[14,70,200,550,750,950],[16,80,220,600,800,1e3]],100],["red",["Ember Boulevard","Sunstone Way","Dragon Gate"],[220,220,240],[[18,90,250,700,875,1050],[18,90,250,700,875,1050],[20,100,300,750,925,1100]],150],["yellow",["Veyxia Plaza","Kingdom Avenue","Jesse Tower"],[260,260,280],[[22,110,330,800,975,1150],[22,110,330,800,975,1150],[24,120,360,850,1025,1200]],150],["green",["Crown Heights","Cloud Nine","Moonlit Marina"],[300,300,320],[[26,130,390,900,1100,1275],[26,130,390,900,1100,1275],[28,150,450,1e3,1200,1400]],200],["blue",["Aurora Crown","Summit Estate"],[350,400],[[35,175,500,1100,1300,1500],[50,200,600,1400,1700,2e3]],200]],cp=[];for(const[i,e,t,n,s]of zS)for(let r=0;r<e.length;r++)cp.push({name:e[r],kind:"street",group:i,cost:t[r],rent:n[r][0],rents:n[r],houseCost:s});const Hn=[...cp,...[["Cloud Ferry",5],["Moon Rail",15],["Star Rail",25],["Azure Rail",35]].map(([i,e])=>({name:i,space:e,kind:"railroad",cost:200,rent:25})),...[["Wind Utility",12],["Water Utility",28]].map(([i,e])=>({name:i,space:e,kind:"utility",cost:150,rent:0}))].map(i=>({...i,space:i.space??_u.indexOf(i.name)})).sort((i,e)=>i.space-e.space),It=new Map(Hn.map(i=>[i.space,i])),HS=[{text:"A dragon taxi brings you to Launch Wharf. Collect 200 credits.",move:0},{text:"Ride the sky rail to Moon Rail. Collect 200 credits if you pass Launch Wharf.",nearest:"railroad"},{text:"The cloud ferry takes you to Cloud Ferry. Collect 200 credits if you pass Launch Wharf.",nearest:"railroad"},{text:"Fly to Jesse Tower. Collect 200 credits if you pass Launch Wharf.",move:29},{text:"A favourable wind carries you back three spaces.",back:3},{text:"The harbour patrol escorts you to Storm Shelter. Do not collect 200 credits.",jail:!0},{text:"Repair your airship sails. Pay 25 credits per house and 100 per hotel.",repair:{house:25,hotel:100}},{text:"Collect 50 credits from the travel fund.",gain:50},{text:"The observatory prize pays you 150 credits.",gain:150},{text:"Pay 15 credits for a navigation chart.",pay:15},{text:"Your sky courier licence gets you out of Storm Shelter free.",getOut:!0},{text:"Advance to Aurora Crown. Collect 200 credits if you pass Launch Wharf.",move:37},{text:"Advance to the nearest utility. Rent is ten times the dice total.",nearest:"utility",utilityMultiplier:10},{text:"A ferry fare brings you to the nearest rail. Pay twice its usual rent if owned.",nearest:"railroad",rentMultiplier:2},{text:"Pay 50 credits for harbour improvements.",pay:50},{text:"Collect 100 credits from every other player.",collectEach:100}],GS=[{text:"A home island grant gives you 200 credits.",gain:200},{text:"Your property levy is due. Pay 50 credits.",pay:50},{text:"Advance to Launch Wharf and collect 200 credits.",move:0},{text:"A dragon courier brings you out of Storm Shelter free.",getOut:!0},{text:"The harbour patrol escorts you to Storm Shelter. Do not collect 200 credits.",jail:!0},{text:"Collect 50 credits from every other player.",collectEach:50},{text:"A supply contract pays 100 credits.",gain:100},{text:"Pay 100 credits in island fees.",pay:100},{text:"The island festival awards you 20 credits.",gain:20},{text:"Pay 10 credits for a trail permit.",pay:10},{text:"A building rebate pays you 25 credits.",gain:25},{text:"Pay 40 credits per house and 115 per hotel for repairs.",repair:{house:40,hotel:115}},{text:"The community chest pays you 100 credits.",gain:100},{text:"A bank correction gives you 200 credits.",gain:200},{text:"Pay 50 credits to the island clinic.",pay:50},{text:"Collect 10 credits from every other player.",collectEach:10}],Td=i=>{const e=[...i];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Ad=()=>1+Math.floor(Math.random()*6),up=i=>i.bankrupt.map((e,t)=>e?-1:t).filter(e=>e>=0);function VS(i){const e=Math.max(2,Math.min(8,i));return{positions:Array(e).fill(0),cash:Array(e).fill(1500),owners:Array(40).fill(-1),houses:Array(40).fill(0),mortgages:Array(40).fill(!1),bankrupt:Array(e).fill(!1),jailed:Array(e).fill(!1),jailTurns:Array(e).fill(0),jailCards:Array(e).fill(0),doubles:Array(e).fill(0),getOutCards:Array(e).fill(0),pending:null,phase:"roll",auction:null,debt:null,dice:[0,0],lastRoll:null,move:null,moveCounter:0,rounds:0,housesAvailable:32,hotelsAvailable:12,chance:Td(HS),chest:Td(GS),turnExtra:!1}}function WS(i,e,t=i.dice[0]+i.dice[1],n=1){const s=It.get(e),r=i.owners[e];if(!s||r<0||i.mortgages[e])return 0;if(s.kind==="railroad")return[0,25,50,100,200][i.owners.filter((c,h)=>c===r&&!i.mortgages[h]&&It.get(h)?.kind==="railroad").length]*n;if(s.kind==="utility"){const c=i.owners.filter((h,u)=>h===r&&It.get(u)?.kind==="utility"&&!i.mortgages[u]).length;return t*(c===2?10:4)*n}const a=i.houses[e],o=Hn.filter(c=>c.group===s.group),l=o.every(c=>i.owners[c.space]===r&&!i.mortgages[c.space]);return a===0?s.rent*(l&&o.every(c=>i.houses[c.space]===0)?2:1)*n:s.rents[Math.min(5,a)]*n}function Co(i){const e=i.board,t=up(e);if(t.length<=1){i.result=`${i.players[t[0]??i.turn]?.name||"The bank"} wins Harbour City!`,i.started=!1;return}let n=i.turn;do n=(n+1)%e.positions.length;while(e.bankrupt[n]);i.turn=n,e.phase="roll",e.pending=null,e.auction=null,e.debt=null,e.turnExtra=!1,e.doubles[n]=0,i.log=`${i.players[n].name}’s turn · roll both dice.`}function Ir(i,e,t,n,s=1,r=(t+n*s+40)%40){const a=i.move?.seat===e?i.move:null,o=a?.path?.length?[...a.path]:[t];o.at(-1)!==t&&o.push(t);for(let c=1;c<=n;c++)o.push((t+c*s+40)%40);const l=a?.id||(i.moveCounter||0)+1;i.moveCounter=l,i.move={id:l,seat:e,from:o[0],steps:o.length-1,direction:s,path:o,landing:r,final:r}}function yu(i,e,t){const n=i.board,s=n.positions[e],r=(10-s+40)%40;n.positions[e]=10,Ir(n,e,s,r,1,10),n.jailed[e]=!0,n.jailTurns[e]=0,n.doubles[e]=0,n.turnExtra=!1,n.phase="roll",n.pending=null,n.auction=null,i.log=`${i.players[e].name} ${t} and goes to Storm Shelter.`,Co(i)}function Nr(i,e,t){i.board.cash[e]+=t}function $s(i,e,t,n){const s=i.board;return s.cash[e]>=n?(s.cash[e]-=n,t>=0&&Nr(i,t,n),!0):(s.debt={seat:e,creditor:t,amount:n,returnSeat:i.turn,returnExtra:s.turnExtra,log:`${i.players[e].name} owes ${n} credits.`},s.phase="debt",i.log=s.debt.log,!1)}function hp(i,e,t,n){const s=i.board;for(let r=n;r<s.cash.length;r++)if(r!==e&&!s.bankrupt[r]&&!$s(i,r,e,t))return s.debt.resume={type:"collectEach",actor:e,amount:t,next:r+1},!1;return!0}function Il(i,e){const t=i.board;if(t.debt=null,t.phase="roll",e.resume?.type==="moveAfterJailFee"){i.turn=e.resume.seat,t.bankrupt[i.turn]?Co(i):no(i,i.turn,e.resume.steps,!1);return}if(e.resume?.type==="collectEach"){if(!hp(i,e.resume.actor,e.resume.amount,e.resume.next))return;i.turn=e.resume.actor,Ps(i,i.turn,e.returnExtra);return}i.turn=e.returnSeat,Ps(i,i.turn,e.returnExtra)}function Cd(i,e,t){const n=i.board,s=t==="chance"?n.chance:n.chest,r=s.shift();if(s.push(r),i.log=`${t==="chance"?"Tide Cache":"Seafarer Chest"} · ${r.text}`,r.gain&&Nr(i,e,r.gain),r.pay&&$s(i,e,-1,r.pay),!(r.collectEach&&!hp(i,e,r.collectEach,0))){if(r.getOut&&n.getOutCards[e]++,r.repair){const a=n.houses.reduce((o,l,c)=>o+(n.owners[c]===e?l===5?r.repair.hotel:r.repair.house*l:0),0);a&&$s(i,e,-1,a)}if(r.jail){yu(i,e,"is sent");return}if(r.move!==void 0){const a=n.positions[e],o=r.move,l=(o-a+40)%40;o<a&&Nr(i,e,200),n.positions[e]=o,Ir(n,e,a,l,1,o),to(i,e,o,r.rentMultiplier||1,r.utilityMultiplier||1)}if(r.nearest){let a=r.nearest==="railroad"?[5,15,25,35].find(c=>c>n.positions[e])??5:[12,28].find(c=>c>n.positions[e])??12;a<n.positions[e]&&Nr(i,e,200);const o=n.positions[e],l=(a-o+40)%40;n.positions[e]=a,Ir(n,e,o,l,1,a),to(i,e,a,r.rentMultiplier||1,r.utilityMultiplier||1)}if(r.back){const a=n.positions[e],o=Math.min(40,Math.max(0,Math.trunc(r.back))),l=(a-o+40)%40;n.positions[e]=l,Ir(n,e,a,o,-1,l),to(i,e,l)}}}function to(i,e,t,n=1,s=1){const r=i.board,a=It.get(t);if(a){const o=r.owners[t];if(o<0)r.pending={type:"purchase",seat:e,space:t},r.phase="purchase",i.log+=` ${a.name} is unowned · buy it or start an auction.`;else if(o!==e){const l=a.kind==="utility"&&s>1?(r.dice[0]+r.dice[1])*s:WS(r,t,r.dice[0]+r.dice[1],n);l&&$s(i,e,o,l),i.log+=` ${i.players[e].name} owes ${l} credits rent to ${i.players[o].name}.`}}else t===4||t===38?(r.pending={type:"tax",seat:e,amount:t===4?200:100},r.phase="tax",i.log+=` ${_u[t]} · choose your tax payment.`):t===2||t===17||t===33?Cd(i,e,"chest"):t===7||t===22||t===36?Cd(i,e,"chance"):t===30&&yu(i,e,"is sent")}function Ps(i,e,t){const n=i.board;n.phase==="debt"||n.phase==="purchase"||n.phase==="auction"||n.phase==="trade"||n.phase==="tax"||(t&&!n.jailed[e]&&!n.bankrupt[e]?(n.phase="roll",n.turnExtra=!0,i.log+=" Doubles · roll again."):Co(i))}function no(i,e,t,n=!1){const s=i.board,r=s.positions[e],a=(r+t)%40;a<r&&Nr(i,e,200),s.positions[e]=a,Ir(s,e,r,t,1,a),s.lastRoll=[...s.dice],i.log=`${i.players[e].name} rolled ${s.dice.join(" + ")} and walked to ${_u[a]}.`,s.turnExtra=n,to(i,e,a),i.turn===e&&s.phase==="roll"&&Ps(i,e,n)}function $S(i,e,t,n={}){const s=i.board,r=i.players[e];if(!r||s.bankrupt[e]||s.phase==="auction"&&s.auction?.current!==e||s.phase==="debt"&&s.debt?.seat!==e||!["auction","debt","trade"].includes(s.phase)&&i.turn!==e)return!1;if(t==="roll"&&s.phase==="roll"){s.move=null,s.dice=[Ad(),Ad()];const a=s.dice[0]+s.dice[1],o=s.dice[0]===s.dice[1];if(s.jailed[e]){if(o)s.jailed[e]=!1,s.jailTurns[e]=0,i.log=`${r.name} rolled doubles and left Storm Shelter.`,no(i,e,a,!1);else if(s.jailTurns[e]++,s.jailTurns[e]>=3){if(s.jailed[e]=!1,s.jailTurns[e]=0,!$s(i,e,-1,50))return s.debt.resume={type:"moveAfterJailFee",seat:e,steps:a},!0;i.log=`${r.name} paid 50 credits and left Storm Shelter.`,no(i,e,a,!1)}else i.log=`${r.name} did not roll doubles · ${3-s.jailTurns[e]} try${s.jailTurns[e]===2?"":"s"} left.`;return!0}return o?s.doubles[e]++:s.doubles[e]=0,s.doubles[e]>=3?(yu(i,e,"rolled three doubles"),!0):(no(i,e,a,o),!0)}if(t==="payBail"&&s.phase==="roll"&&s.jailed[e])return s.cash[e]<50?!1:(s.cash[e]-=50,s.jailed[e]=!1,s.jailTurns[e]=0,i.log=`${r.name} paid 50 credits to leave Storm Shelter.`,s.phase="roll",!0);if(t==="useGetOut"&&s.phase==="roll"&&s.jailed[e]&&s.getOutCards[e])return s.getOutCards[e]--,s.jailed[e]=!1,s.jailTurns[e]=0,i.log=`${r.name} used a sky courier card and left Storm Shelter.`,!0;if(s.phase==="purchase"&&s.pending?.seat===e&&t==="buy"){const a=s.pending.space,o=It.get(a);return!o||s.cash[e]<o.cost?!1:(s.cash[e]-=o.cost,s.owners[a]=e,i.log=`${r.name} bought ${o.name} for ${o.cost} credits.`,s.pending=null,s.phase="roll",Ps(i,e,s.turnExtra),!0)}if(s.phase==="tax"&&s.pending?.seat===e&&(t==="taxFixed"||t==="taxPercent")){const a=t==="taxFixed"?s.pending.amount:Math.max(0,Math.floor(s.cash[e]+s.owners.reduce((o,l,c)=>o+(l===e&&It.get(c)?.cost||0),0)+s.houses.reduce((o,l,c)=>o+(s.owners[c]===e?l*(It.get(c)?.houseCost||0):0),0))*.1);return s.pending=null,s.phase="roll",$s(i,e,-1,a)&&(i.log=`${r.name} paid ${a} credits in island tax.`,Ps(i,e,s.turnExtra)),!0}if(s.phase==="purchase"&&s.pending?.seat===e&&(t==="auction"||t==="skip")){const a=s.pending.space;return s.pending=null,s.auction={space:a,current:e,bidders:up(s),passed:[],highBid:0,highSeat:-1,turnSeat:e},s.phase="auction",i.log=`Auction open · bid for ${It.get(a).name}.`,!0}if(s.phase==="auction"&&s.auction?.current===e){const a=s.auction;if(t==="bid"){const l=Number(n.amount);if(!Number.isSafeInteger(l)||l<a.highBid+1||l>s.cash[e])return!1;a.highBid=l,a.highSeat=e,i.log=`${r.name} bid ${l} credits.`}else if(t==="auctionPass")a.passed.push(e),i.log=`${r.name} passed on the auction.`;else return!1;const o=a.bidders.filter(l=>!a.passed.includes(l));if(!o.length||o.length===1&&a.highSeat===o[0]){a.highSeat>=0&&(s.cash[a.highSeat]-=a.highBid,s.owners[a.space]=a.highSeat,i.log+=` ${i.players[a.highSeat].name} won ${It.get(a.space).name} for ${a.highBid}.`);const l=a.turnSeat,c=s.turnExtra;s.auction=null,s.phase="roll",i.turn=l,Ps(i,l,c)}else{let l=(e+1)%s.cash.length;for(;!o.includes(l);)l=(l+1)%s.cash.length;a.current=l}return!0}if(s.phase==="debt"&&s.debt?.seat===e){const a=s.debt;if(t==="mortgage"){const o=Number(n.space),l=It.get(o);return!l||s.owners[o]!==e||s.mortgages[o]||l.kind==="street"&&Hn.some(c=>c.group===l.group&&s.houses[c.space])?!1:(s.mortgages[o]=!0,s.cash[e]+=Math.floor(l.cost/2),i.log=`${r.name} mortgaged ${l.name}.`,s.cash[e]>=a.amount&&(s.cash[e]-=a.amount,a.creditor>=0&&(s.cash[a.creditor]+=a.amount),Il(i,a)),!0)}if(t==="sellHouse"){const o=Number(n.space),l=It.get(o);if(!l||l.kind!=="street"||s.owners[o]!==e||s.houses[o]<=0)return!1;const c=Hn.filter(u=>u.group===l.group),h=Math.max(...c.map(u=>s.houses[u.space]));return s.houses[o]<h?!1:(s.houses[o]===5?(s.houses[o]=4,s.hotelsAvailable++,s.housesAvailable-=4):(s.houses[o]--,s.housesAvailable++),s.cash[e]+=Math.floor(l.houseCost/2),i.log=`${r.name} sold a building on ${l.name}.`,s.cash[e]>=a.amount&&(s.cash[e]-=a.amount,a.creditor>=0&&(s.cash[a.creditor]+=a.amount),Il(i,a)),!0)}if(t==="bankrupt"){s.bankrupt[e]=!0,s.cash[e]=0;for(let o=0;o<40;o++)if(s.owners[o]===e){const l=It.get(o),c=s.houses[o];c&&l?.kind==="street"&&(s.cash[a.creditor>=0?a.creditor:e]+=Math.floor(l.houseCost*(c===5?1:c)/2),c===5?(s.hotelsAvailable++,s.housesAvailable+=4):s.housesAvailable+=c,s.houses[o]=0),a.creditor>=0?s.owners[o]=a.creditor:(s.owners[o]=-1,s.mortgages[o]=!1)}return s.cash[e]=0,i.log=`${r.name} went bankrupt.`,Il(i,a),!0}}if(t==="mortgage"&&i.turn===e){const a=Number(n.space),o=It.get(a);return!o||s.owners[a]!==e||s.mortgages[a]||o.kind==="street"&&Hn.some(l=>l.group===o.group&&s.houses[l.space])?!1:(s.mortgages[a]=!0,s.cash[e]+=Math.floor(o.cost/2),i.log=`${r.name} mortgaged ${o.name}.`,!0)}if(t==="unmortgage"&&i.turn===e){const a=Number(n.space),o=It.get(a),l=o?Math.ceil(o.cost*.55):0;return!o||s.owners[a]!==e||!s.mortgages[a]||s.cash[e]<l?!1:(s.mortgages[a]=!1,s.cash[e]-=l,i.log=`${r.name} unmortgaged ${o.name} for ${l} credits.`,!0)}if(t==="build"&&i.turn===e){const a=Number(n.space),o=It.get(a);if(!o||o.kind!=="street"||s.owners[a]!==e||s.mortgages[a]||s.cash[e]<o.houseCost)return!1;const l=Hn.filter(d=>d.group===o.group);if(!l.every(d=>s.owners[d.space]===e&&!s.mortgages[d.space]))return!1;const c=l.map(d=>s.houses[d.space]),h=Math.min(...c),u=s.houses[a];return u>h||u>=5||u===4&&c.some(d=>d<4)||u===4&&!s.hotelsAvailable||u<4&&!s.housesAvailable?!1:(u===4?(s.housesAvailable+=4,s.hotelsAvailable--):s.housesAvailable--,s.houses[a]++,s.cash[e]-=o.houseCost,i.log=`${r.name} built ${s.houses[a]===5?"a hotel":"a house"} on ${o.name}.`,!0)}if(t==="tradeOffer"&&i.turn===e){const a=Number(n.target),o=n.offer||{},l=n.want||{};if(!Number.isInteger(a)||a===e||a<0||a>=s.cash.length||s.bankrupt[a])return!1;const c=(h,u)=>Number.isInteger(h.cash||0)&&(h.cash||0)>=0&&(h.cash||0)<=s.cash[u]&&Array.isArray(h.spaces||[])&&(h.spaces||[]).every(d=>Number.isInteger(d)&&s.owners[d]===u&&!s.houses[d]);return!c(o,e)||!c(l,a)?!1:(s.pending={type:"trade",from:e,to:a,offer:{cash:o.cash||0,spaces:o.spaces||[]},want:{cash:l.cash||0,spaces:l.spaces||[]}},s.phase="trade",i.log=`${r.name} offered a trade to ${i.players[a].name}.`,!0)}if(t==="tradeRespond"&&s.phase==="trade"&&s.pending?.to===e){const a=s.pending,o=a.from;if(n.accept){s.cash[o]+=a.want.cash-a.offer.cash,s.cash[e]+=a.offer.cash-a.want.cash;for(const l of a.offer.spaces)s.owners[l]=e;for(const l of a.want.spaces)s.owners[l]=o;i.log=`${r.name} accepted the trade.`}else i.log=`${r.name} declined the trade.`;return s.pending=null,s.phase="roll",!0}return t==="endTurn"&&i.turn===e&&s.phase==="roll"&&!s.turnExtra?(Co(i),!0):!1}const XS="you",qS="bot",Rd=()=>1+Math.floor(Math.random()*6);function jS(i="You"){let e=null,t=null;const n=new Set;function s(){return e?{type:"arcadeState",game:"monopoly",started:e.started,players:e.players.map((u,d)=>({id:u.id,name:u.name,seat:d})),seat:0,turn:e.turn,result:e.result||null,log:e.log||"",phase:e.phase||"",board:e.board||null,properties:Hn}:null}function r(){const u=s();for(const d of n)d(u)}function a(){clearTimeout(t),t=null,e={game:"monopoly",players:[{id:XS,name:i},{id:qS,name:"Island Bot"}],started:!0,turn:0,result:null,log:"",phase:"play"};const u=VS(2);e.board=u;let d=[0,1];const f=[[0,0],[0,0]];for(;d.length>1;){const p=d.map(()=>[Rd(),Rd()]);p.forEach((g,m)=>{f[d[m]]=g});const _=Math.max(...p.map(g=>g[0]+g[1]));d=d.filter((g,m)=>p[m][0]+p[m][1]===_)}e.turn=d[0],u.openingRolls=f,e.log=`${e.players[e.turn].name} rolled highest and goes first.`}function o(){const u=e.board;return u.phase==="auction"?u.auction?.current:u.phase==="debt"?u.debt?.seat:e.turn}function l(){if(!e?.started)return;const u=e.board;if(o()===1){if(u.phase==="trade"&&u.pending?.to===1){h(1,"tradeRespond",{accept:!1});return}if(u.phase==="purchase"){const f=It.get(u.pending?.space)?.cost||0;h(1,u.cash[1]>=f+100?"buy":"auction",{})}else if(u.phase==="auction"){const f=It.get(u.auction?.space)?.cost||0,p=Math.min(u.cash[1],f*1.25);u.auction.highBid+1<=p?h(1,"bid",{amount:u.auction.highBid+1}):h(1,"auctionPass",{})}else if(u.phase==="tax"){const f=u.cash[1]+u.owners.reduce((p,_,g)=>p+(_===1&&It.get(g)?.cost||0),0)+u.houses.reduce((p,_,g)=>p+(u.owners[g]===1?_*(It.get(g)?.houseCost||0):0),0);h(1,Math.floor(f*.1)<u.pending.amount?"taxPercent":"taxFixed",{})}else if(u.phase==="debt"){const f=u.owners.findIndex((p,_)=>{const g=It.get(_);return p===1&&!u.mortgages[_]&&!u.houses[_]&&(!g||g.kind!=="street"||!Hn.some(m=>m.group===g.group&&u.houses[m.space]))});if(f>=0)h(1,"mortgage",{space:f});else{const p=u.owners.findIndex((_,g)=>{const m=It.get(g);return _===1&&m?.kind==="street"&&u.houses[g]>0&&u.houses[g]===Math.max(...Hn.filter(S=>S.group===m.group).map(S=>u.houses[S.space]))});p>=0?h(1,"sellHouse",{space:p}):h(1,"bankrupt",{})}}else u.jailed[1]&&u.cash[1]>100?h(1,"payBail",{}):h(1,"roll",{})}}function c(){if(clearTimeout(t),t=null,!e?.started)return;const u=e.board;(u.phase==="trade"?u.pending?.to:o())===1&&(t=setTimeout(()=>{t=null,l()},650))}function h(u,d,f={}){return!e?.started||!$S(e,u,d,f)?!1:(r(),c(),!0)}return{get state(){return s()},subscribe(u){return n.add(u),()=>n.delete(u)},start(){a(),r(),c()},action(u,d){return e?h(0,u,d):!1},rematch(){e?.result&&(a(),r(),c())},stop(){clearTimeout(t),t=null,e=null,n.clear()}}}const KS=4e3,YS=3;function JS(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function ZS(i){const e=i.active(),t=Kn(),n=t?.gameId==="monopoly"?t.mode:"solo";return e?{html:`
      <div class="hz-shell mp-shell">
        <header class="hz-bar mp-bar">
          <span class="mp-mark" aria-hidden="true">⚓</span>
          <div class="hz-title">
            <b>Monopoly · Harbour City</b>
            <small>Waterfront property board</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${i.esc(e.name)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b id="mp-chip">Table</b><small id="mp-chip-note">Lobby</small></span>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="mp-leave" hidden>Leave table</button>
            <button class="btn small primary" type="button" data-route="games">${ze.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage mp-stage">
          <section class="mp-panel" id="mp-panel">
            <div class="mp-panel-inner">
              <span class="mp-kicker">${ze.dice} Monopoly · Harbour City</span>
              <h1>Harbour City table</h1>
              <p class="mp-status" id="mp-status">Connecting to the game server…</p>
              <p class="mp-msg" id="mp-msg" role="status"></p>
              <div class="mp-list" id="mp-list"></div>
              <div class="mp-actions" id="mp-actions"></div>
              <p class="mp-hint">Harbour City supports 2–8 players. Roll the dice, buy or auction properties, build evenly and stay solvent. Solo games use the JesseWorld Island Bot.</p>
            </div>
          </section>
          <iframe id="mp-frame" class="hz-frame mp-frame" src="/monopoly/index.html?v=1" title="Harbour City Monopoly board" hidden></iframe>
        </div>
      </div>
    `,mount(s){const r=U=>s.querySelector(U),a=r("#mp-frame");let o=null,l=!1,c=!0,h=0,u=null,d=null,f=null,p=null,_=null,g=!1,m="",S=!0;function T(U){return o?.readyState!==WebSocket.OPEN?!1:(o.send(JSON.stringify(U)),!0)}function x(){T({type:"identify",token:go(),name:e.name,appearance:so(e.look),level:e.level||1}),T({type:"arcadePresence",game:"monopoly"})}function b(){return p==="solo"?_?.state||null:p==="online"&&f?.board?f:null}function w(){const U=b();!g||!U||!a?.contentWindow||a.contentWindow.postMessage({type:"harbour-city-state",state:{...U,properties:Hn}},location.origin)}function M(){f?.seat>=0&&T({type:"arcadeLeave",game:"monopoly"}),_?.stop(),p="solo",m="",_=jS(e.name),_.subscribe(()=>{!S||p!=="solo"||(_?.state?.board&&w(),L())}),_.start(),L()}function E(){p==="solo"?(_?.stop(),_=null,p=null):p==="online"?(f?.seat>=0&&T({type:"arcadeLeave",game:"monopoly"}),p=null,f=null,T({type:"arcadePresence",game:"monopoly"})):f?.seat>=0&&(T({type:"arcadeLeave",game:"monopoly"}),f=null,T({type:"arcadePresence",game:"monopoly"})),m="",L()}function v(U,te={}){if(p==="solo"){_?.action(U,te),L();return}p==="online"&&T({type:"arcadeAction",game:"monopoly",action:U,...te})}function y(){if(p==="solo"){_?.rematch(),L();return}p==="online"&&T({type:"arcadeRematch",game:"monopoly"})}function C(){const U=f,te=Array.isArray(U?.players)?U.players:[],de=Number.isInteger(U?.seat)&&U.seat>=0,ne=!!U?.locked,ge=te.length>0&&!U?.started&&!U?.result,se=r("#mp-status");se.textContent=l?de?"You are at the Harbour City table.":ne?"A table is in play. Join after this round.":ge?"A table is open in Harbour City.":"Game server connected. No open table.":"Game server offline. Solo play still works.",r("#mp-msg").textContent=m||U?.message||"";const le=r("#mp-list");le.innerHTML=te.length?`<p class="sub" style="margin:0;font-size:12px">${ne||U?.started?"Table in play":"Waiting for players"}</p>`+te.map((Se,ve)=>`<div class="mp-seat${ve===U.seat?" is-you":""}"><span>${ve===0?"👑 Host":`Seat ${ve+1}`}</span><b>${i.esc(Se.name)}${ve===U.seat?" (you)":""}</b></div>`).join(""):"";const fe=r("#mp-actions");fe.replaceChildren();const Te=(Se,ve,{className:be="ghost",disabled:k=!1}={})=>{const J=document.createElement("button");J.type="button",J.className=`btn ${be}`,J.textContent=Se,J.disabled=k,J.addEventListener("click",ve),fe.append(J)};if(de&&ge){if(U.seat===0)Te(`Start game · ${te.length}/8 players`,()=>{m="",T({type:"arcadeStart",game:"monopoly"})},{className:"primary",disabled:te.length<2});else{const Se=document.createElement("p");Se.className="sub",Se.style.cssText="margin:0;font-size:13px;color:var(--muted)",Se.textContent="Waiting for the host to start the game.",fe.append(Se)}Te("Leave table",E);return}Te("Play solo vs Island Bot",M,{className:n==="solo"?"primary":"blue"}),Te("Host multiplayer table",()=>{m="",T({type:"arcadeCreate",game:"monopoly",ai:!1})||(m="The game server is offline. Try again in a moment."),L()},{className:"primary",disabled:!l||ne||ge}),Te(ge?`Join table · ${te.length}/8 seats`:"Join open table",()=>{m="",T({type:"arcadeJoin",game:"monopoly"})||(m="The game server is offline. Try again in a moment."),L()},{className:"blue",disabled:!l||ne||!ge||te.length>=8})}function L(){if(!S)return;const U=b(),te=!!(U?.board&&(U.started||U.result));r("#mp-panel").hidden=te,a.hidden=!te,r("#mp-leave").hidden=!te;const de=r("#mp-chip"),ne=r("#mp-chip-note");te?(de.textContent=U.result?"Game over":`${U.players.length} players`,ne.textContent=p==="solo"?"Solo vs Bot":"Online table"):Number.isInteger(f?.seat)&&f.seat>=0?(de.textContent=`${f.players.length}/8 players`,ne.textContent="Table open"):(de.textContent="Table",ne.textContent=l?"Ready":"Offline"),te?w():C()}let P=0;function F(U){if(!(n!=="online"||p==="solo")&&!(!U||!Array.isArray(U.players))){if(U.seat>=0){U.seat===0&&!U.started&&!U.result&&U.players.length>=2&&T({type:"arcadeStart",game:"monopoly"});return}U.started||U.locked||Date.now()-P<900||(P=Date.now(),U.players.length?T({type:"arcadeJoin",game:"monopoly"}):T({type:"arcadeCreate",game:"monopoly",ai:!1}))}}function N(U){let te;try{te=JSON.parse(U.data)}catch{return}if(!(!te||typeof te!="object")){if(te.type==="arcadeState"&&te.game==="monopoly"){f=te,m="",p==="online"&&!(te.started||te.result)&&(p=null),p!=="solo"&&te.seat>=0&&(te.started||te.result)&&(p="online"),F(te),L();return}te.type==="arcadeError"&&(!te.game||te.game==="monopoly")&&(m=te.error||"The server refused that action.",L())}}function O(){clearTimeout(u),!(!S||!c||h>=YS)&&(h+=1,u=setTimeout(()=>{S&&c&&z()},6e3))}function z(){if(!S||!c||o&&(o.readyState===WebSocket.OPEN||o.readyState===WebSocket.CONNECTING))return;try{o=new WebSocket(JS())}catch{l=!1,L(),O();return}const U=o;d=setTimeout(()=>{U.readyState!==WebSocket.OPEN&&U.close()},KS),U.addEventListener("open",()=>{clearTimeout(d),S&&(l=!0,h=0,x(),L())}),U.addEventListener("message",N),U.addEventListener("close",te=>{if(clearTimeout(d),o===U){if(o=null,l=!1,te.code===4403){S=!1,c=!1,bi();return}S&&(L(),O())}}),U.addEventListener("error",()=>{})}function R(U){if(U.origin!==location.origin||U.source!==a?.contentWindow)return;const te=U.data;te?.type==="harbour-city-ready"?(g=!0,w()):te?.type==="harbour-city-action"?v(te.action,te.data||{}):te?.type==="harbour-city-rematch"&&y()}window.addEventListener("message",R),a.addEventListener("load",()=>{g=!0,w()}),r("#mp-leave").addEventListener("click",E);function G(){S&&l&&p!=="solo"&&T({type:"arcadePresence",game:"monopoly"})}const ie=setInterval(G,3e3);window.addEventListener("focus",G),L(),z(),this.destroy=()=>{S=!1,c=!1,clearTimeout(u),clearTimeout(d),clearInterval(ie),window.removeEventListener("focus",G),window.removeEventListener("message",R),f?.seat>=0&&T({type:"arcadeLeave",game:"monopoly"}),_?.stop(),_=null,o&&(o.onclose=null,o.close(),o=null)}}}:{html:`
        <section class="panel">
          <div class="empty-state">
            <p style="margin:0 0 12px">Create a trainer before you play Monopoly.</p>
            <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
          </div>
        </section>`,mount(){}}}function QS(i){const e=i.active(),t=Kn(),n=t?.gameId==="yugioh"&&t.mode==="online";return{html:`
      ${li("play")}
      <header class="screen-head">
        <span class="kicker">${ze.duel} Yu-Gi-Oh!</span>
        <h1>Yu-Gi-Oh! duel table</h1>
        <p class="lead">${e?n?`${i.esc(e.name)}, you join the online duel table. Draw, normal summon one monster, then attack.`:`${i.esc(e.name)}, the duel table opens for two online duelists. Host a game, or join a trainer who is waiting.`:"Create a trainer before you sit at the duel table."}</p>
      </header>
      ${e?`
      <div class="ygo-layout">
        <section class="panel ygo-panel">
          <div class="ygo-top">
            <div>
              <h2>Duel table</h2>
              <p class="sub" id="ygo-status" role="status">Connecting to the game server…</p>
            </div>
            <div class="ygo-top-actions">
              <button class="btn small ghost" type="button" id="ygo-leave">Leave table</button>
              <button class="btn small primary" type="button" data-route="games">${ze.dice} Games</button>
            </div>
          </div>
          <div id="ygo-table"></div>
        </section>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=v=>s.querySelector(v),a=r("#ygo-status"),o=r("#ygo-table");let l=!0,c=null,h=!1,u=null,d="",f=0,p=0;function _(v){return!c||!h?!1:c.send(v)}function g(){!l||!h||u?.started&&u?.seat>=0&&!u?.result||Date.now()-p<700||(p=Date.now(),_({type:"arcadePresence",game:"duel"}))}function m(v){!v||!Array.isArray(v.players)||v.seat>=0||v.started||v.locked||Date.now()-f<900||(f=Date.now(),v.players.length?_({type:"arcadeJoin",game:"duel"}):_({type:"arcadeCreate",game:"duel"}))}function S(v,y={}){const{actions:C="",mine:L=!1}=y,P=v.image||(v.id?`/api/cards/images/${v.id}.jpg`:"");return`
          <article class="ygo-card${v.attacked?" is-spent":""}${L?" is-mine":""}">
            <div class="ygo-card-art">
              ${P?`<img src="${i.esc(P)}" alt="${i.esc(v.name||"Card")}" loading="lazy" decoding="async" />`:""}
            </div>
            <b class="ygo-card-name">${i.esc(v.name||"Card")}</b>
            <span class="ygo-card-stats"><span>ATK ${i.esc(v.atk??"?")}</span><span>DEF ${i.esc(v.def??"?")}</span></span>
            ${C}
          </article>`}function T(v,y){const C=Array.isArray(v)?v:[],L=Math.max(5,C.length);let P="";for(let F=0;F<L;F++){const N=C[F];if(!N){P+=`<div class="ygo-slot" aria-hidden="true"><span>MONSTER</span><small>${F+1}</small></div>`;continue}let O="";const z=u.turn===u.seat;if(y&&z&&!N.attacked){const G=Array.isArray(u.opponentField)?u.opponentField:[];G.length?O=`<div class="ygo-card-actions">${G.map((ie,U)=>`<button type="button" class="btn small red" data-ygo="attack" data-index="${F}" data-target="${U}">Hit ${U+1}</button>`).join("")}</div>`:O=`<div class="ygo-card-actions"><button type="button" class="btn small red" data-ygo="attack" data-index="${F}">Direct attack</button></div>`}P+=S(N,{actions:O,mine:y})}return`<div class="ygo-field">${P}</div>`}function x(v,y,C){const L=u.players?.[v]?.name||(C?e.name:"Rival"),P=u.lp?.[v]??8e3,F=u.deckCounts?.[v]??0,N=u.turn===v&&u.started&&!u.result;return`
          <section class="ygo-side${C?" is-you":" is-rival"}${N?" is-active":""}">
            <header class="ygo-side-head">
              <span class="ygo-duelist">${C?"◈":"◆"} ${i.esc(L)}${C?" (you)":""}</span>
              <span class="ygo-deck">Deck ${i.esc(F)}</span>
            </header>
            <div class="ygo-lp">
              <span class="ygo-lp-label">LIFE POINTS</span>
              <b class="ygo-lp-value">${i.esc(P)}</b>
            </div>
            <div class="ygo-lp-track"><i style="width:${Math.max(0,Math.min(100,P/8e3*100))}%"></i></div>
            ${T(y,C)}
          </section>`}function b(){if(!l)return;const v=u;let y;if(d?y=d:h?v?v.phase==="loading"?y="Shuffling the decks from the card database…":v.result?y=v.result:v.started?v.seat<0?y="Watching this duel. Wait for the table to open.":v.turn===v.seat?y=v.log||"Your turn. Summon a monster, attack, or end your turn.":y=`Opponent is thinking…${v.log?` ${v.log}`:""}`:y=v.locked?"A duel is in play. Waiting for it to finish…":"Waiting for a second duelist to join the table…":y="Looking for the Yu-Gi-Oh! duel table…":y="Connecting to the game server…",a.textContent=y,!v){o.innerHTML='<div class="ygo-waiting"><span class="ball small spin" aria-hidden="true"></span><p>Opening the duel table…</p></div>';return}if(v.result){o.innerHTML=`
            <div class="ygo-result">
              <h2>${i.esc(v.result)}</h2>
              <p class="sub">${v.seat>=0?"Start a rematch, or leave the table.":"Wait for the table to open for a new duel."}</p>
              <div class="ygo-result-actions">
                ${v.seat>=0?'<button class="btn primary" type="button" data-ygo="rematch">Play again</button>':""}
                <button class="btn ghost" type="button" data-ygo="leave">Back to Games</button>
              </div>
            </div>`;return}if(!v.started||v.seat<0||v.phase==="loading"&&!Array.isArray(v.hand)){const z=(v.players||[]).map(R=>R.name||"Duelist");o.innerHTML=`
            <div class="ygo-waiting">
              <span class="ball small spin" aria-hidden="true"></span>
              <p>${v.locked?"A duel is already in play. You join when it ends.":"Waiting for another trainer to join the duel table…"}</p>
              ${z.length?`<p class="sub">At the table: ${i.esc(z.join(", "))}</p>`:""}
            </div>`;return}const C=v.seat,L=1-C,P=v.turn===C&&!v.result,F=Array.isArray(v.field)?v.field:[],N=Array.isArray(v.hand)?v.hand:[],O=P&&N.length>0&&F.length<5&&!v.summoned;o.innerHTML=`
          <div class="ygo-arena">
            ${x(L,v.opponentField||[],!1)}
            <div class="ygo-vs">VS</div>
            ${x(C,F,!0)}
            <div class="ygo-hand-wrap">
              <h3 class="ygo-hand-title">YOUR HAND · ${N.length} CARD${N.length===1?"":"S"}</h3>
              <div class="ygo-hand">
                ${N.length?N.map((z,R)=>S(z,{mine:!0,actions:`<button type="button" class="btn small primary ygo-summon" data-ygo="summon" data-index="${R}"${O?"":" disabled"}>Normal summon</button>`})).join(""):'<p class="sub">No cards in hand.</p>'}
              </div>
            </div>
            <div class="ygo-controls">
              <button class="btn ${P?"primary":"ghost"}" type="button" id="ygo-end"${P?"":" disabled"}>${P?"End turn":"Waiting for rival…"}</button>
              <button class="btn ghost" type="button" data-ygo="leave">Leave table</button>
            </div>
            <p class="ygo-hint">Starter duel rules: normal summon one monster per turn, then attack. Card artwork and stats come from YGOPRODeck; complex card effects are not simulated.</p>
          </div>`}function w(v){if(l){if(v.type==="arcadeState"&&v.game==="duel"){u=v,d="",m(v),b();return}if(v.type==="arcadeError"&&(!v.game||v.game==="duel")){const y=v.error||"The server refused that action.";if(/already open|No open seats/i.test(y)){d="",f=0,Date.now()-p>900&&(p=Date.now(),/No open seats/i.test(y)&&_({type:"arcadePresence",game:"duel"}));return}d=y,i.toast(y),b()}}}function M(){u?.seat>=0&&_({type:"arcadeLeave",game:"duel"}),i.go("games")}o.addEventListener("click",v=>{const y=v.target.closest("button[data-ygo]");if(!y||y.disabled)return;const C=y.dataset.ygo;if(C==="leave"){M();return}if(C==="rematch"){_({type:"arcadeRematch",game:"duel"});return}if(C==="summon"){_({type:"arcadeAction",game:"duel",action:"summon",index:Number(y.dataset.index)});return}if(C==="attack"){const L=Number(y.dataset.index),P=y.dataset.target;_({type:"arcadeAction",game:"duel",action:"attack",index:L,...P===void 0?{}:{target:Number(P)}})}}),o.addEventListener("click",v=>{const y=v.target.closest("#ygo-end");!y||y.disabled||_({type:"arcadeAction",game:"duel",action:"end"})}),r("#ygo-leave").addEventListener("click",M),c=To({trainer:e,onOpen(){h=!0,d="",g(),b()},onMessage:w,onClose(v){if(h=!1,v==="blocked"){l=!1;return}d="The game server connection closed. Trying to reconnect…",l&&b()}});const E=setInterval(g,2500);this.destroy=()=>{l=!1,clearInterval(E),u?.seat>=0&&_({type:"arcadeLeave",game:"duel"}),c?.close(),c=null},b()}}}const Dr=2*Math.PI*220,_s=10,eM=["Oval","Peanut","Triangle","Cloverleaf","Star","Serpent","Diamond"],tM=["mountain","ice","desert","space"],xi=tM.flatMap((i,e)=>eM.map((t,n)=>({id:`${i}-${n}`,name:`${i[0].toUpperCase()+i.slice(1)} ${t}`,theme:i,shape:n,tunnels:n%2===1||n===6,grip:i==="ice"?.38:1,gravity:i==="space"?9:22,road:i==="ice"?11987706:i==="desert"?12094293:i==="space"?3355732:4411483,sky:i==="space"?395550:i==="desert"?15779731:i==="ice"?12181232:9557997,ground:i==="space"?527128:i==="desert"?13081186:i==="ice"?10406876:4165466}))),xn=i=>xi.find(e=>e.id===i)||xi[0],Gn=[{id:"comet",name:"Comet GT",body:"coupe",description:"GT3-style endurance racer",color:2546139,speed:60,boost:80,acceleration:.65,steering:22},{id:"viper",name:"Viper Sprint",body:"supercar",description:"Low, wide GT prototype racer",color:16734542,speed:65,boost:86,acceleration:.56,steering:18},{id:"ridge",name:"Ridge Rally",body:"rally",description:"Group A-style turbo rally car",color:16764492,speed:56,boost:75,acceleration:.8,steering:27},{id:"thunder",name:"Thunder GT",body:"muscle",description:"Mustang-style V8 Trans-Am racer",color:8874479,speed:62,boost:82,acceleration:.85,steering:20}],Mi=i=>Gn.find(e=>e.id===i)||Gn[0],dp={comet:"/models/racing/cars/gt-race-car.glb",viper:"/models/racing/cars/drift-sedan.glb",ridge:"/models/racing/cars/group-b-rally-car.glb",thunder:"/models/racing/cars/drag-racing-muscle-car.glb"};function nM(i=[]){return Array.from({length:8},(e,t)=>{const n=Mi(i[t]?.car||Gn[t%Gn.length].id);return{player:t<i.length,car:n.id,lane:(t%3-1)*9,offset:(t%3-1)*9,distance:-Math.floor(t/3)*10,speed:0,pace:48+t*2,seed:t,side:0,height:0,vy:0,roll:0,falling:0,respawns:0,weapon:null,ammo:0,boostEnergy:100,boosting:!1,fireCooldown:0,shotFlash:0,pickupNotice:0,projectiles:[],damage:0,knockouts:0,spinTime:0,spinCooldown:0,protection:2}})}function On(i,e=0,t=xi[0]){const n=i/Dr*Math.PI*2,s=t.shape,r=c=>220+(s===0?0:Math.sin(c*(s===1?2:s===2?3:s===3?4:s===4?5:s===5?6:4))*(s===6?18:24)),a=c=>Math.sin(c)*r(c)*(s===0?1.25:1),o=c=>Math.cos(c)*r(c)*(s===0?.8:1),l=Math.atan2(a(n+.001)-a(n-.001),o(n+.001)-o(n-.001));return{x:a(n)-Math.cos(l)*e,z:o(n)+Math.sin(l)*e,y:90+Math.sin(n*3)*(t.theme==="mountain"?16:3),yaw:l}}function Pd(i){return Math.max(1,Math.min(_s,Math.floor(Math.max(0,i)/Dr)+1))}function fp(){return typeof window>"u"?!1:typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth||1024,window.innerHeight||768)<760}function vr(i){i.traverse(e=>{if(e.geometry?.dispose(),e.material)for(const t of Array.isArray(e.material)?e.material:[e.material]){for(const n of Object.values(t))n?.isTexture&&n.dispose();t.dispose()}})}function iM(i){const e=new yt,t=i.color,n=new nt(new Et(1.9,.75,4.2),new at({color:t,roughness:.45,metalness:.2}));n.position.y=.65;const s=new nt(new Et(1.55,.55,1.9),new at({color:1845043,roughness:.25,metalness:.4}));s.position.set(0,1.2,-.15);const r=new Tt(.42,.42,.32,fp()?8:14),a=new at({color:1119e3,roughness:.85});for(const[o,l]of[[-1,1.35],[1,1.35],[-1,-1.35],[1,-1.35]]){const c=new nt(r,a);c.rotation.z=Math.PI/2,c.position.set(o,.42,l),e.add(c)}return e.add(n,s),e}function sM(i,e=4.7){const t=i.clone(!0);t.updateMatrixWorld(!0);const s=new tn().setFromObject(t).getSize(new B),r=Math.max(s.x,s.y,s.z)||1;t.scale.setScalar(e/r),t.updateMatrixWorld(!0);const a=new tn().setFromObject(t),o=a.getCenter(new B);return t.position.x-=o.x,t.position.z-=o.z,t.position.y-=a.min.y,t}function rM(i,{onContextLost:e=()=>{}}={}){const t=fp(),n=t?140:300,s=t?28:56,r=t?85e4:24e5;let a;try{a=new Qs({antialias:!t,alpha:!1,powerPreference:"high-performance"})}catch{return i.innerHTML='<p class="race-fallback">This browser cannot draw the 3D race. Use a newer browser to play.</p>',null}a.shadowMap.enabled=!1,a.toneMapping=Xs,a.outputColorSpace=At;const o=document.createElement("div");o.className="race-canvas",o.append(a.domElement),i.append(o);const l=new qs,c=new Ft(66,16/9,.1,4e3);l.add(new Js(15333119,4872762,1.25));const h=new oi(16773590,2.2);h.position.set(180,260,-120),l.add(h);const u=new yt;l.add(u);let d=null,f=null;const p=Array.from({length:8},()=>{const ne=new yt;return ne.visible=!1,l.add(ne),{group:ne,key:null,model:null,typeId:null}}),_=new Map,g=new Map,m=new Set,S=new wo;function T(ne){return g.has(ne)||g.set(ne,iM(Mi(ne))),g.get(ne).clone(!0)}function x(ne){for(const ge of ne){const se=dp[ge];!se||_.has(ge)||m.has(ge)||(m.add(ge),S.loadAsync(se).then(le=>{if(L){vr(le.scene);return}_.set(ge,le.scene);for(const fe of p)fe.typeId===ge&&b(fe,ge)}).catch(()=>{}).finally(()=>m.delete(ge)))}}function b(ne,ge){const se=_.has(ge),le=se?`model:${ge}`:`fallback:${ge}`;if(ne.typeId=ge,ne.key===le)return;ne.key=le,ne.group.clear();const fe=se?sM(_.get(ge)):T(ge);fe.userData.carId=ge,ne.model=fe,ne.group.add(fe)}function w(ne){u.traverse(vr),u.clear(),f&&(l.remove(f),f.geometry.dispose(),f.material.dispose(),f=null),d=ne,l.background=new Ye(ne.sky),l.fog=new au(ne.sky,320,1250);const ge=[],se=[],le=[];for(let ae=0;ae<=n;ae++){const _e=ae/n*Dr,me=On(_e,-15,ne),we=On(_e,15,ne);ge.push(me.x,me.y+.06,me.z,we.x,we.y+.06,we.z);const Ke=ae/n*60;if(se.push(0,Ke,1,Ke),ae<n){const Ge=ae*2;le.push(Ge,Ge+2,Ge+1,Ge+1,Ge+2,Ge+3)}}const fe=new Ot;fe.setAttribute("position",new bt(ge,3)),fe.setAttribute("uv",new bt(se,2)),fe.setIndex(le),fe.computeVertexNormals();const Te=new nt(fe,new at({color:ne.road,roughness:.9,side:cn}));u.add(Te);for(const ae of[-14,14]){const _e=[],me=[];for(let Ge=0;Ge<=n;Ge++){const D=Ge/n*Dr,A=On(D,ae-.35,ne),$=On(D,ae+.35,ne);if(_e.push(A.x,A.y+.1,A.z,$.x,$.y+.1,$.z),Ge<n){const K=Ge*2;me.push(K,K+2,K+1,K+1,K+2,K+3)}}const we=new Ot;we.setAttribute("position",new bt(_e,3)),we.setIndex(me),we.computeVertexNormals();const Ke=new nt(we,new Mn({color:15262930,side:cn}));u.add(Ke)}f=new nt(new Fs(8e3,8e3),new at({color:ne.ground,roughness:1})),f.rotation.x=-Math.PI/2,f.position.y=68,l.add(f);const Se=new Bn(2.4,8,5),ve=new at({color:ne.theme==="space"?5070783:3111493,roughness:.85}),be=new lu(Se,ve,s),k=new Mt;for(let ae=0;ae<s;ae++){const _e=ae/s*Dr,me=ae%2?25:-25,we=On(_e,me,ne);k.position.set(we.x,we.y+4,we.z),k.rotation.set(0,we.yaw,0),k.updateMatrix(),be.setMatrixAt(ae,k.matrix)}be.instanceMatrix.needsUpdate=!0,u.add(be);const J=new Fs(30,2.4),oe=new Mn({color:16777215,side:cn}),re=new Mn({color:1118481,side:cn});for(let ae=0;ae<10;ae++){const _e=new nt(J,ae%2?oe:re);_e.scale.x=.2;const me=On(0,-13.5+ae*3,ne);_e.position.set(me.x,me.y+.12,me.z),_e.rotation.x=-Math.PI/2,_e.rotation.z=-me.yaw,u.add(_e)}}function M(ne,ge=0){const se=ne?.[ge]?.car||ne?.[0]?.car;t?se&&x([se]):x(Gn.map(le=>le.id)),p.forEach((le,fe)=>{const Te=ne?.[fe];if(!Te){le.group.visible=!1,le.typeId=null;return}b(le,Mi(Te.car).id),le.group.visible=!0})}const E=new B;function v(ne,ge,se){const le=d||xn();for(let fe=0;fe<p.length;fe++){const Te=p[fe],Se=ne?.[fe];if(!Se){Te.group.visible=!1;continue}const ve=On(Se.distance||0,Se.offset||0,le),be=Math.max(0,Se.height||0),k=Math.max(0,.09*(1-((Se.offset||0)/15)**2));E.set(ve.x,ve.y+be+(be>.05?0:k),ve.z),Te.group.position.lerp(E,se?1:1-Math.exp(-ge*22)),Te.group.rotation.set(0,ve.yaw-(Se.side||0)*.025+(Se.spinTime>0?Se.spinTime*Math.PI*10:0),Se.roll||0),Te.group.visible=!(Se.falling>0)&&!(Se.protection>0&&Math.floor(performance.now()/100)%2)}}let y=1,C=0,L=!1,P=!1,F=!1;function N(){const ne=Math.max(1,i.clientWidth),ge=Math.max(1,i.clientHeight),se=t?1:Math.min(window.devicePixelRatio||1,2),le=Math.sqrt(r/(ne*ge));return Math.max(.6,Math.min(se*y,le*y))}function O(){const ne=Math.max(1,i.clientWidth),ge=Math.max(1,i.clientHeight);a.setPixelRatio(N()),a.setSize(ne,ge,!1),c.aspect=ne/ge,c.updateProjectionMatrix()}function z(ne){!isFinite(ne)||ne<=0||(ne>.04?(C+=1,C>(t?30:50)&&y>.6&&(y=Math.max(.6,y-.15),C=0,O())):C>0&&(C-=1))}const R=a.domElement,G=ne=>{ne.preventDefault(),P=!0,e()},ie=()=>{P=!1,F=!1};R.addEventListener("webglcontextlost",G),R.addEventListener("webglcontextrestored",ie);const U=typeof ResizeObserver=="function"?new ResizeObserver(O):null;U?.observe(i),window.addEventListener("resize",O),O();const te=new B,de=new B;return{setTrack(ne){const ge=xn(ne);d&&d.id===ge.id||(w(ge),F=!1)},setCars(ne,ge=0){M(ne,ge)},isLost(){return P},update(ne,ge,se,le){if(L||P)return;const fe=d||xn();try{if(!le||!ge?.length){a.render(l,c);return}z(ne),v(ge,ne,!F);const Te=Math.min(Math.max(ne,0),.1),Se=ge[se]||ge[0],ve=On(Se.distance||0,Se.offset||0,fe),be=On((Se.distance||0)-24,(Se.offset||0)*.5,fe),k=On((Se.distance||0)+18,(Se.offset||0)*.6,fe);te.set(be.x,be.y+12+Math.max(0,Se.height||0)*.4,be.z),de.set(k.x,ve.y+3+Math.max(0,Se.height||0)*.4,k.z),F?c.position.lerp(te,1-Math.exp(-Te*8)):(c.position.copy(te),F=!0),c.lookAt(de),a.render(l,c)}catch{P=!0,e()}},dispose(){if(!L){L=!0,U?.disconnect(),window.removeEventListener("resize",O),R.removeEventListener("webglcontextlost",G),R.removeEventListener("webglcontextrestored",ie),u.traverse(vr),u.clear(),f?.geometry.dispose(),f?.material.dispose(),f=null;for(const ne of _.values())vr(ne);_.clear();for(const ne of g.values())vr(ne);g.clear(),p.forEach(ne=>{ne.group.clear(),ne.group.removeFromParent(),ne.model=null}),a.dispose(),a.forceContextLoss?.(),o.remove()}}}}const pp={missile:{name:"Missiles",ammo:6,damage:45,interval:.8,range:180,color:16749904},laser:{name:"Lasers",ammo:16,damage:24,interval:.35,range:150,color:5764607},gun:{name:"Machine gun",ammo:60,damage:8,interval:.09,range:95,color:16769899}},aM=Array.from({length:16},(i,e)=>({id:e,fraction:(e+1)/17,offset:[-9,0,9,0][e%4],kind:["missile","laser","gun","boost"][e%4]}));function Ld(i,e,t){e.falling||e.protection||(e.damage=Math.min(100,(e.damage||0)+t),e.damage>=100&&(e.falling=.01,i.knockouts=(i.knockouts||0)+1))}function oM(i,e,t){if(!(i.falling||i.height>4))for(const n of aM){const r=(Math.floor((e-n.fraction*t)/t)+1+n.fraction)*t;r>e&&r<=i.distance&&Math.abs(i.offset-n.offset)<4&&(n.kind==="boost"?i.boostEnergy=100:(i.weapon=n.kind,i.ammo=pp[n.kind].ammo,i.fireCooldown=0),i.pickupKind=n.kind,i.pickupNotice=2)}}function lM(i,e,t,n){const s=(r,a)=>((a-r)%n+n)%n;for(const r of i){r.fireCooldown=Math.max(0,(r.fireCooldown||0)-e),r.shotFlash=Math.max(0,(r.shotFlash||0)-e),r.pickupNotice=Math.max(0,(r.pickupNotice||0)-e);const a=r.projectiles||(r.projectiles=[]);for(const h of a){const u=i[h.target];u&&!u.falling&&(h.offset+=(u.offset-h.offset)*Math.min(1,e*3));const d=h.distance;h.distance+=180*e,h.life-=e;for(const f of i)if(f!==r&&!f.falling&&!f.protection&&Math.abs(f.height-h.height)<3&&Math.abs(f.offset-h.offset)<3&&s(d,f.distance)<=h.distance-d+2){Ld(r,f,45),h.life=0;break}}if(r.projectiles=a.filter(h=>h.life>0),r.falling)continue;const o=typeof t=="function"?t(r):t,l=pp[r.weapon];if(!l||r.ammo<=0||r.fireCooldown>0||!(!r.player||o.fire))continue;const c=i.filter(h=>h!==r&&!h.falling&&!h.protection&&Math.abs(h.height-r.height)<3&&Math.abs(h.offset-r.offset)<(r.weapon==="missile"?12:3)&&s(r.distance,h.distance)>2&&s(r.distance,h.distance)<l.range).sort((h,u)=>s(r.distance,h.distance)-s(r.distance,u.distance));!r.player&&!c.length||(r.ammo--,r.fireCooldown=l.interval,r.shotFlash=.12,r.shotRange=c[0]?s(r.distance,c[0].distance):l.range,r.shotHit=!!c[0],r.weapon==="missile"?r.projectiles.push({distance:r.distance+3,offset:r.offset,height:r.height+1,life:1.4,target:i.indexOf(c[0])}):c[0]&&Ld(r,c[0],l.damage))}}const Rn=2*Math.PI*220,cM=15,uM=1.35,Xa=cM-uM,hM=10;function dM(i){return i.distance>=Rn*hM}function fM(i){const e=(i%Rn+Rn)%Rn;for(const t of[180,640,1080])if(e>=t&&e<t+24)return(e-t)*.22;return 0}function Nl(i){i.offset>Xa?(i.offset=Xa,i.side=Math.min(0,i.side)*.45):i.offset<-Xa&&(i.offset=-Xa,i.side=Math.max(0,i.side)*.45)}function pM(i,e,t={},n=null){e=Math.max(0,Math.min(e,.025));for(const s of i){if(s.spinTime=Math.max(0,(s.spinTime||0)-e),s.spinCooldown=Math.max(0,(s.spinCooldown||0)-e),s.protection=Math.max(0,(s.protection||0)-e),s.falling>0){s.boosting=!1,s.falling+=e,s.height-=e*32,s.roll+=e*4,s.falling>2&&(s.falling=0,s.offset=s.lane,s.side=0,s.height=0,s.vy=0,s.roll=0,s.speed=28,s.protection=2,s.respawns++,s.damage=0,s.spinTime=0,s.weapon=null,s.ammo=0,s.projectiles=[],s.boostEnergy=100);continue}const r=typeof t=="function"?t(s):t,a=Mi(s.car);!s.spinCooldown&&(s.player?r.spin:Math.sin(s.distance/30+s.seed)>.995)&&(s.spinTime=.8,s.spinCooldown=4),s.boostEnergy??=100;const o=!!(s.player?r.boost:s.boostEnergy>70),l=o&&s.boostEnergy>0&&!r.brake;s.boosting=l,s.boostEnergy=Math.max(0,Math.min(100,s.boostEnergy+e*(l?-32:o?0:6)));const c=s.player?r.brake?12:l?a.boost:a.speed:l?a.boost:s.pace;s.speed+=(c-s.speed)*e*a.acceleration;const h=s.player?(r.right?1:0)-(r.left?1:0):Math.max(-1,Math.min(1,(s.lane+Math.sin(s.distance/70+s.seed)*3-s.offset)*.25));s.side+=h*e*a.steering*(n?.grip||1),s.side*=Math.exp(-e*2.4*(n?.grip||1)),s.offset+=s.side*e,Nl(s);const u=s.distance;s.distance+=s.speed*e,oM(s,u,Rn);const d=fM(s.distance);s.height<=d+.1&&s.vy<=0?(s.height=d,s.vy=d>0?s.speed*.22:0):(s.vy-=(n?.gravity||22)*e,s.height+=s.vy*e,s.height<d&&(s.height=d,s.vy=0))}lM(i,e,t,Rn);for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){const a=i[s],o=i[r];if(a.falling||o.falling||a.protection||o.protection||Math.abs(a.height-o.height)>2)continue;let l=((a.distance-o.distance)%Rn+Rn)%Rn;if(l>Rn/2&&(l-=Rn),Math.abs(l)<8&&Math.abs(a.offset-o.offset)<6&&(a.spinTime>0||o.spinTime>0)){for(const[c,h]of[[a,o],[o,a]])c.spinTime>0&&!h.protection&&(h.damage=Math.min(100,(h.damage||0)+50),h.speed*=.45,h.protection=.9,h.damage>=100&&(h.falling=.01,c.knockouts=(c.knockouts||0)+1));continue}if(Math.abs(l)<5&&Math.abs(a.offset-o.offset)<2.7){const c=a.offset>=o.offset?1:-1,h=2.7-Math.abs(a.offset-o.offset);a.offset+=c*h/2,o.offset-=c*h/2,a.side=c*14,o.side=-c*14;const u=a.speed;a.speed=o.speed*.92,o.speed=u*.92,Nl(a),Nl(o)}}}let Dl=null;function mM(i){i.traverse(e=>{if(e.geometry?.dispose(),e.material)for(const t of Array.isArray(e.material)?e.material:[e.material]){for(const n of Object.values(t))n?.isTexture&&n.dispose();t.dispose()}})}async function gM(){const i={},e=typeof matchMedia=="function"&&(matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<760),t=e?176:224,n=Math.round(t*.62);let s,r;try{r=document.createElement("canvas"),s=new Qs({canvas:r,antialias:!e,alpha:!1,preserveDrawingBuffer:!0})}catch{return i}try{s.setPixelRatio(1),s.setSize(t,n,!1),s.toneMapping=Xs,s.outputColorSpace=At;const a=new qs;a.background=new Ye(924206),a.add(new Js(16777215,4872810,1.5));const o=new oi(16777215,2.2);o.position.set(3,5,4),a.add(o);const l=new Ft(32,t/n,.1,100);l.position.set(0,2.1,7.6),l.lookAt(0,.85,0);const c=new wo;for(const h of Gn){const u=dp[h.id];if(!u)continue;let d=null;try{d=(await c.loadAsync(u)).scene,d.updateMatrixWorld(!0);const _=new tn().setFromObject(d).getSize(new B),g=Math.max(_.x,_.y,_.z)||1;d.scale.setScalar(4.4/g),d.updateMatrixWorld(!0);const m=new tn().setFromObject(d),S=m.getCenter(new B);d.position.x-=S.x,d.position.z-=S.z,d.position.y-=m.min.y,d.rotation.y=-.55,a.add(d),s.render(a,l),i[h.id]=r.toDataURL("image/jpeg",.82),a.remove(d)}catch{}finally{d&&mM(d)}}}catch{}finally{s.dispose(),s.forceContextLoss?.()}return i}function vM(){return Dl||(Dl=gM()),Dl}const Id="jesse-racing-car-v1",Nd="jesse-racing-track-v1",Dd="jesse-racing-intent-v1",_M=6e3,yM=3;function xM(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.searchParams.set("mode","racing"),i.href}function Ud(i,e,t,n=s=>s){try{const s=localStorage.getItem(i);if(t.some(r=>n(r)===s))return s}catch{}return e}function bM(){try{const i=sessionStorage.getItem(Dd)||"";if(sessionStorage.removeItem(Dd),i==="host")return"host";if(i.startsWith("join:"))return i}catch{}return"auto"}function SM(i){const e=i.active(),t=Kn(),n=t?.gameId==="racing"&&t.mode==="online";let s=Ud(Id,Gn[0].id,Gn),r=Ud(Nd,xi[0].id,xi);const a=bM();return{html:`
      ${li("play")}
      <header class="screen-head">
        <span class="kicker">${ze.car} Racing</span>
        <h1>Race Island</h1>
        <p class="lead">${e?n?`${i.esc(e.name)}, you enter the online race. Choose a car and a track. Race the other trainer over ${_s} laps.`:`${i.esc(e.name)}, choose a car and a track. Race solo against 7 AI cars, or race a second trainer online. Host a race, or join a trainer who is waiting.`:"Create a trainer before you race."}</p>
      </header>
      ${e?`
      <div class="hz-shell race-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>Racing · Race Island</b>
            <small id="race-bar-note">${n?"Online race · 2 racers":"Race room · 2 racers"}</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${i.esc(e.name)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b id="race-bar-track">${i.esc(xn(r).name)}</b><small>Track</small></span>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="race-leave" hidden>Leave race</button>
            <button class="btn small primary" type="button" data-route="games">${ze.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage race-stage">
          <section class="race-garage" id="race-garage">
            <span class="kicker">${ze.car} Race Island garage</span>
            <h2>Choose your car and track</h2>
            <p class="race-status" id="race-status" role="status">Ready. Pick a car and track. Race solo vs AI, or host or join a race.</p>
            <div class="race-cars" id="race-cars">
              ${Gn.map(o=>`
                <button type="button" class="race-car-pick" data-car="${o.id}" aria-pressed="${o.id===s}">
                  <span class="race-car-visual" data-car-visual="${o.id}">
                    <span class="race-car-swatch" style="background:#${o.color.toString(16).padStart(6,"0")}"></span>
                  </span>
                  <b>${i.esc(o.name)}</b>
                  <small>${i.esc(o.description)}</small>
                  <small>${Math.round(o.speed*3.6)} km/h · Boost ${Math.round(o.boost*3.6)}</small>
                </button>`).join("")}
            </div>
            <label class="race-track-pick">
              <span>Track · ${xi.length} layouts and themes</span>
              <select id="race-track">
                ${xi.map(o=>`<option value="${o.id}"${o.id===r?" selected":""}>${i.esc(o.name)}${o.tunnels?" · Tunnels":""}</option>`).join("")}
              </select>
            </label>
            <div class="race-garage-actions">
              <button class="btn blue" type="button" id="race-solo">${ze.flag||ze.car} Race solo vs AI</button>
              <button class="btn primary" type="button" id="race-go">${a.startsWith("join:")?`Join race ${i.esc(a.slice(5).toUpperCase())}`:"Host or join race"}</button>
              <button class="btn ghost" type="button" data-route="games">Back to Games</button>
            </div>
            <p class="race-hint race-garage-hint">Solo race: you against 7 AI cars on the same track. Use the same controls as an online race.</p>
            <div class="race-wait" id="race-wait" hidden></div>
          </section>
          <div id="race-host" class="race-host" hidden></div>
          <div id="race-hud" class="race-hud" hidden>
            <div class="race-hud-top">
              <b id="race-hud-track"></b>
              <span id="race-hud-pos"></span>
            </div>
            <div class="race-countdown" id="race-countdown"></div>
            <div class="race-hud-bottom">
              <span id="race-hud-lap"></span>
              <span id="race-hud-speed"></span>
              <label class="race-boost">Boost <progress id="race-hud-boost" max="100" value="100"></progress></label>
            </div>
            <p class="race-hint">A / ← steer · D / → steer · S / ↓ brake · Shift boost · Space spin · F fire · R respawn</p>
            <div class="race-touch" id="race-touch">
              <button type="button" data-key="ArrowLeft">◀</button>
              <button type="button" data-key="ArrowRight">▶</button>
              <button type="button" data-key="ArrowDown">Brake</button>
              <button type="button" data-key="ShiftLeft">Boost</button>
              <button type="button" data-key="Space">Spin</button>
              <button type="button" data-key="KeyF">Fire</button>
            </div>
          </div>
          <div class="race-result" id="race-result" hidden>
            <div class="race-result-card">
              <h2 id="race-result-title">Race finished</h2>
              <p id="race-result-text"></p>
              <button class="btn primary wide" type="button" id="race-again">Race again</button>
              <button class="btn ghost wide" type="button" data-route="games">Back to Games</button>
            </div>
          </div>
        </div>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
        </div>`}
    `,mount(o){if(!e)return;const l=he=>o.querySelector(he),c=l("#race-garage"),h=l("#race-status"),u=l("#race-wait"),d=l("#race-go"),f=l("#race-solo"),p=l("#race-bar-note"),_=l("#race-host"),g=l("#race-hud"),m=l("#race-result"),S=l("#race-leave"),T=l("#race-track"),x=l("#race-bar-track"),b=l("#race-hud-track"),w=l("#race-hud-pos"),M=l("#race-countdown"),E=l("#race-hud-lap"),v=l("#race-hud-speed"),y=l("#race-hud-boost"),C=l("#race-touch");let L=!0,P=null,F=!1,N=!1,O=0,z=null,R=null,G=null,ie=!1,U=a,te=!1,de=null,ne=-1,ge=null,se=null,le=!1,fe=null,Te=0,Se=0,ve=null,be=null,k=!1;const J=new Set;function oe(he){return!P||P.readyState!==WebSocket.OPEN?!1:(P.send(JSON.stringify(he)),!0)}function re(he){h&&(h.textContent=he)}function ae(){be=null,J.clear(),M.textContent=""}function _e(he){c.hidden=!he,_.hidden=he,g.hidden=he,he&&(m.hidden=!0,be&&ae()),S.hidden=he}function me(he){if(Gn.some(Ie=>Ie.id===he)){s=he;try{localStorage.setItem(Id,s)}catch{}o.querySelectorAll(".race-car-pick").forEach(Ie=>{Ie.setAttribute("aria-pressed",String(Ie.dataset.car===s))})}}function we(he){if(xi.some(Ie=>Ie.id===he)){r=he;try{localStorage.setItem(Nd,r)}catch{}x.textContent=xn(r).name,b.textContent=xn(r).name,_&&!_.hidden&&fe?.setTrack(r)}}function Ke(){L&&(k=!0,be=null,N=!1,P&&(de&&oe({type:"raceLeave"}),P.close(),P=null),F=!1,G=null,de=null,M.textContent="",g.hidden=!0,m.hidden=!1,l("#race-result-title").textContent="3D view stopped",l("#race-result-text").textContent="This device ran out of graphics memory. Close other tabs, then tap Back to garage.",l("#race-again").textContent="Back to garage")}function Ge(){fe||!_||(k=!1,fe=rM(_,{onContextLost:Ke}),fe&&fe.setTrack(r))}function D(){if(!be)return;const he=be.cars,Ie=he[0];if(M.textContent=be.phase==="countdown"?`Starting in ${Math.max(1,Math.ceil(be.countdown))}…`:"",!Ie)return;const j=1+he.filter((pt,wt)=>wt!==0&&(pt.distance||0)>(Ie.distance||0)).length;w.textContent=`${j} / ${he.length}`,E.textContent=`Lap ${Pd(Ie.distance||0)} / ${_s}`,v.textContent=`${Math.round((Ie.speed||0)*3.6)} km/h`,y.value=Math.round(Ie.boostEnergy??100)}function A(he){if(!be)return;be.phase="finished",J.clear();const Ie=be.cars[he],j=he===0;l("#race-result-title").textContent=j?`🏆 You win the ${_s}-lap race!`:`🏁 ${Mi(Ie.car).name} (AI) wins`,l("#race-result-text").textContent=`${xn(r).name} · ${Mi(be.cars[0].car).name} · Solo vs 7 AI racers`,l("#race-again").textContent="Race again",m.hidden=!1,g.hidden=!0}function $(){if(!L)return;if(N=!1,te=!1,ie=!1,clearTimeout(z),clearTimeout(R),clearTimeout(ge),P&&(de&&oe({type:"raceLeave"}),P.close(),P=null),F=!1,G=null,de=null,ne=0,Ge(),!fe){re("This browser cannot draw the 3D race. Use a newer browser to play.");return}if(k&&(fe.dispose(),fe=null,k=!1,Ge(),!fe)){re("This browser cannot draw the 3D race. Use a newer browser to play.");return}fe.setTrack(r);const he=nM([{car:s}]);be={phase:"countdown",countdown:3.2,cars:he,lastReset:!1,accum:0,hudClock:0},J.clear(),fe.setCars(he,0),_e(!1),S.hidden=!1,m.hidden=!0,l("#race-again").textContent="Race again",b.textContent=xn(r).name,p&&(p.textContent="Solo race · 7 AI cars"),D()}function K(){te=!1,oe({type:"raceHost",track:r,car:s,name:e.name}),re("Opening a new race…")}function xe(he){te=!1,oe({type:"raceJoin",code:String(he||"").toUpperCase(),car:s,name:e.name}),re(`Joining race ${String(he||"").toUpperCase()}…`)}function Z(){te=!0,oe({type:"raceList"}),re("Looking for an open race…")}function Oe(){if(!F||!G){ie=!0;return}ie=!1,U.startsWith("join:")?xe(U.slice(5)):U==="host"?K():Z(),U="auto"}function Re(){if(!L||!N||P&&(P.readyState===WebSocket.OPEN||P.readyState===WebSocket.CONNECTING))return;clearTimeout(R);let he;try{he=new WebSocket(xM())}catch{re("The race server address is not valid.");return}P=he,R=setTimeout(()=>{he.readyState!==WebSocket.OPEN&&he.close()},_M),he.addEventListener("open",()=>{clearTimeout(R),P===he&&(F=!0,O=0,G=null,ie&&Oe())}),he.addEventListener("message",Ie=>{if(P!==he)return;let j;try{j=JSON.parse(Ie.data)}catch{return}j&&typeof j=="object"&&Xe(j)}),he.addEventListener("close",Ie=>{if(clearTimeout(R),P===he){if(P=null,F=!1,G=null,clearTimeout(ge),ge=null,Ie.code===4403){L=!1,N=!1,bi();return}!L||!N||(de=null,_e(!0),re("The race server connection closed. Trying to reconnect…"),O<yM?(O+=1,z=setTimeout(Re,5e3)):(re("The race server is offline. Press Host or join race to try again."),ie=!1,d.disabled=!1))}}),he.addEventListener("error",()=>{})}function Xe(he){if(he.type==="raceWelcome"){G=he.id,ie&&Oe();return}if(he.type==="raceList"){if(!te||de)return;const Ie=Array.isArray(he.rooms)?he.rooms:[];Ie.length?xe(Ie[0].code):K();return}if(he.type==="raceError"){const Ie=he.error||"The server refused that action.";if(/Join a race first|Leave your current race first/i.test(Ie))return;de?u.textContent=Ie:(re(Ie),te=!1,ie=!1,d.disabled=!1);return}if(he.type==="raceClosed"){if(le)return;clearTimeout(ge),ge=null,se=null,de=null,te=!1,_e(!0),u.hidden=!0,d.hidden=!1,re(String(he.message||"The race closed.").replace(/\s*Talk to the host bot to race again\.?$/i,""));return}he.type==="raceState"&&q(he)}function q(he){if(k)return;de=he,be&&ae();const Ie=Array.isArray(he.players)?he.players:[];if(ne=Ie.findIndex(j=>j.id===G),he.track&&he.track!==r&&we(he.track),he.phase==="waiting"){_e(!0),u.hidden=!1,d.hidden=!0;const j=Ie.map(pt=>pt.name||"Racer").join(" + ")||"You";u.innerHTML=`
            <p><b>Join code: <span class="race-code">${i.esc(he.code||"")}</span></b></p>
            <p class="sub">${i.esc(j)} · ${Ie.length}/2 racers · ${i.esc(xn(he.track).name)}</p>
            <p class="sub">${Ie.length<2?"Share this code with a friend, or wait for a trainer in the Games lobby to join.":"Both racers are ready. The race starts now…"}</p>`,re(Ie.length<2?"Waiting for a second racer to join…":"Both racers are ready!"),S.hidden=!1,Ie.length===2&&Ie[0]?.id===G&&se!==he.code&&(se=he.code,clearTimeout(ge),ge=setTimeout(()=>{ge=null,L&&de?.phase==="waiting"&&de.code===he.code&&oe({type:"raceStart"})},900));return}clearTimeout(ge),ge=null,Ge(),fe?.setTrack(he.track||r),fe?.setCars(he.cars||[],ne>=0?ne:0),_e(!1),S.hidden=!1,p&&(p.textContent="Online race · 2 racers"),b.textContent=xn(he.track||r).name,V(he),he.phase==="finished"?(g.hidden=!0,pe(he,Ie)):m.hidden=!0}function V(he){const Ie=Array.isArray(he.cars)?he.cars:[],j=ne>=0?Ie[ne]:Ie[0],pt=Array.isArray(he.players)?he.players:[];if(he.phase==="countdown"?M.textContent=`Starting in ${Math.max(1,Math.ceil(he.countdown||0))}…`:M.textContent="",!j){w.textContent="",E.textContent="",v.textContent="";return}const wt=1+Ie.filter((Gt,Le)=>Le<pt.length&&Le!==ne&&(Gt.distance||0)>(j.distance||0)).length;w.textContent=`${wt} / ${Math.max(2,pt.length)}`,E.textContent=`Lap ${Pd(j.distance||0)} / ${_s}`,v.textContent=`${Math.round((j.speed||0)*3.6)} km/h`,y.value=Math.round(j.boostEnergy??100)}function pe(he,Ie){const j=he.winner||null,pt=!!(j&&j.seat===ne);l("#race-result-title").textContent=j?pt?`🏆 You win the ${_s}-lap race!`:`🏁 ${j.name||"The other racer"} wins`:"Race finished";const wt=ne>=0?he.cars?.[ne]?.car:null;l("#race-result-text").textContent=j?`${xn(he.track).name} · ${Mi(wt).name}${Ie.length>1?` · ${Ie.length} racers`:""}`:"The race is over.",l("#race-again").textContent="Race again",m.hidden=!1,g.hidden=!0}function Ue(){return{left:J.has("ArrowLeft")||J.has("KeyA"),right:J.has("ArrowRight")||J.has("KeyD"),brake:J.has("ArrowDown")||J.has("KeyS"),boost:J.has("ShiftLeft")||J.has("ShiftRight"),fire:J.has("KeyF"),spin:J.has("Space"),reset:J.has("KeyR")}}function He(){!L||!F||de?.phase!=="racing"||oe({type:"raceInput",...Ue()})}function Ne(){if(be){ae(),_e(!0),d.hidden=!1,d.disabled=!1,p&&(p.textContent="Race room · 2 racers"),re("Ready. Pick a car and track. Race solo vs AI, or host or join a race.");return}N=!1,de&&oe({type:"raceLeave"}),i.go("games")}function Qe(){de&&oe({type:"raceLeave"}),de=null,be=null,J.clear(),N=!1,fe?.dispose(),fe=null,k=!1,_e(!0),d.hidden=!1,d.disabled=!1,p&&(p.textContent="Race room · 2 racers"),re("Ready. Pick a car and track. Race solo vs AI, or host or join a race.")}function H(){if(k){Qe();return}if(be){$();return}le=!0,J.clear(),oe({type:"raceLeave"}),de=null,ne=-1,m.hidden=!0,_e(!0),d.hidden=!0,re("Opening a new race…"),setTimeout(()=>{le=!1,te=!1,U="auto",L&&F&&G?Z():L&&(ie=!0,Re())},350)}o.querySelectorAll(".race-car-pick").forEach(he=>{he.addEventListener("click",()=>me(he.dataset.car))}),T.addEventListener("change",()=>we(T.value)),f.addEventListener("click",$),d.addEventListener("click",()=>{d.disabled=!0,O=0,N=!0,ie=!0,re("Connecting to the race server…"),F&&G?Oe():Re()}),S.addEventListener("click",Ne),l("#race-again").addEventListener("click",H);const Ce=new Set(["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space","KeyF","KeyW","KeyA","KeyS","KeyD","KeyR","ShiftLeft","ShiftRight"]),De=he=>{_.hidden||m.hidden===!1||Ce.has(he.code)&&(he.preventDefault(),J.add(he.code))},$e=he=>{J.delete(he.code)},Ae=()=>J.clear();window.addEventListener("keydown",De),window.addEventListener("keyup",$e),window.addEventListener("blur",Ae);const ye=he=>{const Ie=he.target.closest("button[data-key]");Ie&&(he.preventDefault(),Ie.setPointerCapture?.(he.pointerId),J.add(Ie.dataset.key))},Ve=he=>{const Ie=he.target.closest("button[data-key]");Ie&&J.delete(Ie.dataset.key)};C.addEventListener("pointerdown",ye),C.addEventListener("pointerup",Ve),C.addEventListener("pointercancel",Ve),C.addEventListener("lostpointercapture",Ve);const it=he=>{if(!L)return;Te=requestAnimationFrame(it);const Ie=Math.min(.1,(he-Se)/1e3||0);if(Se=he,document.hidden)return;if(be&&!_.hidden){const pt=Math.min(Math.max(Ie,0),.1);if(be.phase==="countdown")be.countdown-=pt,be.countdown<=0&&(be.phase="racing",be.countdown=0,be.accum=0);else if(be.phase==="racing"){be.accum+=pt;const wt=xn(r),Gt=Ue();Gt.reset&&!be.lastReset&&!be.cars[0].falling&&(be.cars[0].falling=.01),be.lastReset=Gt.reset;let Le=0;for(;be.accum>=1/120&&Le<6;)pM(be.cars,1/120,Gt,wt),be.accum-=1/120,Le+=1;Le===6&&(be.accum=0);let on=-1;be.cars.forEach((Ct,$t)=>{dM(Ct)&&(on<0||Ct.distance>be.cars[on].distance)&&(on=$t)}),on>=0&&A(on)}be.hudClock+=pt,be.hudClock>=.1&&(be.hudClock=0,D()),fe?.update(pt,be.cars,0,!0);return}de&&(de.phase==="countdown"||de.phase==="racing"||de.phase==="finished")&&fe&&!_.hidden&&fe.update(Ie,de.cars||[],ne>=0?ne:0,!0)};Te=requestAnimationFrame(it),ve=setInterval(He,50),vM().then(he=>{if(L)for(const[Ie,j]of Object.entries(he)){const pt=o.querySelector(`[data-car-visual="${Ie}"]`);if(!pt)continue;const wt=document.createElement("img");wt.src=j,wt.alt=`${Mi(Ie).name} 3D preview`,wt.draggable=!1,pt.replaceChildren(wt)}}).catch(()=>{}),this.destroy=()=>{L=!1,N=!1,clearTimeout(z),clearTimeout(R),clearTimeout(ge),clearInterval(ve),cancelAnimationFrame(Te),window.removeEventListener("keydown",De),window.removeEventListener("keyup",$e),window.removeEventListener("blur",Ae),C.removeEventListener("pointerdown",ye),C.removeEventListener("pointerup",Ve),C.removeEventListener("pointercancel",Ve),C.removeEventListener("lostpointercapture",Ve),de&&oe({type:"raceLeave"}),P?.close(),P=null,be=null,J.clear(),fe?.dispose(),fe=null},me(s),we(r)}}}const MM="jesse-games-solo-v1";function wM(i){const e=i.active();let t=null;try{t=JSON.parse(localStorage.getItem(MM)||"null")}catch{t=null}const n=Kn(),s=n?.gameId==="horizon"?n.mode:null,r=e?.name||t?.name||"Tracker",a=t&&Object.hasOwn(Gi,t.mode)?t.mode:null,o=s||(a?"solo":null),l=a?Gi[a]:null,c=typeof t?.worldName=="string"&&t.worldName.trim()?t.worldName.trim():"Horizon islands",h=new URLSearchParams({name:r,v:"14"});a&&h.set("mode",a),o&&h.set("play",o),o==="solo"&&h.set("mp","off"),h.set("world",c);const u=`/horizon/index.html?${h.toString()}`;return{html:`
      <div class="hz-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>Pokémon Horizon</b>
            <small>${i.esc(e?"Rising Volt Tacklers":"Create a trainer in the lobby")}</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${i.esc(r)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b>${i.esc(c)}</b><small>World</small></span>
            ${o?`<span class="hz-chip hz-world"><b>${i.esc(i1[o])}</b><small>Mode</small></span>`:l?`<span class="hz-chip hz-world"><b>${i.esc(l.label)}</b><small>Mode</small></span>`:""}
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="hz-reload">${ze.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${ze.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="hz-loading"><span class="ball small spin" aria-hidden="true"></span> Boarding the Brave Olivine…</p>
          <iframe id="hz-frame" class="hz-frame" src="${i.esc(u)}" title="Pokémon Horizon" allow="gamepad; fullscreen; autoplay" allowfullscreen></iframe>
        </div>
      </div>
    `,mount(d){const f=d.querySelector("#hz-frame"),p=d.querySelector("#hz-loading");if(!f)return;const _=g=>{if(g.origin!==location.origin||g.data?.type!=="jesse-horizon-character")return;const m=String(g.data.id||"");if(!m)return;i.setActiveTrainer(m),i.syncChrome();const S=i.active(),T=d.querySelector(".hz-chip b");S&&T&&(T.textContent=S.name),i.toast(`${S?.name||"Character"} is now your character.`)};window.addEventListener("message",_),this.destroy=()=>window.removeEventListener("message",_),f.addEventListener("load",()=>p?.classList.add("is-hidden")),d.querySelector("#hz-reload")?.addEventListener("click",()=>{p?.classList.remove("is-hidden"),f.src=`${u}&restart=${Date.now()}`,i.toast("Horizon view restarted.")})}}}const EM="jesse-games-solo-v1";function TM(i){const e=i.active();if(!e)return{html:`
        <section class="panel">
          <div class="empty-state">
            <p style="margin:0 0 12px">Create a trainer before you enter JesseWorld.</p>
            <button class="btn primary" type="button" data-route="create">${ze.plus} Create a trainer</button>
          </div>
        </section>`,mount(){}};let t=null;try{t=JSON.parse(localStorage.getItem(EM)||"null")}catch{t=null}const n=r1(),s=n?.shared!==!1,r=e.name,a=t&&Object.hasOwn(Gi,t.mode)?t.mode:"adventure",o=Gi[a].label,l=typeof n?.roomName=="string"&&n.roomName.trim()?n.roomName.trim():"Shared world",c=s?l:typeof t?.worldName=="string"&&t.worldName.trim()?t.worldName.trim():"Monster Island",h=new URLSearchParams({lobby:"1",id:e.id,name:r,look:JSON.stringify(e.look),creative:a==="creative"?"1":"0",shared:s?"1":"0",world:c,v:"3"});s&&n?.roomId&&h.set("room",String(n.roomId));const u=`/world/index.html?${h.toString()}`;let d=null;return{html:`
      <div class="hz-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>JesseWorld</b>
            <small>${s?"Shared world · trainer room":"Solo world"}</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${i.esc(r)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b>${i.esc(c)}</b><small>${s?"Room":"World"}</small></span>
            <span class="hz-chip hz-world"><b>${i.esc(o)}</b><small>Mode</small></span>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="jw-reload">${ze.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${ze.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="jw-loading"><span class="ball small spin" aria-hidden="true"></span> ${s?"Joining the shared world…":"Opening your world…"}</p>
          <iframe id="jw-frame" class="hz-frame" src="${i.esc(u)}" title="JesseWorld" allow="gamepad; fullscreen; autoplay" allowfullscreen></iframe>
        </div>
      </div>
    `,mount(f){d=f.querySelector("#jw-frame");const p=f.querySelector("#jw-loading");d&&(d.addEventListener("load",()=>p?.classList.add("is-hidden")),f.querySelector("#jw-reload")?.addEventListener("click",()=>{p?.classList.remove("is-hidden"),d.src=`${u}&restart=${Date.now()}`,i.toast("JesseWorld view restarted.")}))},destroy(){try{d?.contentDocument?.getElementById("save")?.click()}catch{}d=null}}}function AM(i){return{html:`
      <section class="panel access-denied">
        <span class="kicker">${ze.close} Access restricted</span>
        <h1>Access restricted</h1>
        <p class="lead">This game is not available from your network. Contact the administrator.</p>
        <div class="step-nav" style="justify-content:center">
          <button class="btn primary" type="button" id="retry">${ze.refresh} Try again</button>
        </div>
      </section>`,mount(e){e.querySelector("#retry").addEventListener("click",()=>location.replace("/"))}}}const mp={home:Ap,create:t1,games:h1,solo:d1,online:f1,chess:hS,uno:bS,snakes:BS,monopoly:ZS,yugioh:QS,racing:SM,horizon:wM,jesseworld:TM,"access-denied":AM},Od=[{route:"home",label:"Lobby",icon:"home"},{route:"games",label:"Games",icon:"dice"},{route:"create",label:"Trainer",icon:"trainer"},{route:"solo",label:"Solo",icon:"solo"},{route:"online",label:"Online",icon:"online"}],CM=document.querySelector("#app"),Ul=document.querySelector("#toast");CM.innerHTML=`
  <header class="topbar">
    <a class="brand" href="#/home" aria-label="Jesse Games lobby">
      <span class="ball" aria-hidden="true"></span>
      <span>
        <span class="brand-name">Jesse <span>Games</span></span>
        <span class="brand-sub">Trainer lobby</span>
      </span>
    </a>
    <div class="topbar-right">
      <nav class="nav" aria-label="Main"></nav>
      <button class="player-chip" type="button" data-route="create"></button>
    </div>
  </header>
  <main id="view" class="screen" tabindex="-1"></main>
  <nav class="dock" aria-label="Main"></nav>
`;const Ol=document.querySelector("#view"),RM=document.querySelector(".nav"),PM=document.querySelector(".dock"),kd=document.querySelector(".player-chip");function Sr(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}let Fd=null;function gp(i){Ul.textContent=i,Ul.classList.add("show"),clearTimeout(Fd),Fd=setTimeout(()=>Ul.classList.remove("show"),3600)}let Ur="home",io=null,Bd=0,kl=!1;const vp={icons:ze,esc:Sr,toast:gp,go(i){location.hash===`#/${i}`?mo():location.hash=`#/${i}`},refresh:()=>mo(),syncChrome:()=>_p(),active:()=>Vd(),trainers:()=>Mp(),saveTrainer:Ep,removeTrainer:Tp,setActiveTrainer:wp};function LM(){const i=(location.hash.replace(/^#\/?/,"")||"home").split("?")[0];return mp[i]?i:"home"}function _p(){const i=Vd();RM.innerHTML=Od.map(e=>`<button type="button" data-route="${e.route}"${e.route===Ur?' aria-current="page"':""}>${Sr(e.label)}</button>`).join(""),PM.innerHTML=Od.map(e=>`<button type="button" data-route="${e.route}"${e.route===Ur?' aria-current="page"':""}>${ze[e.icon]}<span>${Sr(e.label)}</span></button>`).join(""),kd.innerHTML=i?`<span class="avatar-dot" aria-hidden="true">${Sr($i(i.name))}</span><span class="chip-name">${Sr(i.name)}</span>`:'<span class="avatar-dot" aria-hidden="true">+</span><span class="chip-name">New trainer</span>',kd.setAttribute("aria-label",i?`Current trainer ${i.name}. Open character creation.`:"Create a trainer")}async function mo(){const i=++Bd,e=LM();if(await Wl(),i!==Bd)return;Ur=e,bu()?kl||(kl=!0,gp("Could not load JesseWorld players: "+bu())):kl=!1,document.body.dataset.screen=Ur,io?.destroy?.(),io=null,Ol.innerHTML="";const t=mp[Ur](vp);Ol.innerHTML=t.html,io=t,t.mount?.(Ol),_p(),window.scrollTo(0,0)}document.addEventListener("click",i=>{const e=i.target.closest("[data-route]");e&&vp.go(e.dataset.route)});window.addEventListener("hashchange",mo);window.addEventListener("beforeunload",()=>io?.destroy?.());location.pathname.replace(/\/+$/,"")==="/access-denied"&&history.replaceState(null,"","/#/access-denied");location.hash||(location.hash="#/home");mo();
