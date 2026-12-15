(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const pt=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${i}</svg>`,Be={home:pt('<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/>'),trainer:pt('<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-5.6 7-5.6s7 2 7 5.6"/>'),plus:pt('<path d="M12 5v14"/><path d="M5 12h14"/>'),solo:pt('<path d="M12 3v18"/><path d="M12 4h7l-2.4 3 2.4 3h-7"/>'),online:pt('<circle cx="9" cy="8.5" r="3"/><circle cx="17.5" cy="9.5" r="2.2"/><path d="M3.5 19.5c0-3 2.6-4.8 5.5-4.8s5.5 1.8 5.5 4.8"/><path d="M15.5 19.5c0-2.2 1.4-3.6 3.3-3.6s3.2 1.4 3.2 3.6"/>'),arrow:pt('<path d="M5 12h13"/><path d="m13 6 6 6-6 6"/>'),refresh:pt('<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/>'),copy:pt('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M6 15H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1"/>'),trash:pt('<path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/>'),play:pt('<path d="M8 5.5v13l11-6.5z"/>'),check:pt('<path d="m5 12.5 4.5 4.5L19 7"/>'),close:pt('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>'),flame:pt('<path d="M12 3c3 4 6 5.6 6 9.5A6 6 0 0 1 6 12.5C6 8.6 9 7 12 3Z"/>'),drop:pt('<path d="M12 3c3.5 4.5 6 7.4 6 10.4a6 6 0 0 1-12 0C6 10.4 8.5 7.5 12 3Z"/>'),leaf:pt('<path d="M5 19c9 1 14-4 14-14-9 0-14 5-14 14Z"/><path d="M5 19 15 9"/>'),bolt:pt('<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>'),dice:pt('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="8.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="8.5" cy="15.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/>'),crown:pt('<path d="M3 8l4 3 5-6 5 6 4-3-2 11H5z"/><path d="M5 19h14"/>'),city:pt('<path d="M3 20V10l6-3v13"/><path d="M9 20V6l6 3v11"/><path d="M15 20V12l6 2v6"/><path d="M2 20h20"/>'),ladder:pt('<path d="M7 3v18"/><path d="M17 3v18"/><path d="M7 7h10"/><path d="M7 12h10"/><path d="M7 17h10"/>'),cards:pt('<rect x="7" y="4" width="10" height="14" rx="2"/><rect x="3" y="7" width="10" height="13" rx="2" transform="rotate(-12 8 13)"/>'),duel:pt('<path d="M4 20 15 9"/><path d="M14 4l6 6-2 2-6-6z"/><path d="M5 14l5 5"/><path d="M13 20l7-7"/>'),monster:pt('<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10.5" r="1.3"/><circle cx="15" cy="10.5" r="1.3"/><path d="M8 15c1.4 1.6 6.6 1.6 8 0"/>'),mech:pt('<rect x="6" y="6" width="12" height="10" rx="2"/><path d="M9 16v4"/><path d="M15 16v4"/><path d="M2 10v3"/><path d="M22 10v3"/><circle cx="9.5" cy="11" r="1"/><circle cx="14.5" cy="11" r="1"/>'),robot:pt('<path d="M12 3v3"/><rect x="5" y="6" width="14" height="12" rx="3"/><circle cx="9.5" cy="11" r="1.2"/><circle cx="14.5" cy="11" r="1.2"/><path d="M9.5 15h5"/>'),car:pt('<path d="M3 15l2-5h14l2 5"/><rect x="2" y="14" width="20" height="4" rx="2"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'),lantern:pt('<path d="M9 4h6"/><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M12 7V4"/><path d="M7 21h10"/><path d="M12 12v3"/>'),craft:pt('<path d="M12 3 21 8v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>'),world:pt('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.4 3 14.6 0 18"/><path d="M12 3c-3 3.4-3 14.6 0 18"/>'),ship:pt('<path d="M3 17c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><path d="M5 13 12 4l7 9"/><path d="M12 4v9"/>'),book:pt('<path d="M4 5c3-1.4 5.4-1.4 8 0 2.6-1.4 5-1.4 8 0v14c-3-1.4-5.4-1.4-8 0-2.6-1.4-5-1.4-8 0z"/><path d="M12 5v14"/>')},Il={charcoal:{label:"Charcoal Adventurer",note:"Hoodie, cargo trousers and gloves. Hair and cap can change.",height:2.05},trail:{label:"Red Trail Adventurer",note:"Fixed red-and-black streetwear look.",height:1.8}},Nl={curly:"Short curls",swept:"Side-swept",none:"No hair"},Nd={none:"No cap",red:"Backward red cap"},Hi={adventure:{label:"Adventure",note:"Quests, creatures and collecting. Keep your gear on a knockout."},creative:{label:"Creative",note:"Build freely and fly. Nothing can hurt you."}},Dl={avatar:"charcoal",avatarHair:"curly",avatarCap:"none",outfitTop:"#ffffff",outfitBottom:"#ffffff"},up=/^#[0-9a-f]{6}$/i;function Dd(i={}){const e={...Dl};Object.hasOwn(Il,i?.avatar)&&(e.avatar=i.avatar),Object.hasOwn(Nl,i?.avatarHair)&&(e.avatarHair=i.avatarHair),Object.hasOwn(Nd,i?.avatarCap)&&(e.avatarCap=i.avatarCap);for(const t of["outfitTop","outfitBottom"])up.test(i?.[t]||"")&&(e[t]=i[t]);return e}function Rs(i,e="Trainer"){return String(i??"").replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,24)||e}function Wi(i){return Rs(i,"?").trim().charAt(0).toUpperCase()}function Ud(i){return i===403}function _i(){location.pathname!=="/access-denied"&&location.replace("/access-denied")}const Ul="jesse-games-active-trainer-v1",mu="jesse-games-identity-v1",hp={avatar:"charcoal",avatarHair:"curly",avatarCap:"none",outfitTop:"#ffffff",outfitBottom:"#ffffff",gender:"male",skin:"#b98b69",hair:"#402c24",shirt:"#c96b48",pants:"#345b60",outfit:"cargo",accessory:"none",hairstyle:"auto",jacket:"hoodie"};let Kt=[],Bn=dp(),Ol="";function dp(){try{return localStorage.getItem(Ul)||null}catch{return null}}function Rr(){try{Bn?localStorage.setItem(Ul,Bn):localStorage.removeItem(Ul)}catch{}}async function Ss(i,{method:e="GET",token:t,body:n}={}){const s={};n!==void 0&&(s["Content-Type"]="application/json"),t&&(s["X-Player-Library"]=t);let r;try{r=await fetch("/api/profiles"+i,{method:e,headers:s,body:n===void 0?void 0:JSON.stringify(n)})}catch{throw Error("The game server is not reachable. Start the JesseWorld server and try again.")}if(Ud(r.status))throw _i(),Error("Access is restricted in your region.");let a;try{a=await r.json()}catch{throw Error("Player storage is unavailable. Check the /api/profiles route.")}if(!r.ok)throw Error(a?.error||"Player storage request failed.");return a}function fp(i){return Dd({avatar:i?.avatar==="classic"?"trail":"charcoal",avatarHair:i?.avatarHair,avatarCap:i?.avatarCap,outfitTop:i?.outfitTop,outfitBottom:i?.outfitBottom})}function to(i,e={}){const t=Dd(i);return{...hp,...e&&typeof e=="object"?e:{},avatar:t.avatar==="trail"?"classic":"charcoal",avatarHair:t.avatarHair,avatarCap:t.avatarCap,outfitTop:t.outfitTop,outfitBottom:t.outfitBottom}}function kl(i){return{id:i.id,name:Rs(i.name),look:fp(i.appearance),level:Number.isFinite(i.level)?i.level:1,pokemonCount:Number.isFinite(i.pokemonCount)?i.pokemonCount:0,credits:Number.isFinite(i.credits)?i.credits:0,gameMode:i.gameMode||null,hasSoloWorld:!!i.hasSoloWorld,updatedAt:i.updatedAt||null}}async function Fl(){try{const i=await Ss("/shared");Kt=(Array.isArray(i?.profiles)?i.profiles:[]).map(kl),Ol=""}catch(i){Ol=i.message||"Could not load JesseWorld players."}return Kt.some(i=>i.id===Bn)||(Bn=Kt[0]?.id||null),Rr(),Kt}function gu(){return Ol}function pp(){return Kt}function Od(){return Kt.find(i=>i.id===Bn)||Kt[0]||null}function mp(i){Kt.some(e=>e.id===i)&&(Bn=i,Rr())}async function gp({id:i,name:e,look:t}){const n=Rs(e);if(i){if(!Kt.find(u=>u.id===i))throw Error("Trainer not found in the database.");const o=await Ss(`/${i}/select`,{method:"POST"}),l=to(t,o.profile?.appearance),c=await Ss(`/${i}`,{method:"PUT",token:o.accessToken,body:{name:n,snapshot:o.profile?.snapshot||{},appearance:l,soloWorld:o.profile?.soloWorld||{}}});await Fl();const h=Kt.find(u=>u.id===i)||kl({id:i,name:c.name,appearance:l});return Bn=h.id,Rr(),h}const s=await Ss("",{method:"POST",token:fo(),body:{name:n,appearance:to(t)}});await Fl();const r=Kt.find(a=>a.id===s.id)||kl(s);return Kt.some(a=>a.id===r.id)||Kt.unshift(r),Bn=r.id,Rr(),r}async function vp(i){const e=await Ss(`/${i}/select`,{method:"POST"});await Ss(`/${i}`,{method:"DELETE",token:e.accessToken}),Kt=Kt.filter(t=>t.id!==i),Bn===i&&(Bn=Kt[0]?.id||null),Rr()}function fo(){let i="";try{i=localStorage.getItem(mu)||""}catch{}if(!/^[a-f0-9]{64}$/.test(i)){i=Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(mu,i)}catch{}}return i}function _p(i){const e=i.active(),t=i.trainers().length;return{html:`
      <div class="hero">
        <section class="hero-main">
          <span class="kicker">${Be.bolt} Trainer lobby</span>
          <h1>Jesse Games</h1>
          <p class="lead">Create your trainer, then play alone or with friends. Host a game or join an open one.</p>
          <div class="hero-actions">
            <button class="btn primary" type="button" data-route="games">${Be.online} Multiplayer</button>
            <button class="btn blue" type="button" data-route="solo">${Be.play} Single player</button>
            <button class="btn ghost" type="button" data-route="create">${Be.plus} ${e?"New character":"Create character"}</button>
          </div>
        </section>

        <aside class="hero-side">
          <div class="trainer-card">
            <div class="trainer-face" aria-hidden="true">${e?i.esc(Wi(e.name)):"+"}</div>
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
          <span class="mode-icon" style="--accent:#ff9d5c">${Be.flame}</span>
          <h3>Single player</h3>
          <p>Pick a trainer and a world, then play alone. Adventure, build or take a mission.</p>
          <span class="go">Start solo ${Be.arrow}</span>
        </button>

        <button class="mode-card" type="button" data-route="games" style="--accent:#8ec5ff">
          <span class="type-chip" style="--accent:#8ec5ff">Multiplayer</span>
          <span class="mode-icon" style="--accent:#8ec5ff">${Be.drop}</span>
          <h3>Multiplayer</h3>
          <p>Select your player, select a game, then host a table or join an open one.</p>
          <span class="go">Select player and game ${Be.arrow}</span>
        </button>

        <button class="mode-card" type="button" data-route="create" style="--accent:#a6e08a">
          <span class="type-chip" style="--accent:#a6e08a">Character</span>
          <span class="mode-icon" style="--accent:#a6e08a">${Be.leaf}</span>
          <h3>Character creation</h3>
          <p>Name your trainer, choose a model, hair, cap and outfit colours.</p>
          <span class="go">Open creator ${Be.arrow}</span>
        </button>
      </div>
    `,mount(){}}}const Gc="180",yp=0,vu=1,xp=2,kd=1,Fd=2,Zn=3,ii=0,on=1,an=2,xi=0,Ms=1,_u=2,yu=3,xu=4,bp=5,ki=100,Sp=101,Mp=102,Ep=103,wp=104,Tp=200,Ap=201,Cp=202,Rp=203,Bl=204,zl=205,Pp=206,Lp=207,Ip=208,Np=209,Dp=210,Up=211,Op=212,kp=213,Fp=214,Hl=0,Gl=1,Vl=2,Ps=3,Wl=4,$l=5,Xl=6,ql=7,Bd=0,Bp=1,zp=2,bi=0,Hp=1,Gp=2,Vp=3,Wr=4,Wp=5,$p=6,Xp=7,bu="attached",qp="detached",zd=300,Ls=301,Is=302,jl=303,Yl=304,po=306,$i=1e3,yi=1001,no=1002,Jt=1003,Hd=1004,hr=1005,fn=1006,Va=1007,ei=1008,zn=1009,Gd=1010,Vd=1011,Pr=1012,Vc=1013,Xi=1014,Rn=1015,$r=1016,Wc=1017,$c=1018,Lr=1020,Wd=35902,$d=35899,Xd=1021,qd=1022,xn=1023,Ir=1026,Nr=1027,Xc=1028,qc=1029,jd=1030,jc=1031,Yc=1033,Wa=33776,$a=33777,Xa=33778,qa=33779,Kl=35840,Jl=35841,Zl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,uc=37815,hc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,vc=36492,_c=36494,yc=36495,xc=36283,bc=36284,Sc=36285,Mc=36286,jp=2200,Yp=2201,Kp=2202,Dr=2300,Ur=2301,Ro=2302,vs=2400,_s=2401,io=2402,Kc=2500,Jp=2501,Zp=0,Yd=1,Ec=2,Qp=3200,em=3201,Kd=0,tm=1,gi="",Tt="srgb",nn="srgb-linear",so="linear",bt="srgb",Ki=7680,Su=519,nm=512,im=513,sm=514,Jd=515,rm=516,am=517,om=518,lm=519,wc=35044,Mu="300 es",kn=2e3,ro=2001;class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eu=1234567;const gr=Math.PI/180,Ns=180/Math.PI;function Sn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Jc(i,e){return(i%e+e)%e}function cm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function um(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function hm(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function dm(i,e=1){return e-Math.abs(Jc(i,e*2)-e)}function fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function vm(i){return i*(.5-Math.random())}function _m(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(i){return i*gr}function xm(i){return i*Ns}function bm(i){return(i&i-1)===0&&i!==0}function Sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Em(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zd={DEG2RAD:gr,RAD2DEG:Ns,generateUUID:Sn,clamp:ct,euclideanModulo:Jc,mapLinear:cm,inverseLerp:um,lerp:vr,damp:hm,pingpong:dm,smoothstep:fm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:vm,seededRandom:_m,degToRad:ym,radToDeg:xm,isPowerOfTwo:bm,ceilPowerOfTwo:Sm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:Em,normalize:_t,denormalize:Cn};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==p){let g=1-o;const m=l*d+c*f+h*p+u*y,S=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){const b=Math.sqrt(T),E=Math.atan2(b,m*S);g=Math.sin(g*E)/b,o=Math.sin(o*E)/b}const x=o*S;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+y*x,g===1-o){const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new z,wu=new Pn;class ot{constructor(e,t,n,s,r,a,o,l,c){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],S=s[1],T=s[4],x=s[7],b=s[2],E=s[5],M=s[8];return r[0]=a*y+o*S+l*b,r[3]=a*g+o*T+l*E,r[6]=a*m+o*x+l*M,r[1]=c*y+h*S+u*b,r[4]=c*g+h*T+u*E,r[7]=c*m+h*x+u*M,r[2]=d*y+f*S+p*b,r[5]=d*g+f*T+p*E,r[8]=d*m+f*x+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lo.makeScale(e,t)),this}rotate(e){return this.premultiply(Lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new ot;function Qd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wm(){const i=Or("canvas");return i.style.display="block",i}const Tu={};function kr(i){i in Tu||(Tu[i]=!0,console.warn(i))}function Tm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Au=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Am(){const i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:e,whitePoint:n,transfer:so,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}const dt=Am();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ji;class Cm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=Or("canvas")),Ji.width=e.width,Ji.height=e.height;const s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rm=0;class Zc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Io(s[a].image)):r.push(Io(s[a]))}else r=Io(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pm=0;const No=new z;class Ot extends Yi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=yi,s=yi,r=fn,a=ei,o=xn,l=zn,c=Ot.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Sn(),this.name="",this.source=new Zc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(No).x}get height(){return this.source.getSize(No).y}get depth(){return this.source.getSize(No).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=zd;Ot.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,x=(f+1)/2,b=(m+1)/2,E=(h+d)/4,M=(u+y)/4,w=(p+g)/4;return T>x&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=M/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=M/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lm extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ot(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends Lm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ef extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Im extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ln{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),ta.subVectors(this.max,Js),Zi.subVectors(e.a,Js),Qi.subVectors(e.b,Js),es.subVectors(e.c,Js),ai.subVectors(Qi,Zi),oi.subVectors(es,Qi),Ti.subVectors(Zi,es);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ti.y,Ti.x,0];return!Do(t,Zi,Qi,es,ta)||(t=[1,0,0,0,1,0,0,0,1],!Do(t,Zi,Qi,es,ta))?!1:(na.crossVectors(ai,oi),t=[na.x,na.y,na.z],Do(t,Zi,Qi,es,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new z,new z,new z,new z,new z,new z,new z,new z],En=new z,ea=new ln,Zi=new z,Qi=new z,es=new z,ai=new z,oi=new z,Ti=new z,Js=new z,ta=new z,na=new z,Ai=new z;function Do(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);const o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Nm=new ln,Zs=new z,Uo=new z;class Gn{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);const t=Zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Uo)),this.expandByPoint(Zs.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qn=new z,Oo=new z,ia=new z,li=new z,ko=new z,sa=new z,Fo=new z;class Xr{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oo.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Oo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ia),o=li.dot(this.direction),l=-li.dot(ia),c=li.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oo).addScaledVector(ia,d),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){ko.subVectors(t,e),sa.subVectors(n,e),Fo.crossVectors(ko,sa);let a=this.direction.dot(Fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,e);const l=o*this.direction.dot(sa.crossVectors(li,sa));if(l<0)return null;const c=o*this.direction.dot(ko.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(Fo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class at{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){const d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Um)}lookAt(e,t,n){const s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ci.crossVectors(n,un),ci.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ci.crossVectors(n,un)),ci.normalize(),ra.crossVectors(un,ci),s[0]=ci.x,s[4]=ra.x,s[8]=un.x,s[1]=ci.y,s[5]=ra.y,s[9]=un.y,s[2]=ci.z,s[6]=ra.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],S=n[3],T=n[7],x=n[11],b=n[15],E=s[0],M=s[4],w=s[8],v=s[12],_=s[1],A=s[5],P=s[9],L=s[13],F=s[2],D=s[6],O=s[10],B=s[14],R=s[3],G=s[7],Q=s[11],N=s[15];return r[0]=a*E+o*_+l*F+c*R,r[4]=a*M+o*A+l*D+c*G,r[8]=a*w+o*P+l*O+c*Q,r[12]=a*v+o*L+l*B+c*N,r[1]=h*E+u*_+d*F+f*R,r[5]=h*M+u*A+d*D+f*G,r[9]=h*w+u*P+d*O+f*Q,r[13]=h*v+u*L+d*B+f*N,r[2]=p*E+y*_+g*F+m*R,r[6]=p*M+y*A+g*D+m*G,r[10]=p*w+y*P+g*O+m*Q,r[14]=p*v+y*L+g*B+m*N,r[3]=S*E+T*_+x*F+b*R,r[7]=S*M+T*A+x*D+b*G,r[11]=S*w+T*P+x*O+b*Q,r[15]=S*v+T*L+x*B+b*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+y*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],S=u*g*c-y*d*c+y*l*f-o*g*f-u*l*m+o*d*m,T=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,x=h*y*c-p*u*c+p*o*f-a*y*f-h*o*m+a*u*m,b=p*u*l-h*y*l-p*o*d+a*y*d+h*o*g-a*u*g,E=t*S+n*T+s*x+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=S*M,e[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*m-n*d*m)*M,e[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*m+n*l*m)*M,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*M,e[4]=T*M,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*M,e[6]=(p*l*r-a*g*r-p*s*c+t*g*c+a*s*m-t*l*m)*M,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*M,e[8]=x*M,e[9]=(p*u*r-h*y*r-p*n*f+t*y*f+h*n*m-t*u*m)*M,e[10]=(a*y*r-p*o*r+p*n*c-t*y*c-a*n*m+t*o*m)*M,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*M,e[12]=b*M,e[13]=(h*y*s-p*u*s+p*n*d-t*y*d-h*n*g+t*u*g)*M,e[14]=(p*o*s-a*y*s-p*n*l+t*y*l+a*n*g-t*o*g)*M,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*M,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,S=l*c,T=l*h,x=l*u,b=n.x,E=n.y,M=n.z;return s[0]=(1-(y+m))*b,s[1]=(f+x)*b,s[2]=(p-T)*b,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+m))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(p+T)*M,s[9]=(g-S)*M,s[10]=(1-(d+y))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ts.set(s[0],s[1],s[2]).length();const a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wn.copy(this);const c=1/r,h=1/a,u=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=kn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===kn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ro)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===kn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===ro)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ts=new z,wn=new at,Dm=new z(0,0,0),Um=new z(1,1,1),ci=new z,ra=new z,un=new z,Ru=new at,Pu=new Pn;class Hn{constructor(e=0,t=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Om=0;const Lu=new z,ns=new Pn,jn=new at,aa=new z,Qs=new z,km=new z,Fm=new Pn,Iu=new z(1,0,0),Nu=new z(0,1,0),Du=new z(0,0,1),Uu={type:"added"},Bm={type:"removed"},is={type:"childadded",child:null},Bo={type:"childremoved",child:null};class St extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new z,t=new Hn,n=new Pn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new ot}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Qs,aa,this.up):jn.lookAt(aa,Qs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(jn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uu),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uu),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}St.DEFAULT_UP=new z(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new z,Yn=new z,zo=new z,Kn=new z,ss=new z,rs=new z,Ou=new z,Ho=new z,Go=new z,Vo=new z,Wo=new mt,$o=new mt,Xo=new mt;class yn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Yn.subVectors(n,t),zo.subVectors(e,t);const a=Tn.dot(Tn),o=Tn.dot(Yn),l=Tn.dot(zo),c=Yn.dot(Yn),h=Yn.dot(zo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wo.setScalar(0),$o.setScalar(0),Xo.setScalar(0),Wo.fromBufferAttribute(e,t),$o.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wo,r.x),a.addScaledVector($o,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Yn.subVectors(e,t),Tn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,n),rs.subVectors(r,n),Ho.subVectors(e,n);const l=ss.dot(Ho),c=rs.dot(Ho);if(l<=0&&c<=0)return t.copy(n);Go.subVectors(e,s);const h=ss.dot(Go),u=rs.dot(Go);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ss,a);Vo.subVectors(e,r);const f=ss.dot(Vo),p=rs.dot(Vo);if(p>=0&&f<=p)return t.copy(r);const y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rs,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ou.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Ou,o);const m=1/(g+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},oa={h:0,s:0,l:0};function qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Jc(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qo(a,r,e+1/3),this.g=qo(a,r,e),this.b=qo(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return dt.workingToColorSpace(jt.copy(this),e),Math.round(ct(jt.r*255,0,255))*65536+Math.round(ct(jt.g*255,0,255))*256+Math.round(ct(jt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Tt){dt.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(oa);const n=vr(ui.h,oa.h,t),s=vr(ui.s,oa.s,t),r=vr(ui.l,oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new qe;qe.NAMES=tf;let zm=0;class Ln extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Ms,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bn extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new z,la=new _e;let Hm=0;class Xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}}class nf extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sf extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Gm=0;const vn=new at,jo=new St,as=new z,hn=new ln,er=new ln,Bt=new z;class Dt extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qd(e)?sf:nf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(hn.min,er.min),hn.expandByPoint(Bt),Bt.addVectors(hn.max,er.max),hn.expandByPoint(Bt)):(hn.expandByPoint(er.min),hn.expandByPoint(er.max))}hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(e,c),Bt.add(as)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new z,l[w]=new z;const c=new z,h=new z,u=new z,d=new _e,f=new _e,p=new _e,y=new z,g=new z;function m(w,v,_){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,v),p.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),o[w].add(y),o[v].add(y),o[_].add(y),l[w].add(g),l[v].add(g),l[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,v=S.length;w<v;++w){const _=S[w],A=_.start,P=_.count;for(let L=A,F=A+P;L<F;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const T=new z,x=new z,b=new z,E=new z;function M(w){b.fromBufferAttribute(s,w),E.copy(b);const v=o[w];T.copy(v),T.sub(b.multiplyScalar(b.dot(v))).normalize(),x.crossVectors(E,v);const A=x.dot(l[w])<0?-1:1;a.setXYZW(w,T.x,T.y,T.z,A)}for(let w=0,v=S.length;w<v;++w){const _=S[w],A=_.start,P=_.count;for(let L=A,F=A+P;L<F;L+=3)M(e.getX(L+0)),M(e.getX(L+1)),M(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ku=new at,Ci=new Xr,ca=new Gn,Fu=new z,ua=new z,ha=new z,da=new z,Yo=new z,fa=new z,Bu=new z,pa=new z;class et extends St{constructor(e=new Dt,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Yo.fromBufferAttribute(u,e),a?fa.addScaledVector(Yo,h):fa.addScaledVector(Yo.sub(t),h))}t.add(fa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(ca.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(ca,Fu)===null||Ci.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(ku.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(ku),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){const g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=S,b=T;x<b;x+=3){const E=o.getX(x),M=o.getX(x+1),w=o.getX(x+2);s=ma(this,m,e,n,c,h,u,E,M,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){const S=o.getX(g),T=o.getX(g+1),x=o.getX(g+2);s=ma(this,a,e,n,c,h,u,S,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){const g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=S,b=T;x<b;x+=3){const E=x,M=x+1,w=x+2;s=ma(this,m,e,n,c,h,u,E,M,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){const S=g,T=g+1,x=g+2;s=ma(this,a,e,n,c,h,u,S,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Vm(i,e,t,n,s,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ii,o),l===null)return null;pa.copy(o),pa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(pa);return c<t.near||c>t.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ua),i.getVertexPosition(l,ha),i.getVertexPosition(c,da);const h=Vm(i,e,t,n,ua,ha,da,Bu);if(h){const u=new z;yn.getBarycoord(Bu,ua,ha,da,u),s&&(h.uv=yn.getInterpolatedAttribute(s,o,l,c,u,new _e)),r&&(h.uv1=yn.getInterpolatedAttribute(r,o,l,c,u,new _e)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new z,materialIndex:0};yn.getNormal(ua,ha,da,d.normal),h.face=d,h.barycoord=u}return h}class Mt extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function p(y,g,m,S,T,x,b,E,M,w,v){const _=x/M,A=b/w,P=x/2,L=b/2,F=E/2,D=M+1,O=w+1;let B=0,R=0;const G=new z;for(let Q=0;Q<O;Q++){const N=Q*A-L;for(let K=0;K<D;K++){const de=K*_-P;G[y]=de*S,G[g]=N*T,G[m]=F,c.push(G.x,G.y,G.z),G[y]=0,G[g]=0,G[m]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(K/M),u.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let N=0;N<M;N++){const K=d+N+D*Q,de=d+N+D*(Q+1),Le=d+(N+1)+D*(Q+1),Ne=d+(N+1)+D*Q;l.push(K,de,Ne),l.push(de,Le,Ne),R+=6}o.addGroup(f,R,v),f+=R,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){const e={};for(let t=0;t<i.length;t++){const n=Ds(i[t]);for(const s in n)e[s]=n[s]}return e}function Wm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const $m={clone:Ds,merge:tn};var Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class af extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new z,zu=new _e,Hu=new _e;class Ht extends af{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,zu,Hu),t.subVectors(Hu,zu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const os=-90,ls=1;class jm extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(os,ls,e,t);s.layers=this.layers,this.add(s);const r=new Ht(os,ls,e,t);r.layers=this.layers,this.add(r);const a=new Ht(os,ls,e,t);a.layers=this.layers,this.add(a);const o=new Ht(os,ls,e,t);o.layers=this.layers,this.add(o);const l=new Ht(os,ls,e,t);l.layers=this.layers,this.add(l);const c=new Ht(os,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class of extends Ot{constructor(e=[],t=Ls,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ym extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new of(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:xi});r.uniforms.tEquirect.value=t;const a=new et(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=fn),new jm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class vt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Km={type:"move"};class Ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class eu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new eu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qr extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new z;class Fr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cf extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let cs;const tr=new z,us=new z,hs=new z,ds=new _e,nr=new _e,uf=new at,ga=new z,ir=new z,va=new z,Gu=new _e,Jo=new _e,Vu=new _e;class Jm extends St{constructor(e=new cf){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lf(t,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new Fr(n,3,0,!1)),cs.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=cs,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),uf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-hs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;_a(ga.set(-.5,-.5,0),hs,a,us,s,r),_a(ir.set(.5,-.5,0),hs,a,us,s,r),_a(va.set(.5,.5,0),hs,a,us,s,r),Gu.set(0,0),Jo.set(1,0),Vu.set(1,1);let o=e.ray.intersectTriangle(ga,ir,va,!1,tr);if(o===null&&(_a(ir.set(-.5,.5,0),hs,a,us,s,r),Jo.set(0,1),o=e.ray.intersectTriangle(ga,va,ir,!1,tr),o===null))return;const l=e.ray.origin.distanceTo(tr);l<e.near||l>e.far||t.push({distance:l,point:tr.clone(),uv:yn.getInterpolation(tr,ga,ir,va,Gu,Jo,Vu,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function _a(i,e,t,n,s,r){ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*ds.x-s*ds.y,nr.y=s*ds.x+r*ds.y):nr.copy(ds),i.copy(e),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4(uf)}const Wu=new z,$u=new mt,Xu=new mt,Zm=new z,qu=new at,ya=new z,Zo=new Gn,ju=new at,Qo=new Xr;class Qm extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingBox.expandByPoint(ya)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingSphere.expandByPoint(ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(s),e.ray.intersectsSphere(Zo)!==!1&&(ju.copy(s).invert(),Qo.copy(e.ray).applyMatrix4(ju),!(this.boundingBox!==null&&Qo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;$u.fromBufferAttribute(s.attributes.skinIndex,e),Xu.fromBufferAttribute(s.attributes.skinWeight,e),Wu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Xu.getComponent(r);if(a!==0){const o=$u.getComponent(r);qu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Zm.copy(Wu).applyMatrix4(qu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class hf extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class df extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Jt,h=Jt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yu=new at,e0=new at;class tu{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:e0;Yu.multiplyMatrices(o,t[r]),Yu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new tu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new df(t,e,e,xn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new hf),this.bones.push(a),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Tc extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fs=new at,Ku=new at,xa=[],Ju=new ln,t0=new at,sr=new et,rr=new Gn;class nu extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Ju.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Ju)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),rr.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Ku.multiplyMatrices(n,fs),sr.matrixWorld=Ku,sr.raycast(e,xa);for(let a=0,o=xa.length;a<o;a++){const l=xa[a];l.instanceId=r,l.object=this,t.push(l)}xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new df(new Float32Array(s*this.count),s,this.count,Xc,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const el=new z,n0=new z,i0=new ot;class Ui{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=el.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||i0.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Gn,s0=new _e(.5,.5),ba=new z;class iu{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,a=new Ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],S=r[12],T=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-p,b-S).normalize(),s[1].setComponents(c+a,f+h,m+p,b+S).normalize(),s[2].setComponents(c+o,f+u,m+y,b+T).normalize(),s[3].setComponents(c-o,f-u,m-y,b-T).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,m-g,b-x).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-x).normalize(),t===kn)s[5].setComponents(c+l,f+d,m+g,b+x).normalize();else if(t===ro)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=s0.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ff extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ao=new z,oo=new z,Zu=new at,ar=new Xr,Sa=new Gn,tl=new z,Qu=new z;class su extends St{constructor(e=new Dt,t=new ff){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ao.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Zu.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Zu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){const m=h.getX(y),S=h.getX(y+1),T=Ma(this,e,ar,l,m,S,y);T&&t.push(T)}if(this.isLineLoop){const y=h.getX(p-1),g=h.getX(f),m=Ma(this,e,ar,l,y,g,p-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){const m=Ma(this,e,ar,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){const y=Ma(this,e,ar,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ma(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),t.distanceSqToSegment(ao,oo,tl,Qu)>n)return;tl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(tl);if(!(c<e.near||c>e.far))return{distance:c,point:Qu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const eh=new z,th=new z;class r0 extends su{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)eh.fromBufferAttribute(t,s),th.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eh.distanceTo(th);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class a0 extends su{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class pf extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nh=new at,Ac=new Xr,Ea=new Gn,wa=new z;class o0 extends St{constructor(e=new Dt,t=new pf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;nh.copy(s).invert(),Ac.copy(e.ray).applyMatrix4(nh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){const g=c.getX(p);wa.fromBufferAttribute(u,g),ih(wa,g,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)wa.fromBufferAttribute(u,p),ih(wa,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ih(i,e,t,n,s,r,a){const o=Ac.distanceSqToPoint(i);if(o<t){const l=new z;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class mo extends Ot{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mf extends Ot{constructor(e,t,n=Xi,s,r,a,o=Jt,l=Jt,c,h=Ir,u=1){if(h!==Ir&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class gf extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class go extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new z,h=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const y=[],g=n/2;let m=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(f,2));function S(){const x=new z,b=new z;let E=0;const M=(t-e)/n;for(let w=0;w<=r;w++){const v=[],_=w/r,A=_*(t-e)+e;for(let P=0;P<=s;P++){const L=P/s,F=L*l+o,D=Math.sin(F),O=Math.cos(F);b.x=A*D,b.y=-_*n+g,b.z=A*O,u.push(b.x,b.y,b.z),x.set(D,M,O).normalize(),d.push(x.x,x.y,x.z),f.push(L,1-_),v.push(p++)}y.push(v)}for(let w=0;w<s;w++)for(let v=0;v<r;v++){const _=y[v][w],A=y[v+1][w],P=y[v+1][w+1],L=y[v][w+1];(e>0||v!==0)&&(h.push(_,A,L),E+=3),(t>0||v!==r-1)&&(h.push(A,P,L),E+=3)}c.addGroup(m,E,0),m+=E}function T(x){const b=p,E=new _e,M=new z;let w=0;const v=x===!0?e:t,_=x===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),p++;const A=p;for(let P=0;P<=s;P++){const F=P/s*l+o,D=Math.cos(F),O=Math.sin(F);M.x=v*O,M.y=g*_,M.z=v*D,u.push(M.x,M.y,M.z),d.push(0,_,0),E.x=D*.5+.5,E.y=O*.5*_+.5,f.push(E.x,E.y),p++}for(let P=0;P<s;P++){const L=b+P,F=A+P;x===!0?h.push(F,F+1,L):h.push(F+1,F,L),w+=3}c.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class On extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new On(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,s=[],r=[],a=[],o=new z,l=new at;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ru extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class l0 extends ru{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function au(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Ta=new z,nl=new au,il=new au,sl=new au;class vf extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),c=Ta);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),nl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),il.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),sl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),il.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(nl.calc(l),il.calc(l),sl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function sh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function c0(i,e){const t=1-i;return t*t*e}function u0(i,e){return 2*(1-i)*i*e}function h0(i,e){return i*i*e}function _r(i,e,t,n){return c0(i,e)+u0(i,t)+h0(i,n)}function d0(i,e){const t=1-i;return t*t*t*e}function f0(i,e){const t=1-i;return 3*t*t*i*e}function p0(i,e){return 3*(1-i)*i*i*e}function m0(i,e){return i*i*i*e}function yr(i,e,t,n,s){return d0(i,e)+f0(i,t)+p0(i,n)+m0(i,s)}class _f extends Vn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,s.x,r.x,a.x,o.x),yr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class g0 extends Vn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,s.x,r.x,a.x,o.x),yr(e,s.y,r.y,a.y,o.y),yr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yf extends Vn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class v0 extends Vn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xf extends Vn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _0 extends Vn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y),_r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bf extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(sh(o,l.x,c.x,h.x,u.x),sh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new _e().fromArray(s))}return this}}var Cc=Object.freeze({__proto__:null,ArcCurve:l0,CatmullRomCurve3:vf,CubicBezierCurve:_f,CubicBezierCurve3:g0,EllipseCurve:ru,LineCurve:yf,LineCurve3:v0,QuadraticBezierCurve:xf,QuadraticBezierCurve3:_0,SplineCurve:bf});class y0 extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Cc[s.type]().fromJSON(s))}return this}}class rh extends y0{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yf(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new xf(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new _f(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new ru(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xr extends rh{constructor(e){super(e),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new rh().fromJSON(s))}return this}}function x0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Sf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=w0(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Br(r,a,t,o,l,c,0),a}function Sf(i,e,t,n,s){let r;if(s===O0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ah(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ah(a/n|0,i[a],i[a+1],r);return r&&Us(r,r.next)&&(Hr(r),r=r.next),r}function ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||At(t.prev,t,t.next)===0)){if(Hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&P0(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?S0(i,n,s,r):b0(i)){e.push(l.i,i.i,c.i),Hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=M0(ji(i),e),Br(i,e,t,n,s,r,2)):a===2&&E0(i,e,t,n,s,r):Br(ji(i),e,t,n,s,r,1);break}}}function b0(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&dr(s,o,r,l,a,c,p.x,p.y)&&At(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function S0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(At(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),y=Math.max(o,l,c),g=Math.max(h,u,d),m=Rc(f,p,e,t,n),S=Rc(y,g,e,t,n);let T=i.prevZ,x=i.nextZ;for(;T&&T.z>=m&&x&&x.z<=S;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&dr(o,h,l,u,c,d,T.x,T.y)&&At(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&dr(o,h,l,u,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&dr(o,h,l,u,c,d,T.x,T.y)&&At(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&dr(o,h,l,u,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function M0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Us(n,s)&&Ef(n,t,t.next,s)&&zr(n,s)&&zr(s,n)&&(e.push(n.i,t.i,s.i),Hr(t),Hr(t.next),t=i=s),t=t.next}while(t!==i);return ji(t)}function E0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N0(a,o)){let l=wf(a,o);a=ji(a,a.next),l=ji(l,l.next),Br(a,e,t,n,s,r,0),Br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function w0(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Sf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(I0(c))}s.sort(T0);for(let r=0;r<s.length;r++)t=A0(s[r],t);return t}function T0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function A0(i,e){const t=C0(i,e);if(!t)return e;const n=wf(t,i);return ji(n,n.next),ji(t,t.next)}function C0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Mf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);zr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&R0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function R0(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function P0(i,e,t,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function I0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Mf(i,e,t,n,s,r,a,o)}function N0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!D0(i,e)&&(zr(i,e)&&zr(e,i)&&U0(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Us(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function Ef(i,e,t,n){const s=Ca(At(i,e,t)),r=Ca(At(i,e,n)),a=Ca(At(t,n,i)),o=Ca(At(t,n,e));return!!(s!==r&&a!==o||s===0&&Aa(i,t,e)||r===0&&Aa(i,n,e)||a===0&&Aa(t,i,n)||o===0&&Aa(t,e,n))}function Aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ca(i){return i>0?1:i<0?-1:0}function D0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function U0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wf(i,e){const t=Pc(i.i,i.x,i.y),n=Pc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ah(i,e,t,n){const s=Pc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class k0{static triangulate(e,t,n=2){return x0(e,t,n)}}class ys{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ys.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];oh(e),lh(n,e);let a=e.length;t.forEach(oh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,lh(n,t[l]);const o=k0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function oh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ws extends Dt{constructor(e=new xr([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:F0;let T,x=!1,b,E,M,w;m&&(T=m.getSpacedPoints(h),x=!0,d=!1,b=m.computeFrenetFrames(h,!1),E=new z,M=new z,w=new z),d||(g=0,f=0,p=0,y=0);const v=o.extractPoints(c);let _=v.shape;const A=v.holes;if(!ys.isClockWise(_)){_=_.reverse();for(let ie=0,oe=A.length;ie<oe;ie++){const le=A[ie];ys.isClockWise(le)&&(A[ie]=le.reverse())}}function L(ie){const le=10000000000000001e-36;let ce=ie[0];for(let Se=1;Se<=ie.length;Se++){const ge=Se%ie.length,we=ie[ge],Ke=we.x-ce.x,Je=we.y-ce.y,U=Ke*Ke+Je*Je,C=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ce.x),Math.abs(ce.y)),$=le*C*C;if(U<=$){ie.splice(ge,1),Se--;continue}ce=we}}L(_),A.forEach(L);const F=A.length,D=_;for(let ie=0;ie<F;ie++){const oe=A[ie];_=_.concat(oe)}function O(ie,oe,le){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(oe,le)}const B=_.length;function R(ie,oe,le){let ce,Se,ge;const we=ie.x-oe.x,Ke=ie.y-oe.y,Je=le.x-ie.x,U=le.y-ie.y,C=we*we+Ke*Ke,$=we*U-Ke*Je;if(Math.abs($)>Number.EPSILON){const Z=Math.sqrt(C),pe=Math.sqrt(Je*Je+U*U),J=oe.x-Ke/Z,De=oe.y+we/Z,Te=le.x-U/pe,Ge=le.y+Je/pe,q=((Te-J)*U-(Ge-De)*Je)/(we*U-Ke*Je);ce=J+we*q-ie.x,Se=De+Ke*q-ie.y;const V=ce*ce+Se*Se;if(V<=2)return new _e(ce,Se);ge=Math.sqrt(V/2)}else{let Z=!1;we>Number.EPSILON?Je>Number.EPSILON&&(Z=!0):we<-Number.EPSILON?Je<-Number.EPSILON&&(Z=!0):Math.sign(Ke)===Math.sign(U)&&(Z=!0),Z?(ce=-Ke,Se=we,ge=Math.sqrt(C)):(ce=we,Se=Ke,ge=Math.sqrt(C/2))}return new _e(ce/ge,Se/ge)}const G=[];for(let ie=0,oe=D.length,le=oe-1,ce=ie+1;ie<oe;ie++,le++,ce++)le===oe&&(le=0),ce===oe&&(ce=0),G[ie]=R(D[ie],D[le],D[ce]);const Q=[];let N,K=G.concat();for(let ie=0,oe=F;ie<oe;ie++){const le=A[ie];N=[];for(let ce=0,Se=le.length,ge=Se-1,we=ce+1;ce<Se;ce++,ge++,we++)ge===Se&&(ge=0),we===Se&&(we=0),N[ce]=R(le[ce],le[ge],le[we]);Q.push(N),K=K.concat(N)}let de;if(g===0)de=ys.triangulateShape(D,A);else{const ie=[],oe=[];for(let le=0;le<g;le++){const ce=le/g,Se=f*Math.cos(ce*Math.PI/2),ge=p*Math.sin(ce*Math.PI/2)+y;for(let we=0,Ke=D.length;we<Ke;we++){const Je=O(D[we],G[we],ge);Ae(Je.x,Je.y,-Se),ce===0&&ie.push(Je)}for(let we=0,Ke=F;we<Ke;we++){const Je=A[we];N=Q[we];const U=[];for(let C=0,$=Je.length;C<$;C++){const Z=O(Je[C],N[C],ge);Ae(Z.x,Z.y,-Se),ce===0&&U.push(Z)}ce===0&&oe.push(U)}}de=ys.triangulateShape(ie,oe)}const Le=de.length,Ne=p+y;for(let ie=0;ie<B;ie++){const oe=d?O(_[ie],K[ie],Ne):_[ie];x?(M.copy(b.normals[0]).multiplyScalar(oe.x),E.copy(b.binormals[0]).multiplyScalar(oe.y),w.copy(T[0]).add(M).add(E),Ae(w.x,w.y,w.z)):Ae(oe.x,oe.y,0)}for(let ie=1;ie<=h;ie++)for(let oe=0;oe<B;oe++){const le=d?O(_[oe],K[oe],Ne):_[oe];x?(M.copy(b.normals[ie]).multiplyScalar(le.x),E.copy(b.binormals[ie]).multiplyScalar(le.y),w.copy(T[ie]).add(M).add(E),Ae(w.x,w.y,w.z)):Ae(le.x,le.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){const oe=ie/g,le=f*Math.cos(oe*Math.PI/2),ce=p*Math.sin(oe*Math.PI/2)+y;for(let Se=0,ge=D.length;Se<ge;Se++){const we=O(D[Se],G[Se],ce);Ae(we.x,we.y,u+le)}for(let Se=0,ge=A.length;Se<ge;Se++){const we=A[Se];N=Q[Se];for(let Ke=0,Je=we.length;Ke<Je;Ke++){const U=O(we[Ke],N[Ke],ce);x?Ae(U.x,U.y+T[h-1].y,T[h-1].x+le):Ae(U.x,U.y,u+le)}}}ne(),he();function ne(){const ie=s.length/3;if(d){let oe=0,le=B*oe;for(let ce=0;ce<Le;ce++){const Se=de[ce];xe(Se[2]+le,Se[1]+le,Se[0]+le)}oe=h+g*2,le=B*oe;for(let ce=0;ce<Le;ce++){const Se=de[ce];xe(Se[0]+le,Se[1]+le,Se[2]+le)}}else{for(let oe=0;oe<Le;oe++){const le=de[oe];xe(le[2],le[1],le[0])}for(let oe=0;oe<Le;oe++){const le=de[oe];xe(le[0]+B*h,le[1]+B*h,le[2]+B*h)}}n.addGroup(ie,s.length/3-ie,0)}function he(){const ie=s.length/3;let oe=0;Pe(D,oe),oe+=D.length;for(let le=0,ce=A.length;le<ce;le++){const Se=A[le];Pe(Se,oe),oe+=Se.length}n.addGroup(ie,s.length/3-ie,1)}function Pe(ie,oe){let le=ie.length;for(;--le>=0;){const ce=le;let Se=le-1;Se<0&&(Se=ie.length-1);for(let ge=0,we=h+g*2;ge<we;ge++){const Ke=B*ge,Je=B*(ge+1),U=oe+ce+Ke,C=oe+Se+Ke,$=oe+Se+Je,Z=oe+ce+Je;fe(U,C,$,Z)}}}function Ae(ie,oe,le){l.push(ie),l.push(oe),l.push(le)}function xe(ie,oe,le){ze(ie),ze(oe),ze(le);const ce=s.length/3,Se=S.generateTopUV(n,s,ce-3,ce-2,ce-1);k(Se[0]),k(Se[1]),k(Se[2])}function fe(ie,oe,le,ce){ze(ie),ze(oe),ze(ce),ze(oe),ze(le),ze(ce);const Se=s.length/3,ge=S.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);k(ge[0]),k(ge[1]),k(ge[3]),k(ge[1]),k(ge[2]),k(ge[3])}function ze(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function k(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cc[s.type]().fromJSON(s)),new ws(n,e.options)}}const F0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-u),new _e(d,1-p),new _e(y,1-m)]:[new _e(o,1-l),new _e(h,1-u),new _e(f,1-p),new _e(g,1-m)]}};function B0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class vo extends Dt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new z,d=new _e,f=new z,p=new z,y=new z;let g=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let S=0;S<=t;S++){const T=n+S*h*s,x=Math.sin(T),b=Math.cos(T);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*x,u.y=e[E].y,u.z=e[E].x*b,a.push(u.x,u.y,u.z),d.x=S/t,d.y=E/(e.length-1),o.push(d.x,d.y);const M=l[3*E+0]*x,w=l[3*E+1],v=l[3*E+0]*b;c.push(M,w,v)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){const x=T+S*e.length,b=x,E=x+e.length,M=x+e.length+1,w=x+1;r.push(b,E,w),r.push(M,w,E)}this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.points,e.segments,e.phiStart,e.phiLength)}}class Os extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){const S=m*d-a;for(let T=0;T<c;T++){const x=T*u-r;p.push(x,-S,0),y.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const T=S+c*m,x=S+c*(m+1),b=S+1+c*(m+1),E=S+1+c*m;f.push(T,x,E),f.push(x,b,E)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lt extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new z,d=new z,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){const S=[],T=m/n;let x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const E=b/t;u.x=-e*Math.cos(s+E*r)*Math.sin(a+T*o),u.y=e*Math.cos(a+T*o),u.z=e*Math.sin(s+E*r)*Math.sin(a+T*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(E+x,1-T),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const T=h[m][S+1],x=h[m][S],b=h[m+1][S],E=h[m+1][S+1];(m!==0||a>0)&&f.push(T,x,E),(m!==n-1||l<Math.PI)&&f.push(x,b,E)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ks extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new z,u=new z,d=new z;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const y=p/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,S=(s+1)*f+p;a.push(y,g,S),a.push(g,m,S)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class st extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wn extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class z0 extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class H0 extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function G0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function V0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ch(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Tf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class jr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class W0 extends jr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vs,endingEnd:vs}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _s:r=e,o=2*t-n;break;case io:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _s:a=e,l=2*n-t;break;case io:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,S=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*y+.5*p,x=f*g-f*y;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+S*a[c+b]+T*a[l+b]+x*a[u+b];return r}}class Af extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class $0 extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class In{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new W0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Ur:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Ur;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&G0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ur;class Ws extends In{constructor(e,t,n){super(e,t,n)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Dr;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Cf extends In{constructor(e,t,n,s){super(e,t,n,s)}}Cf.prototype.ValueTypeName="color";class Fs extends In{constructor(e,t,n,s){super(e,t,n,s)}}Fs.prototype.ValueTypeName="number";class X0 extends jr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Bs extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new X0(this.times,this.values,this.getValueSize(),e)}}Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class $s extends In{constructor(e,t,n){super(e,t,n)}}$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Dr;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;class zs extends In{constructor(e,t,n,s){super(e,t,n,s)}}zs.prototype.ValueTypeName="vector";class Lc{constructor(e="",t=-1,n=[],s=Kc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(j0(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=V0(l);l=ch(l,1,h),c=ch(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Fs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,y){if(f.length!==0){const g=[],m=[];Tf(f,g,m,p),g.length!==0&&y.push(new u(d,g,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let y=0;y<d[p].morphTargets.length;y++)f[d[p].morphTargets[y]]=-1;for(const y in f){const g=[],m=[];for(let S=0;S!==d[p].morphTargets.length;++S){const T=d[p];g.push(T.time),m.push(T.morphTarget===y?1:0)}s.push(new Fs(".morphTargetInfluence["+y+"]",g,m))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(zs,f+".position",d,"pos",s),n(Bs,f+".quaternion",d,"rot",s),n(zs,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function q0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fs;case"vector":case"vector2":case"vector3":case"vector4":return zs;case"color":return Cf;case"quaternion":return Bs;case"bool":case"boolean":return Ws;case"string":return $s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function j0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=q0(i.type);if(i.times===void 0){const t=[],n=[];Tf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Y0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const K0=new Y0;class Xs{constructor(e){this.manager=e!==void 0?e:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Jn={};class J0 extends Error{constructor(e,t){super(e),this.response=t}}class Rf extends Xs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ti.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Jn[e]!==void 0){Jn[e].push({onLoad:t,onProgress:n,onError:s});return}Jn[e]=[],Jn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Jn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let y=0;const g=new ReadableStream({start(m){S();function S(){u.read().then(({done:T,value:x})=>{if(T)m.close();else{y+=x.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let E=0,M=h.length;E<M;E++){const w=h[E];w.onProgress&&w.onProgress(b)}m.enqueue(x),S()}},T=>{m.error(T)})}}});return new Response(g)}else throw new J0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ti.add(`file:${e}`,c);const h=Jn[e];delete Jn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Jn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ps=new WeakMap;class Z0 extends Xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ti.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ps.get(a);u===void 0&&(u=[],ps.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Or("img");function l(){h(),t&&t(this);const u=ps.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ps.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ti.remove(`image:${e}`);const d=ps.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ti.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Pf extends Xs{constructor(e){super(e)}load(e,t,n,s){const r=new Ot,a=new Z0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class _o extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Yr extends _o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const rl=new at,uh=new z,hh=new z;class ou{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new iu,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Q0 extends ou{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class eg extends _o{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Q0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const dh=new at,or=new z,al=new z;class tg extends ou{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),al.copy(n.position),al.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(al),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh,n.coordinateSystem,n.reversedDepth)}}class ng extends _o{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yo extends af{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ig extends ou{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ei extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new ig}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class br{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const ol=new WeakMap;class sg extends Xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ti.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(ol.has(a)===!0)s&&s(ol.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ol.set(l,c),ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class rg extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ag{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class og{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Pn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;Pn.multiplyQuaternionsFlat(e,a,e,t,e,n),Pn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const lu="\\[\\]\\.:\\/",lg=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",cg="[^"+lu.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",cu),hg=/(WCOD+)?/.source.replace("WCOD",cg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),pg=new RegExp("^"+ug+hg+dg+fg+"$"),mg=["material","materials","bones","map"];class gg{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){const t=pg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=gg;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class vg{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:vs,endingEnd:vs};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Yp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Jp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Kc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===Kp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===jp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=_s,s.endingEnd=_s):(e?s.endingStart=this.zeroSlopeAtStart?_s:vs:s.endingStart=io,t?s.endingEnd=this.zeroSlopeAtEnd?_s:vs:s.endingEnd=io)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const _g=new Float32Array(1);class yg extends Yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=s[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const y=t&&t._propertyBindings[u].binding.parsedPath;p=new og(gt.create(n,f,y),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Af(new Float32Array(2),new Float32Array(2),1,_g),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Lc.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Kc),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new vg(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Lc.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const fh=new at;class xg{constructor(e,t,n=0,s=1/0){this.ray=new Xr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(e,t=!0,n=[]){return Ic(e,this,n,t),n.sort(ph),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ic(e[s],this,n,t);return n.sort(ph),n}}function ph(i,e){return i.distance-e.distance}function Ic(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ic(r[a],e,t,!0)}}function mh(i,e,t,n){const s=bg(n);switch(t){case Xd:return i*e;case Xc:return i*e/s.components*s.byteLength;case qc:return i*e/s.components*s.byteLength;case jd:return i*e*2/s.components*s.byteLength;case jc:return i*e*2/s.components*s.byteLength;case qd:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Yc:return i*e*4/s.components*s.byteLength;case Wa:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Ql:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case Zl:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(i){switch(i){case zn:case Gd:return{byteLength:1,components:1};case Pr:case Vd:case $r:return{byteLength:2,components:1};case Wc:case $c:return{byteLength:2,components:4};case Xi:case Vc:case Rn:return{byteLength:4,components:1};case Wd:case $d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);function Lf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sg(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Og=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pv=`uniform bool receiveShadow;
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
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xv=`PhysicalMaterial material;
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
#endif`,bv=`struct PhysicalMaterial {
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
}`,Sv=`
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
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ov=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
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
#endif`,Bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$v=`#ifdef USE_NORMALMAP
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
#endif`,Xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,P_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,F_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,V_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,$_=`#define PHONG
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
}`,X_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Y_=`#define TOON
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
}`,K_=`uniform float size;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Mg,alphahash_pars_fragment:Eg,alphamap_fragment:wg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Cg,aomap_fragment:Rg,aomap_pars_fragment:Pg,batching_pars_vertex:Lg,batching_vertex:Ig,begin_vertex:Ng,beginnormal_vertex:Dg,bsdfs:Ug,iridescence_fragment:Og,bumpmap_pars_fragment:kg,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Hg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:$g,common:Xg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Kg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Zg,colorspace_fragment:Qg,colorspace_pars_fragment:ev,envmap_fragment:tv,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:sv,envmap_physical_pars_fragment:mv,envmap_vertex:rv,fog_vertex:av,fog_pars_vertex:ov,fog_fragment:lv,fog_pars_fragment:cv,gradientmap_pars_fragment:uv,lightmap_pars_fragment:hv,lights_lambert_fragment:dv,lights_lambert_pars_fragment:fv,lights_pars_begin:pv,lights_toon_fragment:gv,lights_toon_pars_fragment:vv,lights_phong_fragment:_v,lights_phong_pars_fragment:yv,lights_physical_fragment:xv,lights_physical_pars_fragment:bv,lights_fragment_begin:Sv,lights_fragment_maps:Mv,lights_fragment_end:Ev,logdepthbuf_fragment:wv,logdepthbuf_pars_fragment:Tv,logdepthbuf_pars_vertex:Av,logdepthbuf_vertex:Cv,map_fragment:Rv,map_pars_fragment:Pv,map_particle_fragment:Lv,map_particle_pars_fragment:Iv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Dv,morphinstance_vertex:Uv,morphcolor_vertex:Ov,morphnormal_vertex:kv,morphtarget_pars_vertex:Fv,morphtarget_vertex:Bv,normal_fragment_begin:zv,normal_fragment_maps:Hv,normal_pars_fragment:Gv,normal_pars_vertex:Vv,normal_vertex:Wv,normalmap_pars_fragment:$v,clearcoat_normal_fragment_begin:Xv,clearcoat_normal_fragment_maps:qv,clearcoat_pars_fragment:jv,iridescence_pars_fragment:Yv,opaque_fragment:Kv,packing:Jv,premultiplied_alpha_fragment:Zv,project_vertex:Qv,dithering_fragment:e_,dithering_pars_fragment:t_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:a_,shadowmask_pars_fragment:o_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:u_,skinnormal_vertex:h_,specularmap_fragment:d_,specularmap_pars_fragment:f_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:v_,uv_pars_fragment:__,uv_pars_vertex:y_,uv_vertex:x_,worldpos_vertex:b_,background_vert:S_,background_frag:M_,backgroundCube_vert:E_,backgroundCube_frag:w_,cube_vert:T_,cube_frag:A_,depth_vert:C_,depth_frag:R_,distanceRGBA_vert:P_,distanceRGBA_frag:L_,equirect_vert:I_,equirect_frag:N_,linedashed_vert:D_,linedashed_frag:U_,meshbasic_vert:O_,meshbasic_frag:k_,meshlambert_vert:F_,meshlambert_frag:B_,meshmatcap_vert:z_,meshmatcap_frag:H_,meshnormal_vert:G_,meshnormal_frag:V_,meshphong_vert:W_,meshphong_frag:$_,meshphysical_vert:X_,meshphysical_frag:q_,meshtoon_vert:j_,meshtoon_frag:Y_,points_vert:K_,points_frag:J_,shadow_vert:Z_,shadow_frag:Q_,sprite_vert:ey,sprite_frag:ty},Oe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Un={basic:{uniforms:tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:tn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:tn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:tn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:tn([Oe.points,Oe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:tn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:tn([Oe.common,Oe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:tn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:tn([Oe.sprite,Oe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:tn([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:tn([Oe.lights,Oe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Un.physical={uniforms:tn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Pa={r:0,b:0,g:0},Pi=new Hn,ny=new at;function iy(i,e,t,n,s,r,a){const o=new qe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?t:e).get(x)),x}function y(T){let x=!1;const b=p(T);b===null?m(o,l):b&&b.isColor&&(m(b,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,x){const b=p(x);b&&(b.isCubeTexture||b.mapping===po)?(h===void 0&&(h=new et(new Mt(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Ds(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pi.copy(x.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(Pi)),h.material.toneMapped=dt.getTransfer(b.colorSpace)!==bt,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new et(new Os(2,2),new Mi({name:"BackgroundMaterial",uniforms:Ds(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=dt.getTransfer(b.colorSpace)!==bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,x){T.getRGB(Pa,rf(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,x=1){o.set(T),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:y,addToRenderList:g,dispose:S}}function sy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(_,A,P,L,F){let D=!1;const O=u(L,P,A);r!==O&&(r=O,c(r.object)),D=f(_,L,P,F),D&&p(_,L,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(_,A,P,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,A,P){const L=P.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let D=F[A.id];D===void 0&&(D={},F[A.id]=D);let O=D[L];return O===void 0&&(O=d(l()),D[L]=O),O}function d(_){const A=[],P=[],L=[];for(let F=0;F<t;F++)A[F]=0,P[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,A,P,L){const F=r.attributes,D=A.attributes;let O=0;const B=P.getAttributes();for(const R in B)if(B[R].location>=0){const Q=F[R];let N=D[R];if(N===void 0&&(R==="instanceMatrix"&&_.instanceMatrix&&(N=_.instanceMatrix),R==="instanceColor"&&_.instanceColor&&(N=_.instanceColor)),Q===void 0||Q.attribute!==N||N&&Q.data!==N.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function p(_,A,P,L){const F={},D=A.attributes;let O=0;const B=P.getAttributes();for(const R in B)if(B[R].location>=0){let Q=D[R];Q===void 0&&(R==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),R==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));const N={};N.attribute=Q,Q&&Q.data&&(N.data=Q.data),F[R]=N,O++}r.attributes=F,r.attributesNum=O,r.index=L}function y(){const _=r.newAttributes;for(let A=0,P=_.length;A<P;A++)_[A]=0}function g(_){m(_,0)}function m(_,A){const P=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;P[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),F[_]!==A&&(i.vertexAttribDivisor(_,A),F[_]=A)}function S(){const _=r.newAttributes,A=r.enabledAttributes;for(let P=0,L=A.length;P<L;P++)A[P]!==_[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function T(_,A,P,L,F,D,O){O===!0?i.vertexAttribIPointer(_,A,P,F,D):i.vertexAttribPointer(_,A,P,L,F,D)}function x(_,A,P,L){y();const F=L.attributes,D=P.getAttributes(),O=A.defaultAttributeValues;for(const B in D){const R=D[B];if(R.location>=0){let G=F[B];if(G===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(G=_.instanceColor)),G!==void 0){const Q=G.normalized,N=G.itemSize,K=e.get(G);if(K===void 0)continue;const de=K.buffer,Le=K.type,Ne=K.bytesPerElement,ne=Le===i.INT||Le===i.UNSIGNED_INT||G.gpuType===Vc;if(G.isInterleavedBufferAttribute){const he=G.data,Pe=he.stride,Ae=G.offset;if(he.isInstancedInterleavedBuffer){for(let xe=0;xe<R.locationSize;xe++)m(R.location+xe,he.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let xe=0;xe<R.locationSize;xe++)g(R.location+xe);i.bindBuffer(i.ARRAY_BUFFER,de);for(let xe=0;xe<R.locationSize;xe++)T(R.location+xe,N/R.locationSize,Le,Q,Pe*Ne,(Ae+N/R.locationSize*xe)*Ne,ne)}else{if(G.isInstancedBufferAttribute){for(let he=0;he<R.locationSize;he++)m(R.location+he,G.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let he=0;he<R.locationSize;he++)g(R.location+he);i.bindBuffer(i.ARRAY_BUFFER,de);for(let he=0;he<R.locationSize;he++)T(R.location+he,N/R.locationSize,Le,Q,N*Ne,N/R.locationSize*he*Ne,ne)}}else if(O!==void 0){const Q=O[B];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(R.location,Q);break;case 3:i.vertexAttrib3fv(R.location,Q);break;case 4:i.vertexAttrib4fv(R.location,Q);break;default:i.vertexAttrib1fv(R.location,Q)}}}}S()}function b(){w();for(const _ in n){const A=n[_];for(const P in A){const L=A[P];for(const F in L)h(L[F].object),delete L[F];delete A[P]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;const A=n[_.id];for(const P in A){const L=A[P];for(const F in L)h(L[F].object),delete L[F];delete A[P]}delete n[_.id]}function M(_){for(const A in n){const P=n[A];if(P[_.id]===void 0)continue;const L=P[_.id];for(const F in L)h(L[F].object),delete L[F];delete P[_.id]}}function w(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function ry(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y]*d[y];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==xn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const w=M===$r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==zn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Rn&&!w)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:b,maxSamples:E}}function oy(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ui,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const S=r?0:n,T=S*4;let x=m.clippingState||null;l.value=x,x=h(p,d,T,f);for(let b=0;b!==T;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const y=u!==null?u.length:0;let g=null;if(y!==0){if(g=l.value,p!==!0||g===null){const m=f+y*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,x=f;T!==y;++T,x+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function ly(i){let e=new WeakMap;function t(a,o){return o===jl?a.mapping=Ls:o===Yl&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===jl||o===Yl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ym(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const xs=4,gh=[.125,.215,.35,.446,.526,.582],Fi=20,ll=new yo,vh=new qe;let cl=null,ul=0,hl=0,dl=!1;const Oi=(1+Math.sqrt(5))/2,ms=1/Oi,_h=[new z(-Oi,ms,0),new z(Oi,ms,0),new z(-ms,0,Oi),new z(ms,0,Oi),new z(0,Oi,-ms),new z(0,Oi,ms),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],cy=new z;class yh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=cy}=r;cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cl,ul,hl),this._renderer.xr.enabled=dl,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:$r,format:xn,colorSpace:nn,depthBuffer:!1},s=xh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uy(r)),this._blurMaterial=hy(r,e,t)}return s}_compileMaterial(e){const t=new et(this._lodPlanes[0],e);this._renderer.compile(t,ll)}_sceneToCubeUV(e,t,n,s,r){const l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(vh),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const y=new bn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new et(new Mt,y);let m=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,m=!0):(y.color.copy(vh),m=!0);for(let T=0;T<6;T++){const x=T%3;x===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):x===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));const b=this._cubeSize;La(s,x*b,T>2?b:0,b,b),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ls||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;La(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ll)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_h[(s-r-1)%_h.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new et(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);const m=[];let S=0;for(let M=0;M<Fi;++M){const w=M/y,v=Math.exp(-w*w/2);m.push(v),M===0?S+=v:M<g&&(S+=2*v)}for(let M=0;M<m.length;M++)m[M]=m[M]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=p,d.mipInt.value=T-n;const x=this._sizeLods[s],b=3*x*(s>T-xs?s-T+xs:0),E=4*(this._cubeSize-x);La(t,b,E,3*x,2*x),l.setRenderTarget(t),l.render(u,ll)}}function uy(i){const e=[],t=[],n=[];let s=i;const r=i-xs+1+gh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-xs?l=gh[a-i+xs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,g=2,m=1,S=new Float32Array(y*p*f),T=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let E=0;E<f;E++){const M=E%3*2/3-1,w=E>2?0:-1,v=[M,w,0,M+2/3,w,0,M+2/3,w+1,0,M,w,0,M+2/3,w+1,0,M,w+1,0];S.set(v,y*p*E),T.set(d,g*p*E);const _=[E,E,E,E,E,E];x.set(_,m*p*E)}const b=new Dt;b.setAttribute("position",new Xt(S,y)),b.setAttribute("uv",new Xt(T,g)),b.setAttribute("faceIndex",new Xt(x,m)),e.push(b),s>xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xh(i,e,t){const n=new qi(i,e,t);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hy(i,e,t){const n=new Float32Array(Fi),s=new z(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function bh(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Sh(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function dy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===jl||l===Yl,h=l===Ls||l===Is;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new yh(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new yh(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fy(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function py(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let y=0;if(f!==null){const S=f.array;y=f.version;for(let T=0,x=S.length;T<x;T+=3){const b=S[T+0],E=S[T+1],M=S[T+2];d.push(b,E,E,M,M,b)}}else if(p!==void 0){const S=p.array;y=p.version;for(let T=0,x=S.length/3-1;T<x;T+=3){const b=T+0,E=T+1,M=T+2;d.push(b,E,E,M,M,b)}}else return;const g=new(Qd(d)?sf:nf)(d,1);g.version=y;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function my(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,y){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,p);let m=0;for(let S=0;S<p;S++)m+=f[S]*y[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gy(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vy(i,e,t){const n=new WeakMap,s=new mt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let _=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),y===!0&&(x=2),g===!0&&(x=3);let b=o.attributes.position.count*x,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*E*4*u),w=new ef(M,b,E,u);w.type=Rn,w.needsUpdate=!0;const v=x*4;for(let A=0;A<u;A++){const P=m[A],L=S[A],F=T[A],D=b*E*4*A;for(let O=0;O<P.count;O++){const B=O*v;p===!0&&(s.fromBufferAttribute(P,O),M[D+B+0]=s.x,M[D+B+1]=s.y,M[D+B+2]=s.z,M[D+B+3]=0),y===!0&&(s.fromBufferAttribute(L,O),M[D+B+4]=s.x,M[D+B+5]=s.y,M[D+B+6]=s.z,M[D+B+7]=0),g===!0&&(s.fromBufferAttribute(F,O),M[D+B+8]=s.x,M[D+B+9]=s.y,M[D+B+10]=s.z,M[D+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new _e(b,E)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _y(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const If=new Ot,Mh=new mf(1,1),Nf=new ef,Df=new Im,Uf=new of,Eh=[],wh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Ch=new Float32Array(4);function qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xo(i,e){let t=wh[e];t===void 0&&(t=new Int32Array(e),wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function by(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Sy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function My(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(kt(t,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Ft(t,n)}}function Ey(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(kt(t,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),Ft(t,n)}}function wy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(kt(t,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),Ft(t,n)}}function Ty(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ay(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Cy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Ry(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Py(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ly(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Iy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Ny(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Dy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=Jd,r=Mh):r=If,t.setTexture2D(e||r,s)}function Uy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Df,s)}function Oy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Uf,s)}function ky(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nf,s)}function Fy(i){switch(i){case 5126:return yy;case 35664:return xy;case 35665:return by;case 35666:return Sy;case 35674:return My;case 35675:return Ey;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Cy;case 35669:case 35673:return Ry;case 5125:return Py;case 36294:return Ly;case 36295:return Iy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return ky}}function By(i,e){i.uniform1fv(this.addr,e)}function zy(i,e){const t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Hy(i,e){const t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Gy(i,e){const t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){const t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wy(i,e){const t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $y(i,e){const t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xy(i,e){i.uniform1iv(this.addr,e)}function qy(i,e){i.uniform2iv(this.addr,e)}function jy(i,e){i.uniform3iv(this.addr,e)}function Yy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function Jy(i,e){i.uniform2uiv(this.addr,e)}function Zy(i,e){i.uniform3uiv(this.addr,e)}function Qy(i,e){i.uniform4uiv(this.addr,e)}function ex(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||If,r[a])}function tx(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Df,r[a])}function nx(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uf,r[a])}function ix(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nf,r[a])}function sx(i){switch(i){case 5126:return By;case 35664:return zy;case 35665:return Hy;case 35666:return Gy;case 35674:return Vy;case 35675:return Wy;case 35676:return $y;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return jy;case 35669:case 35673:return Yy;case 5125:return Ky;case 36294:return Jy;case 36295:return Zy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class rx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fy(t.type)}}class ax{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}}class ox{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function lx(i,e,t){const n=i.name,s=n.length;for(fl.lastIndex=0;;){const r=fl.exec(n),a=fl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rh(t,c===void 0?new rx(o,i,e):new ax(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ox(o),Rh(t,u)),t=u}}}class ja{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);lx(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Ph(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cx=37297;let ux=0;function hx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Lh=new ot;function dx(i){dt._getMatrix(Lh,dt.workingColorSpace,i);const e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case so:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ih(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(e),o)}else return r}function fx(i,e){const t=dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function px(i,e){let t;switch(e){case Hp:t="Linear";break;case Gp:t="Reinhard";break;case Vp:t="Cineon";break;case Wr:t="ACESFilmic";break;case $p:t="AgX";break;case Xp:t="Neutral";break;case Wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ia=new z;function mx(){dt.getLuminanceCoefficients(Ia);const i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function vx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _x(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fr(i){return i!==""}function Nh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(yx,bx)}const xx=new Map;function bx(i,e){let t=lt[e];if(t===void 0){const n=xx.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(Sx,Mx)}function Mx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function wx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Is:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(e="ENVMAP_MODE_REFRACTION"),e}function Ax(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bd:e="ENVMAP_BLENDING_MULTIPLY";break;case Bp:e="ENVMAP_BLENDING_MIX";break;case zp:e="ENVMAP_BLENDING_ADD";break}return e}function Cx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ex(t),c=wx(t),h=Tx(t),u=Ax(t),d=Cx(t),f=gx(t),p=vx(r),y=s.createProgram();let g,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(g=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?lt.tonemapping_pars_fragment:"",t.toneMapping!==bi?px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),a=Nc(a),a=Nh(a,t),a=Dh(a,t),o=Nc(o),o=Nh(o,t),o=Dh(o,t),a=Uh(a),o=Uh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=S+g+a,x=S+m+o,b=Ph(s,s.VERTEX_SHADER,T),E=Ph(s,s.FRAGMENT_SHADER,x);s.attachShader(y,b),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(A){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(y)||"",L=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(E)||"",D=P.trim(),O=L.trim(),B=F.trim();let R=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,E);else{const Q=Ih(s,b,"vertex"),N=Ih(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+Q+`
`+N)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||B==="")&&(G=!1);G&&(A.diagnostics={runnable:R,programLog:D,vertexShader:{log:O,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(E),w=new ja(s,y),v=_x(s,y)}let w;this.getUniforms=function(){return w===void 0&&M(this),w};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,cx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ux++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=E,this}let Px=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ix(e),t.set(e,n)),n}}class Ix{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}}function Nx(i,e,t,n,s,r,a){const o=new Qc,l=new Lx,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,_,A,P,L){const F=P.fog,D=L.geometry,O=v.isMeshStandardMaterial?P.environment:null,B=(v.isMeshStandardMaterial?t:e).get(v.envMap||O),R=B&&B.mapping===po?B.image.height:null,G=p[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,N=Q!==void 0?Q.length:0;let K=0;D.morphAttributes.position!==void 0&&(K=1),D.morphAttributes.normal!==void 0&&(K=2),D.morphAttributes.color!==void 0&&(K=3);let de,Le,Ne,ne;if(G){const ft=Un[G];de=ft.vertexShader,Le=ft.fragmentShader}else de=v.vertexShader,Le=v.fragmentShader,l.update(v),Ne=l.getVertexShaderID(v),ne=l.getFragmentShaderID(v);const he=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,xe=L.isBatchedMesh===!0,fe=!!v.map,ze=!!v.matcap,k=!!B,ie=!!v.aoMap,oe=!!v.lightMap,le=!!v.bumpMap,ce=!!v.normalMap,Se=!!v.displacementMap,ge=!!v.emissiveMap,we=!!v.metalnessMap,Ke=!!v.roughnessMap,Je=v.anisotropy>0,U=v.clearcoat>0,C=v.dispersion>0,$=v.iridescence>0,Z=v.sheen>0,pe=v.transmission>0,J=Je&&!!v.anisotropyMap,De=U&&!!v.clearcoatMap,Te=U&&!!v.clearcoatNormalMap,Ge=U&&!!v.clearcoatRoughnessMap,q=$&&!!v.iridescenceMap,V=$&&!!v.iridescenceThicknessMap,ue=Z&&!!v.sheenColorMap,Ce=Z&&!!v.sheenRoughnessMap,Fe=!!v.specularMap,X=!!v.specularColorMap,Me=!!v.specularIntensityMap,H=pe&&!!v.transmissionMap,ye=pe&&!!v.thicknessMap,Re=!!v.gradientMap,Ve=!!v.alphaMap,be=v.alphaTest>0,me=!!v.alphaHash,$e=!!v.extensions;let it=bi;v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(it=i.toneMapping);const xt={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:de,fragmentShader:Le,defines:v.defines,customVertexShaderID:Ne,customFragmentShaderID:ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:xe,batchingColor:xe&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:nn,alphaToCoverage:!!v.alphaToCoverage,map:fe,matcap:ze,envMap:k,envMapMode:k&&B.mapping,envMapCubeUVHeight:R,aoMap:ie,lightMap:oe,bumpMap:le,normalMap:ce,displacementMap:d&&Se,emissiveMap:ge,normalMapObjectSpace:ce&&v.normalMapType===tm,normalMapTangentSpace:ce&&v.normalMapType===Kd,metalnessMap:we,roughnessMap:Ke,anisotropy:Je,anisotropyMap:J,clearcoat:U,clearcoatMap:De,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ge,dispersion:C,iridescence:$,iridescenceMap:q,iridescenceThicknessMap:V,sheen:Z,sheenColorMap:ue,sheenRoughnessMap:Ce,specularMap:Fe,specularColorMap:X,specularIntensityMap:Me,transmission:pe,transmissionMap:H,thicknessMap:ye,gradientMap:Re,opaque:v.transparent===!1&&v.blending===Ms&&v.alphaToCoverage===!1,alphaMap:Ve,alphaTest:be,alphaHash:me,combine:v.combine,mapUv:fe&&y(v.map.channel),aoMapUv:ie&&y(v.aoMap.channel),lightMapUv:oe&&y(v.lightMap.channel),bumpMapUv:le&&y(v.bumpMap.channel),normalMapUv:ce&&y(v.normalMap.channel),displacementMapUv:Se&&y(v.displacementMap.channel),emissiveMapUv:ge&&y(v.emissiveMap.channel),metalnessMapUv:we&&y(v.metalnessMap.channel),roughnessMapUv:Ke&&y(v.roughnessMap.channel),anisotropyMapUv:J&&y(v.anisotropyMap.channel),clearcoatMapUv:De&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Te&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:V&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&y(v.sheenRoughnessMap.channel),specularMapUv:Fe&&y(v.specularMap.channel),specularColorMapUv:X&&y(v.specularColorMap.channel),specularIntensityMapUv:Me&&y(v.specularIntensityMap.channel),transmissionMapUv:H&&y(v.transmissionMap.channel),thicknessMapUv:ye&&y(v.thicknessMap.channel),alphaMapUv:Ve&&y(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ce||Je),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(fe||Ve),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pe,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:K,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:fe&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:ge&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===an,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$e&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&v.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function m(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const A in v.defines)_.push(A),_.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(S(_,v),T(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function S(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function T(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function x(v){const _=p[v.type];let A;if(_){const P=Un[_];A=$m.clone(P.uniforms)}else A=v.uniforms;return A}function b(v,_){let A;for(let P=0,L=h.length;P<L;P++){const F=h[P];if(F.cacheKey===_){A=F,++A.usedTimes;break}}return A===void 0&&(A=new Rx(i,_,v,r),h.push(A)),A}function E(v){if(--v.usedTimes===0){const _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function M(v){l.remove(v)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:E,releaseShaderCache:M,programs:h,dispose:w}}function Dx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,p,y,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),e++,m}function o(u,d,f,p,y,g){const m=a(u,d,f,p,y,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,p,y,g){const m=a(u,d,f,p,y,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Ux),n.length>1&&n.sort(d||kh),s.length>1&&s.sort(d||kh)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ox(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Fh,i.set(n,[a])):s>=r.length?(a=new Fh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new qe};break;case"SpotLight":t={position:new z,direction:new z,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Fx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Bx=0;function zx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hx(i){const e=new kx,t=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new at,a=new at;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,S=0,T=0,x=0,b=0,E=0,M=0;c.sort(zx);for(let v=0,_=c.length;v<_;v++){const A=c[v],P=A.color,L=A.intensity,F=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*L,u+=P.g*L,d+=P.b*L;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],L);M++}else if(A.isDirectionalLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const B=A.shadow,R=t.get(A);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,n.directionalShadow[f]=R,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=A.shadow.matrix,S++}n.directional[f]=O,f++}else if(A.isSpotLight){const O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(P).multiplyScalar(L),O.distance=F,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[y]=O;const B=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,B.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[y]=B.matrix,A.castShadow){const R=t.get(A);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,n.spotShadow[y]=R,n.spotShadowMap[y]=D,x++}y++}else if(A.isRectAreaLight){const O=e.get(A);O.color.copy(P).multiplyScalar(L),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=O,g++}else if(A.isPointLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const B=A.shadow,R=t.get(A);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,R.shadowCameraNear=B.camera.near,R.shadowCameraFar=B.camera.far,n.pointShadow[p]=R,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=A.shadow.matrix,T++}n.point[p]=O,p++}else if(A.isHemisphereLight){const O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(L),O.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==f||w.pointLength!==p||w.spotLength!==y||w.rectAreaLength!==g||w.hemiLength!==m||w.numDirectionalShadows!==S||w.numPointShadows!==T||w.numSpotShadows!==x||w.numSpotMaps!==b||w.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=M,w.directionalLength=f,w.pointLength=p,w.spotLength=y,w.rectAreaLength=g,w.hemiLength=m,w.numDirectionalShadows=S,w.numPointShadows=T,w.numSpotShadows=x,w.numSpotMaps=b,w.numLightProbes=M,n.version=Bx++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0;const g=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const T=c[m];if(T.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(T.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(T.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){const x=n.hemi[y];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function Bh(i){const e=new Hx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Bh(i),e.set(s,[o])):r>=a.length?(o=new Bh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function $x(i,e,t){let n=new iu;const s=new _e,r=new _e,a=new mt,o=new z0({depthPacking:em}),l=new H0,c={},h=t.maxTextureSize,u={[ii]:on,[on]:ii,[an]:an},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Dt;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new et(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kd;let m=this.type;this.render=function(E,M,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const v=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(xi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=m!==Zn&&this.type===Zn,F=m===Zn&&this.type!==Zn;for(let D=0,O=E.length;D<O;D++){const B=E[D],R=B.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);const G=R.getFrameExtents();if(s.multiply(G),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,R.mapSize.y=r.y)),R.map===null||L===!0||F===!0){const N=this.type!==Zn?{minFilter:Jt,magFilter:Jt}:{};R.map!==null&&R.map.dispose(),R.map=new qi(s.x,s.y,N),R.map.texture.name=B.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const Q=R.getViewportCount();for(let N=0;N<Q;N++){const K=R.getViewport(N);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(a),R.updateMatrices(B,N),n=R.getFrustum(),x(M,w,R.camera,B,this.type)}R.isPointLightShadow!==!0&&this.type===Zn&&S(R,w),R.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,_,A)};function S(E,M){const w=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,w,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,w,f,y,null)}function T(E,M,w,v){let _=null;const A=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)_=A;else if(_=w.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const P=_.uuid,L=M.uuid;let F=c[P];F===void 0&&(F={},c[P]=F);let D=F[L];D===void 0&&(D=_.clone(),F[L]=D,M.addEventListener("dispose",b)),_=D}if(_.visible=M.visible,_.wireframe=M.wireframe,v===Zn?_.side=M.shadowSide!==null?M.shadowSide:M.side:_.side=M.shadowSide!==null?M.shadowSide:u[M.side],_.alphaMap=M.alphaMap,_.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,_.map=M.map,_.clipShadows=M.clipShadows,_.clippingPlanes=M.clippingPlanes,_.clipIntersection=M.clipIntersection,_.displacementMap=M.displacementMap,_.displacementScale=M.displacementScale,_.displacementBias=M.displacementBias,_.wireframeLinewidth=M.wireframeLinewidth,_.linewidth=M.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const P=i.properties.get(_);P.light=w}return _}function x(E,M,w,v,_){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const L=e.update(E),F=E.material;if(Array.isArray(F)){const D=L.groups;for(let O=0,B=D.length;O<B;O++){const R=D[O],G=F[R.materialIndex];if(G&&G.visible){const Q=T(E,G,v,_);E.onBeforeShadow(i,E,M,w,L,Q,R),i.renderBufferDirect(w,null,L,Q,E,R),E.onAfterShadow(i,E,M,w,L,Q,R)}}}else if(F.visible){const D=T(E,F,v,_);E.onBeforeShadow(i,E,M,w,L,D,null),i.renderBufferDirect(w,null,L,D,E,null),E.onAfterShadow(i,E,M,w,L,D,null)}}const P=E.children;for(let L=0,F=P.length;L<F;L++)x(P[L],M,w,v,_)}function b(E){E.target.removeEventListener("dispose",b);for(const w in c){const v=c[w],_=E.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}const Xx={[Hl]:Gl,[Vl]:Xl,[Wl]:ql,[Ps]:$l,[Gl]:Hl,[Xl]:Vl,[ql]:Wl,[$l]:Ps};function qx(i,e){function t(){let H=!1;const ye=new mt;let Re=null;const Ve=new mt(0,0,0,0);return{setMask:function(be){Re!==be&&!H&&(i.colorMask(be,be,be,be),Re=be)},setLocked:function(be){H=be},setClear:function(be,me,$e,it,xt){xt===!0&&(be*=it,me*=it,$e*=it),ye.set(be,me,$e,it),Ve.equals(ye)===!1&&(i.clearColor(be,me,$e,it),Ve.copy(ye))},reset:function(){H=!1,Re=null,Ve.set(-1,0,0,0)}}}function n(){let H=!1,ye=!1,Re=null,Ve=null,be=null;return{setReversed:function(me){if(ye!==me){const $e=e.get("EXT_clip_control");me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ye=me;const it=be;be=null,this.setClear(it)}},getReversed:function(){return ye},setTest:function(me){me?he(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(me){Re!==me&&!H&&(i.depthMask(me),Re=me)},setFunc:function(me){if(ye&&(me=Xx[me]),Ve!==me){switch(me){case Hl:i.depthFunc(i.NEVER);break;case Gl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Wl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Xl:i.depthFunc(i.GREATER);break;case ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=me}},setLocked:function(me){H=me},setClear:function(me){be!==me&&(ye&&(me=1-me),i.clearDepth(me),be=me)},reset:function(){H=!1,Re=null,Ve=null,be=null,ye=!1}}}function s(){let H=!1,ye=null,Re=null,Ve=null,be=null,me=null,$e=null,it=null,xt=null;return{setTest:function(ft){H||(ft?he(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(ft){ye!==ft&&!H&&(i.stencilMask(ft),ye=ft)},setFunc:function(ft,se,Gt){(Re!==ft||Ve!==se||be!==Gt)&&(i.stencilFunc(ft,se,Gt),Re=ft,Ve=se,be=Gt)},setOp:function(ft,se,Gt){(me!==ft||$e!==se||it!==Gt)&&(i.stencilOp(ft,se,Gt),me=ft,$e=se,it=Gt)},setLocked:function(ft){H=ft},setClear:function(ft){xt!==ft&&(i.clearStencil(ft),xt=ft)},reset:function(){H=!1,ye=null,Re=null,Ve=null,be=null,me=null,$e=null,it=null,xt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,S=null,T=null,x=null,b=null,E=null,M=new qe(0,0,0),w=0,v=!1,_=null,A=null,P=null,L=null,F=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(R)[1]),O=B>=1):R.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),O=B>=2);let G=null,Q={};const N=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),de=new mt().fromArray(N),Le=new mt().fromArray(K);function Ne(H,ye,Re,Ve){const be=new Uint8Array(4),me=i.createTexture();i.bindTexture(H,me),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Re;$e++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ye+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return me}const ne={};ne[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Ps),le(!1),ce(vu),he(i.CULL_FACE),ie(xi);function he(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Pe(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Ae(H,ye){return u[H]!==ye?(i.bindFramebuffer(H,ye),u[H]=ye,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function xe(H,ye){let Re=f,Ve=!1;if(H){Re=d.get(ye),Re===void 0&&(Re=[],d.set(ye,Re));const be=H.textures;if(Re.length!==be.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let me=0,$e=be.length;me<$e;me++)Re[me]=i.COLOR_ATTACHMENT0+me;Re.length=be.length,Ve=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Re)}function fe(H){return p!==H?(i.useProgram(H),p=H,!0):!1}const ze={[ki]:i.FUNC_ADD,[Sp]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};ze[Ep]=i.MIN,ze[wp]=i.MAX;const k={[Tp]:i.ZERO,[Ap]:i.ONE,[Cp]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Pp]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Np]:i.ONE_MINUS_DST_COLOR,[Lp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Op]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(H,ye,Re,Ve,be,me,$e,it,xt,ft){if(H===xi){y===!0&&(Pe(i.BLEND),y=!1);return}if(y===!1&&(he(i.BLEND),y=!0),H!==bp){if(H!==g||ft!==v){if((m!==ki||x!==ki)&&(i.blendEquation(i.FUNC_ADD),m=ki,x=ki),ft)switch(H){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _u:i.blendFunc(i.ONE,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _u:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,T=null,b=null,E=null,M.set(0,0,0),w=0,g=H,v=ft}return}be=be||ye,me=me||Re,$e=$e||Ve,(ye!==m||be!==x)&&(i.blendEquationSeparate(ze[ye],ze[be]),m=ye,x=be),(Re!==S||Ve!==T||me!==b||$e!==E)&&(i.blendFuncSeparate(k[Re],k[Ve],k[me],k[$e]),S=Re,T=Ve,b=me,E=$e),(it.equals(M)===!1||xt!==w)&&(i.blendColor(it.r,it.g,it.b,xt),M.copy(it),w=xt),g=H,v=!1}function oe(H,ye){H.side===an?Pe(i.CULL_FACE):he(i.CULL_FACE);let Re=H.side===on;ye&&(Re=!Re),le(Re),H.blending===Ms&&H.transparent===!1?ie(xi):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ve=H.stencilWrite;o.setTest(Ve),Ve&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ge(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(H){_!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),_=H)}function ce(H){H!==yp?(he(i.CULL_FACE),H!==A&&(H===vu?i.cullFace(i.BACK):H===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),A=H}function Se(H){H!==P&&(O&&i.lineWidth(H),P=H)}function ge(H,ye,Re){H?(he(i.POLYGON_OFFSET_FILL),(L!==ye||F!==Re)&&(i.polygonOffset(ye,Re),L=ye,F=Re)):Pe(i.POLYGON_OFFSET_FILL)}function we(H){H?he(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Ke(H){H===void 0&&(H=i.TEXTURE0+D-1),G!==H&&(i.activeTexture(H),G=H)}function Je(H,ye,Re){Re===void 0&&(G===null?Re=i.TEXTURE0+D-1:Re=G);let Ve=Q[Re];Ve===void 0&&(Ve={type:void 0,texture:void 0},Q[Re]=Ve),(Ve.type!==H||Ve.texture!==ye)&&(G!==Re&&(i.activeTexture(Re),G=Re),i.bindTexture(H,ye||ne[H]),Ve.type=H,Ve.texture=ye)}function U(){const H=Q[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(H){de.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),de.copy(H))}function Ce(H){Le.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Le.copy(H))}function Fe(H,ye){let Re=c.get(ye);Re===void 0&&(Re=new WeakMap,c.set(ye,Re));let Ve=Re.get(H);Ve===void 0&&(Ve=i.getUniformBlockIndex(ye,H.name),Re.set(H,Ve))}function X(H,ye){const Ve=c.get(ye).get(H);l.get(ye)!==Ve&&(i.uniformBlockBinding(ye,Ve,H.__bindingPointIndex),l.set(ye,Ve))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,Q={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,S=null,T=null,x=null,b=null,E=null,M=new qe(0,0,0),w=0,v=!1,_=null,A=null,P=null,L=null,F=null,de.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Pe,bindFramebuffer:Ae,drawBuffers:xe,useProgram:fe,setBlending:ie,setMaterial:oe,setFlipSided:le,setCullFace:ce,setLineWidth:Se,setPolygonOffset:ge,setScissorTest:we,activeTexture:Ke,bindTexture:Je,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:$,texImage2D:q,texImage3D:V,updateUBOMapping:Fe,uniformBlockBinding:X,texStorage2D:Te,texStorage3D:Ge,texSubImage2D:Z,texSubImage3D:pe,compressedTexSubImage2D:J,compressedTexSubImage3D:De,scissor:ue,viewport:Ce,reset:Me}}function jx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,C){return f?new OffscreenCanvas(U,C):Or("canvas")}function y(U,C,$){let Z=1;const pe=Je(U);if((pe.width>$||pe.height>$)&&(Z=$/Math.max(pe.width,pe.height)),Z<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const J=Math.floor(Z*pe.width),De=Math.floor(Z*pe.height);u===void 0&&(u=p(J,De));const Te=C?p(J,De):u;return Te.width=J,Te.height=De,Te.getContext("2d").drawImage(U,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+J+"x"+De+")."),Te}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),U;return U}function g(U){return U.generateMipmaps}function m(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(U,C,$,Z,pe=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let J=C;if(C===i.RED&&($===i.FLOAT&&(J=i.R32F),$===i.HALF_FLOAT&&(J=i.R16F),$===i.UNSIGNED_BYTE&&(J=i.R8)),C===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.R8UI),$===i.UNSIGNED_SHORT&&(J=i.R16UI),$===i.UNSIGNED_INT&&(J=i.R32UI),$===i.BYTE&&(J=i.R8I),$===i.SHORT&&(J=i.R16I),$===i.INT&&(J=i.R32I)),C===i.RG&&($===i.FLOAT&&(J=i.RG32F),$===i.HALF_FLOAT&&(J=i.RG16F),$===i.UNSIGNED_BYTE&&(J=i.RG8)),C===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.RG8UI),$===i.UNSIGNED_SHORT&&(J=i.RG16UI),$===i.UNSIGNED_INT&&(J=i.RG32UI),$===i.BYTE&&(J=i.RG8I),$===i.SHORT&&(J=i.RG16I),$===i.INT&&(J=i.RG32I)),C===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.RGB8UI),$===i.UNSIGNED_SHORT&&(J=i.RGB16UI),$===i.UNSIGNED_INT&&(J=i.RGB32UI),$===i.BYTE&&(J=i.RGB8I),$===i.SHORT&&(J=i.RGB16I),$===i.INT&&(J=i.RGB32I)),C===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),$===i.UNSIGNED_INT&&(J=i.RGBA32UI),$===i.BYTE&&(J=i.RGBA8I),$===i.SHORT&&(J=i.RGBA16I),$===i.INT&&(J=i.RGBA32I)),C===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),C===i.RGBA){const De=pe?so:dt.getTransfer(Z);$===i.FLOAT&&(J=i.RGBA32F),$===i.HALF_FLOAT&&(J=i.RGBA16F),$===i.UNSIGNED_BYTE&&(J=De===bt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(U,C){let $;return U?C===null||C===Xi||C===Lr?$=i.DEPTH24_STENCIL8:C===Rn?$=i.DEPTH32F_STENCIL8:C===Pr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Xi||C===Lr?$=i.DEPTH_COMPONENT24:C===Rn?$=i.DEPTH_COMPONENT32F:C===Pr&&($=i.DEPTH_COMPONENT16),$}function b(U,C){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Jt&&U.minFilter!==fn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function E(U){const C=U.target;C.removeEventListener("dispose",E),w(C),C.isVideoTexture&&h.delete(C)}function M(U){const C=U.target;C.removeEventListener("dispose",M),_(C)}function w(U){const C=n.get(U);if(C.__webglInit===void 0)return;const $=U.source,Z=d.get($);if(Z){const pe=Z[C.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&v(U),Object.keys(Z).length===0&&d.delete($)}n.remove(U)}function v(U){const C=n.get(U);i.deleteTexture(C.__webglTexture);const $=U.source,Z=d.get($);delete Z[C.__cacheKey],a.memory.textures--}function _(U){const C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(C.__webglFramebuffer[Z]))for(let pe=0;pe<C.__webglFramebuffer[Z].length;pe++)i.deleteFramebuffer(C.__webglFramebuffer[Z][pe]);else i.deleteFramebuffer(C.__webglFramebuffer[Z]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Z])}else{if(Array.isArray(C.__webglFramebuffer))for(let Z=0;Z<C.__webglFramebuffer.length;Z++)i.deleteFramebuffer(C.__webglFramebuffer[Z]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Z=0;Z<C.__webglColorRenderbuffer.length;Z++)C.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Z]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const $=U.textures;for(let Z=0,pe=$.length;Z<pe;Z++){const J=n.get($[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove($[Z])}n.remove(U)}let A=0;function P(){A=0}function L(){const U=A;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),A+=1,U}function F(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function D(U,C){const $=n.get(U);if(U.isVideoTexture&&we(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){const Z=U.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne($,U,C);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+C)}function O(U,C){const $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){ne($,U,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+C)}function B(U,C){const $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){ne($,U,C);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+C)}function R(U,C){const $=n.get(U);if(U.version>0&&$.__version!==U.version){he($,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+C)}const G={[$i]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},Q={[Jt]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},N={[nm]:i.NEVER,[lm]:i.ALWAYS,[im]:i.LESS,[Jd]:i.LEQUAL,[sm]:i.EQUAL,[om]:i.GEQUAL,[rm]:i.GREATER,[am]:i.NOTEQUAL};function K(U,C){if(C.type===Rn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===fn||C.magFilter===Va||C.magFilter===hr||C.magFilter===ei||C.minFilter===fn||C.minFilter===Va||C.minFilter===hr||C.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Q[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Q[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,N[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Jt||C.minFilter!==hr&&C.minFilter!==ei||C.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function de(U,C){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",E));const Z=C.source;let pe=d.get(Z);pe===void 0&&(pe={},d.set(Z,pe));const J=F(C);if(J!==U.__cacheKey){pe[J]===void 0&&(pe[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),pe[J].usedTimes++;const De=pe[U.__cacheKey];De!==void 0&&(pe[U.__cacheKey].usedTimes--,De.usedTimes===0&&v(C)),U.__cacheKey=J,U.__webglTexture=pe[J].texture}return $}function Le(U,C,$){return Math.floor(Math.floor(U/$)/C)}function Ne(U,C,$,Z){const J=U.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,$,Z,C.data);else{J.sort((V,ue)=>V.start-ue.start);let De=0;for(let V=1;V<J.length;V++){const ue=J[De],Ce=J[V],Fe=ue.start+ue.count,X=Le(Ce.start,C.width,4),Me=Le(ue.start,C.width,4);Ce.start<=Fe+1&&X===Me&&Le(Ce.start+Ce.count-1,C.width,4)===X?ue.count=Math.max(ue.count,Ce.start+Ce.count-ue.start):(++De,J[De]=Ce)}J.length=De+1;const Te=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let V=0,ue=J.length;V<ue;V++){const Ce=J[V],Fe=Math.floor(Ce.start/4),X=Math.ceil(Ce.count/4),Me=Fe%C.width,H=Math.floor(Fe/C.width),ye=X,Re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Me,H,ye,Re,$,Z,C.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,q)}}function ne(U,C,$){let Z=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Z=i.TEXTURE_3D);const pe=de(U,C),J=C.source;t.bindTexture(Z,U.__webglTexture,i.TEXTURE0+$);const De=n.get(J);if(J.version!==De.__version||pe===!0){t.activeTexture(i.TEXTURE0+$);const Te=dt.getPrimaries(dt.workingColorSpace),Ge=C.colorSpace===gi?null:dt.getPrimaries(C.colorSpace),q=C.colorSpace===gi||Te===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let V=y(C.image,!1,s.maxTextureSize);V=Ke(C,V);const ue=r.convert(C.format,C.colorSpace),Ce=r.convert(C.type);let Fe=T(C.internalFormat,ue,Ce,C.colorSpace,C.isVideoTexture);K(Z,C);let X;const Me=C.mipmaps,H=C.isVideoTexture!==!0,ye=De.__version===void 0||pe===!0,Re=J.dataReady,Ve=b(C,V);if(C.isDepthTexture)Fe=x(C.format===Nr,C.type),ye&&(H?t.texStorage2D(i.TEXTURE_2D,1,Fe,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,Fe,V.width,V.height,0,ue,Ce,null));else if(C.isDataTexture)if(Me.length>0){H&&ye&&t.texStorage2D(i.TEXTURE_2D,Ve,Fe,Me[0].width,Me[0].height);for(let be=0,me=Me.length;be<me;be++)X=Me[be],H?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,X.width,X.height,ue,Ce,X.data):t.texImage2D(i.TEXTURE_2D,be,Fe,X.width,X.height,0,ue,Ce,X.data);C.generateMipmaps=!1}else H?(ye&&t.texStorage2D(i.TEXTURE_2D,Ve,Fe,V.width,V.height),Re&&Ne(C,V,ue,Ce)):t.texImage2D(i.TEXTURE_2D,0,Fe,V.width,V.height,0,ue,Ce,V.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Fe,Me[0].width,Me[0].height,V.depth);for(let be=0,me=Me.length;be<me;be++)if(X=Me[be],C.format!==xn)if(ue!==null)if(H){if(Re)if(C.layerUpdates.size>0){const $e=mh(X.width,X.height,C.format,C.type);for(const it of C.layerUpdates){const xt=X.data.subarray(it*$e/X.data.BYTES_PER_ELEMENT,(it+1)*$e/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,it,X.width,X.height,1,ue,xt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,X.width,X.height,V.depth,ue,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,Fe,X.width,X.height,V.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,X.width,X.height,V.depth,ue,Ce,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,Fe,X.width,X.height,V.depth,0,ue,Ce,X.data)}else{H&&ye&&t.texStorage2D(i.TEXTURE_2D,Ve,Fe,Me[0].width,Me[0].height);for(let be=0,me=Me.length;be<me;be++)X=Me[be],C.format!==xn?ue!==null?H?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,X.width,X.height,ue,X.data):t.compressedTexImage2D(i.TEXTURE_2D,be,Fe,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,X.width,X.height,ue,Ce,X.data):t.texImage2D(i.TEXTURE_2D,be,Fe,X.width,X.height,0,ue,Ce,X.data)}else if(C.isDataArrayTexture)if(H){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Fe,V.width,V.height,V.depth),Re)if(C.layerUpdates.size>0){const be=mh(V.width,V.height,C.format,C.type);for(const me of C.layerUpdates){const $e=V.data.subarray(me*be/V.data.BYTES_PER_ELEMENT,(me+1)*be/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,V.width,V.height,1,ue,Ce,$e)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ue,Ce,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,V.width,V.height,V.depth,0,ue,Ce,V.data);else if(C.isData3DTexture)H?(ye&&t.texStorage3D(i.TEXTURE_3D,Ve,Fe,V.width,V.height,V.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ue,Ce,V.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,V.width,V.height,V.depth,0,ue,Ce,V.data);else if(C.isFramebufferTexture){if(ye)if(H)t.texStorage2D(i.TEXTURE_2D,Ve,Fe,V.width,V.height);else{let be=V.width,me=V.height;for(let $e=0;$e<Ve;$e++)t.texImage2D(i.TEXTURE_2D,$e,Fe,be,me,0,ue,Ce,null),be>>=1,me>>=1}}else if(Me.length>0){if(H&&ye){const be=Je(Me[0]);t.texStorage2D(i.TEXTURE_2D,Ve,Fe,be.width,be.height)}for(let be=0,me=Me.length;be<me;be++)X=Me[be],H?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ue,Ce,X):t.texImage2D(i.TEXTURE_2D,be,Fe,ue,Ce,X);C.generateMipmaps=!1}else if(H){if(ye){const be=Je(V);t.texStorage2D(i.TEXTURE_2D,Ve,Fe,be.width,be.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ce,V)}else t.texImage2D(i.TEXTURE_2D,0,Fe,ue,Ce,V);g(C)&&m(Z),De.__version=J.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function he(U,C,$){if(C.image.length!==6)return;const Z=de(U,C),pe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+$);const J=n.get(pe);if(pe.version!==J.__version||Z===!0){t.activeTexture(i.TEXTURE0+$);const De=dt.getPrimaries(dt.workingColorSpace),Te=C.colorSpace===gi?null:dt.getPrimaries(C.colorSpace),Ge=C.colorSpace===gi||De===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);const q=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,ue=[];for(let me=0;me<6;me++)!q&&!V?ue[me]=y(C.image[me],!0,s.maxCubemapSize):ue[me]=V?C.image[me].image:C.image[me],ue[me]=Ke(C,ue[me]);const Ce=ue[0],Fe=r.convert(C.format,C.colorSpace),X=r.convert(C.type),Me=T(C.internalFormat,Fe,X,C.colorSpace),H=C.isVideoTexture!==!0,ye=J.__version===void 0||Z===!0,Re=pe.dataReady;let Ve=b(C,Ce);K(i.TEXTURE_CUBE_MAP,C);let be;if(q){H&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Me,Ce.width,Ce.height);for(let me=0;me<6;me++){be=ue[me].mipmaps;for(let $e=0;$e<be.length;$e++){const it=be[$e];C.format!==xn?Fe!==null?H?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,0,0,it.width,it.height,Fe,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,Me,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,0,0,it.width,it.height,Fe,X,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,Me,it.width,it.height,0,Fe,X,it.data)}}}else{if(be=C.mipmaps,H&&ye){be.length>0&&Ve++;const me=Je(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Me,me.width,me.height)}for(let me=0;me<6;me++)if(V){H?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ue[me].width,ue[me].height,Fe,X,ue[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Me,ue[me].width,ue[me].height,0,Fe,X,ue[me].data);for(let $e=0;$e<be.length;$e++){const xt=be[$e].image[me].image;H?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,0,0,xt.width,xt.height,Fe,X,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,Me,xt.width,xt.height,0,Fe,X,xt.data)}}else{H?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Fe,X,ue[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Me,Fe,X,ue[me]);for(let $e=0;$e<be.length;$e++){const it=be[$e];H?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,0,0,Fe,X,it.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,Me,Fe,X,it.image[me])}}}g(C)&&m(i.TEXTURE_CUBE_MAP),J.__version=pe.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Pe(U,C,$,Z,pe,J){const De=r.convert($.format,$.colorSpace),Te=r.convert($.type),Ge=T($.internalFormat,De,Te,$.colorSpace),q=n.get(C),V=n.get($);if(V.__renderTarget=C,!q.__hasExternalTextures){const ue=Math.max(1,C.width>>J),Ce=Math.max(1,C.height>>J);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,J,Ge,ue,Ce,C.depth,0,De,Te,null):t.texImage2D(pe,J,Ge,ue,Ce,0,De,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ge(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,pe,V.__webglTexture,0,Se(C)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,pe,V.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(U,C,$){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){const Z=C.depthTexture,pe=Z&&Z.isDepthTexture?Z.type:null,J=x(C.stencilBuffer,pe),De=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=Se(C);ge(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,J,C.width,C.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,J,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,J,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,U)}else{const Z=C.textures;for(let pe=0;pe<Z.length;pe++){const J=Z[pe],De=r.convert(J.format,J.colorSpace),Te=r.convert(J.type),Ge=T(J.internalFormat,De,Te,J.colorSpace),q=Se(C);$&&ge(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Ge,C.width,C.height):ge(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,Ge,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(C.depthTexture);Z.__renderTarget=C,(!Z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);const pe=Z.__webglTexture,J=Se(C);if(C.depthTexture.format===Ir)ge(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(C.depthTexture.format===Nr)ge(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function fe(U){const C=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const Z=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Z){const pe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Z.removeEventListener("dispose",pe)};Z.addEventListener("dispose",pe),C.__depthDisposeCallback=pe}C.__boundDepthTexture=Z}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const Z=U.texture.mipmaps;Z&&Z.length>0?xe(C.__webglFramebuffer[0],U):xe(C.__webglFramebuffer,U)}else if($){C.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Z]),C.__webglDepthbuffer[Z]===void 0)C.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ae(C.__webglDepthbuffer[Z],U,!1);else{const pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,J)}}else{const Z=U.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ae(C.__webglDepthbuffer,U,!1);else{const pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(U,C,$){const Z=n.get(U);C!==void 0&&Pe(Z.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&fe(U)}function k(U){const C=U.texture,$=n.get(U),Z=n.get(C);U.addEventListener("dispose",M);const pe=U.textures,J=U.isWebGLCubeRenderTarget===!0,De=pe.length>1;if(De||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=C.version,a.memory.textures++),J){$.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[Te]=[];for(let Ge=0;Ge<C.mipmaps.length;Ge++)$.__webglFramebuffer[Te][Ge]=i.createFramebuffer()}else $.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let Te=0;Te<C.mipmaps.length;Te++)$.__webglFramebuffer[Te]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(De)for(let Te=0,Ge=pe.length;Te<Ge;Te++){const q=n.get(pe[Te]);q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&ge(U)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Te=0;Te<pe.length;Te++){const Ge=pe[Te];$.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Te]);const q=r.convert(Ge.format,Ge.colorSpace),V=r.convert(Ge.type),ue=T(Ge.internalFormat,q,V,Ge.colorSpace,U.isXRRenderTarget===!0),Ce=Se(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ue,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,$.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae($.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),K(i.TEXTURE_CUBE_MAP,C);for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ge=0;Ge<C.mipmaps.length;Ge++)Pe($.__webglFramebuffer[Te][Ge],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge);else Pe($.__webglFramebuffer[Te],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(C)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Te=0,Ge=pe.length;Te<Ge;Te++){const q=pe[Te],V=n.get(q);let ue=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,V.__webglTexture),K(ue,q),Pe($.__webglFramebuffer,U,q,i.COLOR_ATTACHMENT0+Te,ue,0),g(q)&&m(ue)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Te=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,Z.__webglTexture),K(Te,C),C.mipmaps&&C.mipmaps.length>0)for(let Ge=0;Ge<C.mipmaps.length;Ge++)Pe($.__webglFramebuffer[Ge],U,C,i.COLOR_ATTACHMENT0,Te,Ge);else Pe($.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,Te,0);g(C)&&m(Te),t.unbindTexture()}U.depthBuffer&&fe(U)}function ie(U){const C=U.textures;for(let $=0,Z=C.length;$<Z;$++){const pe=C[$];if(g(pe)){const J=S(U),De=n.get(pe).__webglTexture;t.bindTexture(J,De),m(J),t.unbindTexture()}}}const oe=[],le=[];function ce(U){if(U.samples>0){if(ge(U)===!1){const C=U.textures,$=U.width,Z=U.height;let pe=i.COLOR_BUFFER_BIT;const J=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(U),Te=C.length>1;if(Te)for(let q=0;q<C.length;q++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Ge=U.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let q=0;q<C.length;q++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[q]);const V=n.get(C[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,$,Z,0,0,$,Z,pe,i.NEAREST),l===!0&&(oe.length=0,le.length=0,oe.push(i.COLOR_ATTACHMENT0+q),U.depthBuffer&&U.resolveDepthBuffer===!1&&(oe.push(J),le.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let q=0;q<C.length;q++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,De.__webglColorRenderbuffer[q]);const V=n.get(C[q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Se(U){return Math.min(s.maxSamples,U.samples)}function ge(U){const C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function we(U){const C=a.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Ke(U,C){const $=U.colorSpace,Z=U.format,pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==nn&&$!==gi&&(dt.getTransfer($)===bt?(Z!==xn||pe!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function Je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=R,this.rebindTextures=ze,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ge}function Yx(i,e){function t(n,s=gi){let r;const a=dt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$d)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gd)return i.BYTE;if(n===Vd)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Xd)return i.ALPHA;if(n===qd)return i.RGB;if(n===xn)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===jd)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===Wa||n===$a||n===Xa||n===qa)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Jl||n===Zl||n===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===_c||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===bc||n===Sc||n===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mi({vertexShader:Kx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qx extends Yi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const y=typeof XRWebGLBinding<"u",g=new Zx,m={},S=t.getContextAttributes();let T=null,x=null;const b=[],E=[],M=new _e;let w=null;const v=new Ht;v.viewport=new mt;const _=new Ht;_.viewport=new mt;const A=[v,_],P=new rg;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let he=b[ne];return he===void 0&&(he=new Ko,b[ne]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ne){let he=b[ne];return he===void 0&&(he=new Ko,b[ne]=he),he.getGripSpace()},this.getHand=function(ne){let he=b[ne];return he===void 0&&(he=new Ko,b[ne]=he),he.getHandSpace()};function D(ne){const he=E.indexOf(ne.inputSource);if(he===-1)return;const Pe=b[he];Pe!==void 0&&(Pe.update(ne.inputSource,ne.frame,c||a),Pe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",B);for(let ne=0;ne<b.length;ne++){const he=E[ne];he!==null&&(E[ne]=null,b[ne].disconnect(he))}L=null,F=null,g.reset();for(const ne in m)delete m[ne];e.setRenderTarget(T),f=null,d=null,u=null,s=null,x=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",B),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ae=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=S.stencil?Nr:Ir,Ae=S.stencil?Lr:Xi);const fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new qi(d.textureWidth,d.textureHeight,{format:xn,type:zn,depthTexture:new mf(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new qi(f.framebufferWidth,f.framebufferHeight,{format:xn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(ne){for(let he=0;he<ne.removed.length;he++){const Pe=ne.removed[he],Ae=E.indexOf(Pe);Ae>=0&&(E[Ae]=null,b[Ae].disconnect(Pe))}for(let he=0;he<ne.added.length;he++){const Pe=ne.added[he];let Ae=E.indexOf(Pe);if(Ae===-1){for(let fe=0;fe<b.length;fe++)if(fe>=E.length){E.push(Pe),Ae=fe;break}else if(E[fe]===null){E[fe]=Pe,Ae=fe;break}if(Ae===-1)break}const xe=b[Ae];xe&&xe.connect(Pe)}}const R=new z,G=new z;function Q(ne,he,Pe){R.setFromMatrixPosition(he.matrixWorld),G.setFromMatrixPosition(Pe.matrixWorld);const Ae=R.distanceTo(G),xe=he.projectionMatrix.elements,fe=Pe.projectionMatrix.elements,ze=xe[14]/(xe[10]-1),k=xe[14]/(xe[10]+1),ie=(xe[9]+1)/xe[5],oe=(xe[9]-1)/xe[5],le=(xe[8]-1)/xe[0],ce=(fe[8]+1)/fe[0],Se=ze*le,ge=ze*ce,we=Ae/(-le+ce),Ke=we*-le;if(he.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Ke),ne.translateZ(we),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),xe[10]===-1)ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Je=ze+we,U=k+we,C=Se-Ke,$=ge+(Ae-Ke),Z=ie*k/U*Je,pe=oe*k/U*Je;ne.projectionMatrix.makePerspective(C,$,Z,pe,Je,U),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function N(ne,he){he===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(he.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let he=ne.near,Pe=ne.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(Pe=g.depthFar)),P.near=_.near=v.near=he,P.far=_.far=v.far=Pe,(L!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,F=P.far),P.layers.mask=ne.layers.mask|6,v.layers.mask=P.layers.mask&3,_.layers.mask=P.layers.mask&5;const Ae=ne.parent,xe=P.cameras;N(P,Ae);for(let fe=0;fe<xe.length;fe++)N(xe[fe],Ae);xe.length===2?Q(P,v,_):P.projectionMatrix.copy(v.projectionMatrix),K(ne,P,Ae)};function K(ne,he,Pe){Pe===null?ne.matrix.copy(he.matrixWorld):(ne.matrix.copy(Pe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(he.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ns*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(ne){return m[ne]};let de=null;function Le(ne,he){if(h=he.getViewerPose(c||a),p=he,h!==null){const Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ae=!1;Pe.length!==P.cameras.length&&(P.cameras.length=0,Ae=!0);for(let k=0;k<Pe.length;k++){const ie=Pe[k];let oe=null;if(f!==null)oe=f.getViewport(ie);else{const ce=u.getViewSubImage(d,ie);oe=ce.viewport,k===0&&(e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x))}let le=A[k];le===void 0&&(le=new Ht,le.layers.enable(k),le.viewport=new mt,A[k]=le),le.matrix.fromArray(ie.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ie.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(oe.x,oe.y,oe.width,oe.height),k===0&&(P.matrix.copy(le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ae===!0&&P.cameras.push(le)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();const k=u.getDepthInformation(Pe[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<Pe.length;k++){const ie=Pe[k].camera;if(ie){let oe=m[ie];oe||(oe=new gf,m[ie]=oe);const le=u.getCameraImage(ie);oe.sourceTexture=le}}}}for(let Pe=0;Pe<b.length;Pe++){const Ae=E[Pe],xe=b[Pe];Ae!==null&&xe!==void 0&&xe.update(Ae,he,c||a)}de&&de(ne,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}const Ne=new Lf;Ne.setAnimationLoop(Le),this.setAnimationLoop=function(ne){de=ne},this.dispose=function(){}}}const Li=new Hn,eb=new at;function tb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,rf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,T,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),T=S.envMap,x=S.envMapRotation;T&&(g.envMap.value=T,Li.copy(x),Li.x*=-1,Li.y*=-1,Li.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),g.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(Li)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nb(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){const x=T.program;n.uniformBlockBinding(S,x)}function c(S,T){let x=s[S.id];x===void 0&&(p(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",g));const b=T.program;n.updateUBOMapping(S,b);const E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){const T=u();S.__bindingPointIndex=T;const x=i.createBuffer(),b=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const T=s[S.id],x=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,M=x.length;E<M;E++){const w=Array.isArray(x[E])?x[E]:[x[E]];for(let v=0,_=w.length;v<_;v++){const A=w[v];if(f(A,E,v,b)===!0){const P=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let F=0;for(let D=0;D<L.length;D++){const O=L[D],B=y(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,P+F,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,F),F+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,T,x,b){const E=S.value,M=T+"_"+x;if(b[M]===void 0)return typeof E=="number"||typeof E=="boolean"?b[M]=E:b[M]=E.clone(),!0;{const w=b[M];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return b[M]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function p(S){const T=S.uniforms;let x=0;const b=16;for(let M=0,w=T.length;M<w;M++){const v=Array.isArray(T[M])?T[M]:[T[M]];for(let _=0,A=v.length;_<A;_++){const P=v[_],L=Array.isArray(P.value)?P.value:[P.value];for(let F=0,D=L.length;F<D;F++){const O=L[F],B=y(O),R=x%b,G=R%B.boundary,Q=R+G;x+=G,Q!==0&&b-Q<B.storage&&(x+=b-Q),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=B.storage}}}const E=x%b;return E>0&&(x+=b-E),S.__size=x,S.__cache={},this}function y(S){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function g(S){const T=S.target;T.removeEventListener("dispose",g);const x=a.indexOf(T.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Kr{constructor(e={}){const{canvas:t=wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),y=new Int32Array(4);let g=null,m=null;const S=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=Tt;let E=0,M=0,w=null,v=-1,_=null;const A=new mt,P=new mt;let L=null;const F=new qe(0);let D=0,O=t.width,B=t.height,R=1,G=null,Q=null;const N=new mt(0,0,O,B),K=new mt(0,0,O,B);let de=!1;const Le=new iu;let Ne=!1,ne=!1;const he=new at,Pe=new z,Ae=new mt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function ze(){return w===null?R:1}let k=n;function ie(I,j){return t.getContext(I,j)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gc}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){const j="webgl2";if(k=ie(j,I),k===null)throw ie(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let oe,le,ce,Se,ge,we,Ke,Je,U,C,$,Z,pe,J,De,Te,Ge,q,V,ue,Ce,Fe,X,Me;function H(){oe=new fy(k),oe.init(),Fe=new Yx(k,oe),le=new ay(k,oe,e,Fe),ce=new qx(k,oe),le.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Se=new gy(k),ge=new Dx,we=new jx(k,oe,ce,ge,le,Fe,Se),Ke=new ly(x),Je=new dy(x),U=new Sg(k),X=new sy(k,U),C=new py(k,U,Se,X),$=new _y(k,C,U,Se),V=new vy(k,le,we),Te=new oy(ge),Z=new Nx(x,Ke,Je,oe,le,X,Te),pe=new tb(x,ge),J=new Ox,De=new Gx(oe),q=new iy(x,Ke,Je,ce,$,f,l),Ge=new $x(x,$,le),Me=new nb(k,Se,le,ce),ue=new ry(k,oe,Se),Ce=new my(k,oe,Se),Se.programs=Z.programs,x.capabilities=le,x.extensions=oe,x.properties=ge,x.renderLists=J,x.shadowMap=Ge,x.state=ce,x.info=Se}H();const ye=new Qx(x,k);this.xr=ye,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const I=oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(I){I!==void 0&&(R=I,this.setSize(O,B,!1))},this.getSize=function(I){return I.set(O,B)},this.setSize=function(I,j,re=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,B=j,t.width=Math.floor(I*R),t.height=Math.floor(j*R),re===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(O*R,B*R).floor()},this.setDrawingBufferSize=function(I,j,re){O=I,B=j,R=re,t.width=Math.floor(I*re),t.height=Math.floor(j*re),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(N)},this.setViewport=function(I,j,re,ae){I.isVector4?N.set(I.x,I.y,I.z,I.w):N.set(I,j,re,ae),ce.viewport(A.copy(N).multiplyScalar(R).round())},this.getScissor=function(I){return I.copy(K)},this.setScissor=function(I,j,re,ae){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,j,re,ae),ce.scissor(P.copy(K).multiplyScalar(R).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(I){ce.setScissorTest(de=I)},this.setOpaqueSort=function(I){G=I},this.setTransparentSort=function(I){Q=I},this.getClearColor=function(I){return I.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,re=!0){let ae=0;if(I){let Y=!1;if(w!==null){const Ee=w.texture.format;Y=Ee===Yc||Ee===jc||Ee===qc}if(Y){const Ee=w.texture.type,ke=Ee===zn||Ee===Xi||Ee===Pr||Ee===Lr||Ee===Wc||Ee===$c,We=q.getClearColor(),He=q.getClearAlpha(),Ze=We.r,Qe=We.g,Ye=We.b;ke?(p[0]=Ze,p[1]=Qe,p[2]=Ye,p[3]=He,k.clearBufferuiv(k.COLOR,0,p)):(y[0]=Ze,y[1]=Qe,y[2]=Ye,y[3]=He,k.clearBufferiv(k.COLOR,0,y))}else ae|=k.COLOR_BUFFER_BIT}j&&(ae|=k.DEPTH_BUFFER_BIT),re&&(ae|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",be,!1),q.dispose(),J.dispose(),De.dispose(),ge.dispose(),Ke.dispose(),Je.dispose(),$.dispose(),X.dispose(),Me.dispose(),Z.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Gt),ye.removeEventListener("sessionend",sn),pn.stop()};function Re(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const I=Se.autoReset,j=Ge.enabled,re=Ge.autoUpdate,ae=Ge.needsUpdate,Y=Ge.type;H(),Se.autoReset=I,Ge.enabled=j,Ge.autoUpdate=re,Ge.needsUpdate=ae,Ge.type=Y}function be(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function me(I){const j=I.target;j.removeEventListener("dispose",me),$e(j)}function $e(I){it(I),ge.remove(I)}function it(I){const j=ge.get(I).programs;j!==void 0&&(j.forEach(function(re){Z.releaseProgram(re)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,re,ae,Y,Ee){j===null&&(j=xe);const ke=Y.isMesh&&Y.matrixWorld.determinant()<0,We=je(I,j,re,ae,Y);ce.setMaterial(ae,ke);let He=re.index,Ze=1;if(ae.wireframe===!0){if(He=C.getWireframeAttribute(re),He===void 0)return;Ze=2}const Qe=re.drawRange,Ye=re.attributes.position;let ut=Qe.start*Ze,rt=(Qe.start+Qe.count)*Ze;Ee!==null&&(ut=Math.max(ut,Ee.start*Ze),rt=Math.min(rt,(Ee.start+Ee.count)*Ze)),He!==null?(ut=Math.max(ut,0),rt=Math.min(rt,He.count)):Ye!=null&&(ut=Math.max(ut,0),rt=Math.min(rt,Ye.count));const W=rt-ut;if(W<0||W===1/0)return;X.setup(Y,ae,We,re,He);let te,ee=ue;if(He!==null&&(te=U.get(He),ee=Ce,ee.setIndex(te)),Y.isMesh)ae.wireframe===!0?(ce.setLineWidth(ae.wireframeLinewidth*ze()),ee.setMode(k.LINES)):ee.setMode(k.TRIANGLES);else if(Y.isLine){let ve=ae.linewidth;ve===void 0&&(ve=1),ce.setLineWidth(ve*ze()),Y.isLineSegments?ee.setMode(k.LINES):Y.isLineLoop?ee.setMode(k.LINE_LOOP):ee.setMode(k.LINE_STRIP)}else Y.isPoints?ee.setMode(k.POINTS):Y.isSprite&&ee.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ve=Y._multiDrawStarts,Ue=Y._multiDrawCounts,Xe=Y._multiDrawCount,Rt=He?U.get(He).bytesPerElement:1,Mn=ge.get(ae).currentProgram.getUniforms();for(let cn=0;cn<Xe;cn++)Mn.setValue(k,"_gl_DrawID",cn),ee.render(ve[cn]/Rt,Ue[cn])}else if(Y.isInstancedMesh)ee.renderInstances(ut,W,Y.count);else if(re.isInstancedBufferGeometry){const ve=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ue=Math.min(re.instanceCount,ve);ee.renderInstances(ut,W,Ue)}else ee.render(ut,W)};function xt(I,j,re){I.transparent===!0&&I.side===an&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,Vt(I,j,re),I.side=ii,I.needsUpdate=!0,Vt(I,j,re),I.side=an):Vt(I,j,re)}this.compile=function(I,j,re=null){re===null&&(re=I),m=De.get(re),m.init(j),T.push(m),re.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),I!==re&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const ae=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let ke=0;ke<Ee.length;ke++){const We=Ee[ke];xt(We,re,Y),ae.add(We)}else xt(Ee,re,Y),ae.add(Ee)}),m=T.pop(),ae},this.compileAsync=function(I,j,re=null){const ae=this.compile(I,j,re);return new Promise(Y=>{function Ee(){if(ae.forEach(function(ke){ge.get(ke).currentProgram.isReady()&&ae.delete(ke)}),ae.size===0){Y(I);return}setTimeout(Ee,10)}oe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ft=null;function se(I){ft&&ft(I)}function Gt(){pn.stop()}function sn(){pn.start()}const pn=new Lf;pn.setAnimationLoop(se),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(I){ft=I,ye.setAnimationLoop(I),I===null?pn.stop():pn.start()},ye.addEventListener("sessionstart",Gt),ye.addEventListener("sessionend",sn),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(j),j=ye.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,j,w),m=De.get(I,T.length),m.init(j),T.push(m),he.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Le.setFromProjectionMatrix(he,kn,j.reversedDepth),ne=this.localClippingEnabled,Ne=Te.init(this.clippingPlanes,ne),g=J.get(I,S.length),g.init(),S.push(g),ye.enabled===!0&&ye.isPresenting===!0){const Ee=x.xr.getDepthSensingMesh();Ee!==null&&Ie(Ee,j,-1/0,x.sortObjects)}Ie(I,j,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(G,Q),fe=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,fe&&q.addToRenderList(g,I),this.info.render.frame++,Ne===!0&&Te.beginShadows();const re=m.state.shadowsArray;Ge.render(re,I,j),Ne===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=g.opaque,Y=g.transmissive;if(m.setupLights(),j.isArrayCamera){const Ee=j.cameras;if(Y.length>0)for(let ke=0,We=Ee.length;ke<We;ke++){const He=Ee[ke];Ct(ae,Y,I,He)}fe&&q.render(I);for(let ke=0,We=Ee.length;ke<We;ke++){const He=Ee[ke];ri(g,I,He,He.viewport)}}else Y.length>0&&Ct(ae,Y,I,j),fe&&q.render(I),ri(g,I,j);w!==null&&M===0&&(we.updateMultisampleRenderTarget(w),we.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(x,I,j),X.resetDefaultState(),v=-1,_=null,T.pop(),T.length>0?(m=T[T.length-1],Ne===!0&&Te.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Ie(I,j,re,ae){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Le.intersectsSprite(I)){ae&&Ae.setFromMatrixPosition(I.matrixWorld).applyMatrix4(he);const ke=$.update(I),We=I.material;We.visible&&g.push(I,ke,We,re,Ae.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Le.intersectsObject(I))){const ke=$.update(I),We=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ae.copy(I.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Ae.copy(ke.boundingSphere.center)),Ae.applyMatrix4(I.matrixWorld).applyMatrix4(he)),Array.isArray(We)){const He=ke.groups;for(let Ze=0,Qe=He.length;Ze<Qe;Ze++){const Ye=He[Ze],ut=We[Ye.materialIndex];ut&&ut.visible&&g.push(I,ke,ut,re,Ae.z,Ye)}}else We.visible&&g.push(I,ke,We,re,Ae.z,null)}}const Ee=I.children;for(let ke=0,We=Ee.length;ke<We;ke++)Ie(Ee[ke],j,re,ae)}function ri(I,j,re,ae){const Y=I.opaque,Ee=I.transmissive,ke=I.transparent;m.setupLightsView(re),Ne===!0&&Te.setGlobalState(x.clippingPlanes,re),ae&&ce.viewport(A.copy(ae)),Y.length>0&&Zt(Y,j,re),Ee.length>0&&Zt(Ee,j,re),ke.length>0&&Zt(ke,j,re),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ct(I,j,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ae.id]===void 0&&(m.state.transmissionRenderTarget[ae.id]=new qi(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?$r:zn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const Ee=m.state.transmissionRenderTarget[ae.id],ke=ae.viewport||A;Ee.setSize(ke.z*x.transmissionResolutionScale,ke.w*x.transmissionResolutionScale);const We=x.getRenderTarget(),He=x.getActiveCubeFace(),Ze=x.getActiveMipmapLevel();x.setRenderTarget(Ee),x.getClearColor(F),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),fe&&q.render(re);const Qe=x.toneMapping;x.toneMapping=bi;const Ye=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),m.setupLightsView(ae),Ne===!0&&Te.setGlobalState(x.clippingPlanes,ae),Zt(I,re,ae),we.updateMultisampleRenderTarget(Ee),we.updateRenderTargetMipmap(Ee),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let rt=0,W=j.length;rt<W;rt++){const te=j[rt],ee=te.object,ve=te.geometry,Ue=te.material,Xe=te.group;if(Ue.side===an&&ee.layers.test(ae.layers)){const Rt=Ue.side;Ue.side=on,Ue.needsUpdate=!0,Jr(ee,re,ae,ve,Ue,Xe),Ue.side=Rt,Ue.needsUpdate=!0,ut=!0}}ut===!0&&(we.updateMultisampleRenderTarget(Ee),we.updateRenderTargetMipmap(Ee))}x.setRenderTarget(We,He,Ze),x.setClearColor(F,D),Ye!==void 0&&(ae.viewport=Ye),x.toneMapping=Qe}function Zt(I,j,re){const ae=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,Ee=I.length;Y<Ee;Y++){const ke=I[Y],We=ke.object,He=ke.geometry,Ze=ke.group;let Qe=ke.material;Qe.allowOverride===!0&&ae!==null&&(Qe=ae),We.layers.test(re.layers)&&Jr(We,j,re,He,Qe,Ze)}}function Jr(I,j,re,ae,Y,Ee){I.onBeforeRender(x,j,re,ae,Y,Ee),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(x,j,re,ae,I,Ee),Y.transparent===!0&&Y.side===an&&Y.forceSinglePass===!1?(Y.side=on,Y.needsUpdate=!0,x.renderBufferDirect(re,j,ae,Y,I,Ee),Y.side=ii,Y.needsUpdate=!0,x.renderBufferDirect(re,j,ae,Y,I,Ee),Y.side=an):x.renderBufferDirect(re,j,ae,Y,I,Ee),I.onAfterRender(x,j,re,ae,Y,Ee)}function Vt(I,j,re){j.isScene!==!0&&(j=xe);const ae=ge.get(I),Y=m.state.lights,Ee=m.state.shadowsArray,ke=Y.state.version,We=Z.getParameters(I,Y.state,Ee,j,re),He=Z.getProgramCacheKey(We);let Ze=ae.programs;ae.environment=I.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(I.isMeshStandardMaterial?Je:Ke).get(I.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Ze===void 0&&(I.addEventListener("dispose",me),Ze=new Map,ae.programs=Ze);let Qe=Ze.get(He);if(Qe!==void 0){if(ae.currentProgram===Qe&&ae.lightsStateVersion===ke)return Ys(I,We),Qe}else We.uniforms=Z.getUniforms(I),I.onBeforeCompile(We,x),Qe=Z.acquireProgram(We,He),Ze.set(He,Qe),ae.uniforms=We.uniforms;const Ye=ae.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=Te.uniform),Ys(I,We),ae.needsLights=Zr(I),ae.lightsStateVersion=ke,ae.needsLights&&(Ye.ambientLightColor.value=Y.state.ambient,Ye.lightProbe.value=Y.state.probe,Ye.directionalLights.value=Y.state.directional,Ye.directionalLightShadows.value=Y.state.directionalShadow,Ye.spotLights.value=Y.state.spot,Ye.spotLightShadows.value=Y.state.spotShadow,Ye.rectAreaLights.value=Y.state.rectArea,Ye.ltc_1.value=Y.state.rectAreaLTC1,Ye.ltc_2.value=Y.state.rectAreaLTC2,Ye.pointLights.value=Y.state.point,Ye.pointLightShadows.value=Y.state.pointShadow,Ye.hemisphereLights.value=Y.state.hemi,Ye.directionalShadowMap.value=Y.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ye.spotShadowMap.value=Y.state.spotShadowMap,Ye.spotLightMatrix.value=Y.state.spotLightMatrix,Ye.spotLightMap.value=Y.state.spotLightMap,Ye.pointShadowMap.value=Y.state.pointShadowMap,Ye.pointShadowMatrix.value=Y.state.pointShadowMatrix),ae.currentProgram=Qe,ae.uniformsList=null,Qe}function js(I){if(I.uniformsList===null){const j=I.currentProgram.getUniforms();I.uniformsList=ja.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Ys(I,j){const re=ge.get(I);re.outputColorSpace=j.outputColorSpace,re.batching=j.batching,re.batchingColor=j.batchingColor,re.instancing=j.instancing,re.instancingColor=j.instancingColor,re.instancingMorph=j.instancingMorph,re.skinning=j.skinning,re.morphTargets=j.morphTargets,re.morphNormals=j.morphNormals,re.morphColors=j.morphColors,re.morphTargetsCount=j.morphTargetsCount,re.numClippingPlanes=j.numClippingPlanes,re.numIntersection=j.numClipIntersection,re.vertexAlphas=j.vertexAlphas,re.vertexTangents=j.vertexTangents,re.toneMapping=j.toneMapping}function je(I,j,re,ae,Y){j.isScene!==!0&&(j=xe),we.resetTextureUnits();const Ee=j.fog,ke=ae.isMeshStandardMaterial?j.environment:null,We=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:nn,He=(ae.isMeshStandardMaterial?Je:Ke).get(ae.envMap||ke),Ze=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Qe=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ye=!!re.morphAttributes.position,ut=!!re.morphAttributes.normal,rt=!!re.morphAttributes.color;let W=bi;ae.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(W=x.toneMapping);const te=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ee=te!==void 0?te.length:0,ve=ge.get(ae),Ue=m.state.lights;if(Ne===!0&&(ne===!0||I!==_)){const Qt=I===_&&ae.id===v;Te.setState(ae,I,Qt)}let Xe=!1;ae.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Ue.state.version||ve.outputColorSpace!==We||Y.isBatchedMesh&&ve.batching===!1||!Y.isBatchedMesh&&ve.batching===!0||Y.isBatchedMesh&&ve.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ve.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ve.instancing===!1||!Y.isInstancedMesh&&ve.instancing===!0||Y.isSkinnedMesh&&ve.skinning===!1||!Y.isSkinnedMesh&&ve.skinning===!0||Y.isInstancedMesh&&ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ve.instancingMorph===!1&&Y.morphTexture!==null||ve.envMap!==He||ae.fog===!0&&ve.fog!==Ee||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Te.numPlanes||ve.numIntersection!==Te.numIntersection)||ve.vertexAlphas!==Ze||ve.vertexTangents!==Qe||ve.morphTargets!==Ye||ve.morphNormals!==ut||ve.morphColors!==rt||ve.toneMapping!==W||ve.morphTargetsCount!==ee)&&(Xe=!0):(Xe=!0,ve.__version=ae.version);let Rt=ve.currentProgram;Xe===!0&&(Rt=Vt(ae,j,Y));let Mn=!1,cn=!1,Ks=!1;const wt=Rt.getUniforms(),mn=ve.uniforms;if(ce.useProgram(Rt.program)&&(Mn=!0,cn=!0,Ks=!0),ae.id!==v&&(v=ae.id,cn=!0),Mn||_!==I){ce.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),wt.setValue(k,"projectionMatrix",I.projectionMatrix),wt.setValue(k,"viewMatrix",I.matrixWorldInverse);const rn=wt.map.cameraPosition;rn!==void 0&&rn.setValue(k,Pe.setFromMatrixPosition(I.matrixWorld)),le.logarithmicDepthBuffer&&wt.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&wt.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,cn=!0,Ks=!0)}if(Y.isSkinnedMesh){wt.setOptional(k,Y,"bindMatrix"),wt.setOptional(k,Y,"bindMatrixInverse");const Qt=Y.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),wt.setValue(k,"boneTexture",Qt.boneTexture,we))}Y.isBatchedMesh&&(wt.setOptional(k,Y,"batchingTexture"),wt.setValue(k,"batchingTexture",Y._matricesTexture,we),wt.setOptional(k,Y,"batchingIdTexture"),wt.setValue(k,"batchingIdTexture",Y._indirectTexture,we),wt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&wt.setValue(k,"batchingColorTexture",Y._colorsTexture,we));const gn=re.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&V.update(Y,re,Rt),(cn||ve.receiveShadow!==Y.receiveShadow)&&(ve.receiveShadow=Y.receiveShadow,wt.setValue(k,"receiveShadow",Y.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(mn.envMap.value=He,mn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&j.environment!==null&&(mn.envMapIntensity.value=j.environmentIntensity),cn&&(wt.setValue(k,"toneMappingExposure",x.toneMappingExposure),ve.needsLights&&wo(mn,Ks),Ee&&ae.fog===!0&&pe.refreshFogUniforms(mn,Ee),pe.refreshMaterialUniforms(mn,ae,R,B,m.state.transmissionRenderTarget[I.id]),ja.upload(k,js(ve),mn,we)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(ja.upload(k,js(ve),mn,we),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&wt.setValue(k,"center",Y.center),wt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),wt.setValue(k,"normalMatrix",Y.normalMatrix),wt.setValue(k,"modelMatrix",Y.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Qt=ae.uniformsGroups;for(let rn=0,Co=Qt.length;rn<Co;rn++){const wi=Qt[rn];Me.update(wi,Rt),Me.bind(wi,Rt)}}return Rt}function wo(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Zr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,j,re){const ae=ge.get(I);ae.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ge.get(I.texture).__webglTexture=j,ge.get(I.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){const re=ge.get(I);re.__webglFramebuffer=j,re.__useDefaultFramebuffer=j===void 0};const To=k.createFramebuffer();this.setRenderTarget=function(I,j=0,re=0){w=I,E=j,M=re;let ae=!0,Y=null,Ee=!1,ke=!1;if(I){const He=ge.get(I);if(He.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(k.FRAMEBUFFER,null),ae=!1;else if(He.__webglFramebuffer===void 0)we.setupRenderTarget(I);else if(He.__hasExternalTextures)we.rebindTextures(I,ge.get(I.texture).__webglTexture,ge.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ye=I.depthTexture;if(He.__boundDepthTexture!==Ye){if(Ye!==null&&ge.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(I)}}const Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(ke=!0);const Qe=ge.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qe[j])?Y=Qe[j][re]:Y=Qe[j],Ee=!0):I.samples>0&&we.useMultisampledRTT(I)===!1?Y=ge.get(I).__webglMultisampledFramebuffer:Array.isArray(Qe)?Y=Qe[re]:Y=Qe,A.copy(I.viewport),P.copy(I.scissor),L=I.scissorTest}else A.copy(N).multiplyScalar(R).floor(),P.copy(K).multiplyScalar(R).floor(),L=de;if(re!==0&&(Y=To),ce.bindFramebuffer(k.FRAMEBUFFER,Y)&&ae&&ce.drawBuffers(I,Y),ce.viewport(A),ce.scissor(P),ce.setScissorTest(L),Ee){const He=ge.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,He.__webglTexture,re)}else if(ke){const He=j;for(let Ze=0;Ze<I.textures.length;Ze++){const Qe=ge.get(I.textures[Ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ze,Qe.__webglTexture,re,He)}}else if(I!==null&&re!==0){const He=ge.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,He.__webglTexture,re)}v=-1},this.readRenderTargetPixels=function(I,j,re,ae,Y,Ee,ke,We=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ge.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke]),He){ce.bindFramebuffer(k.FRAMEBUFFER,He);try{const Ze=I.textures[We],Qe=Ze.format,Ye=Ze.type;if(!le.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ae&&re>=0&&re<=I.height-Y&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We),k.readPixels(j,re,ae,Y,Fe.convert(Qe),Fe.convert(Ye),Ee))}finally{const Ze=w!==null?ge.get(w).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(I,j,re,ae,Y,Ee,ke,We=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=ge.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke]),He)if(j>=0&&j<=I.width-ae&&re>=0&&re<=I.height-Y){ce.bindFramebuffer(k.FRAMEBUFFER,He);const Ze=I.textures[We],Qe=Ze.format,Ye=Ze.type;if(!le.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ut),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We),k.readPixels(j,re,ae,Y,Fe.convert(Qe),Fe.convert(Ye),0);const rt=w!==null?ge.get(w).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,rt);const W=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Tm(k,W,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ut),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.deleteBuffer(ut),k.deleteSync(W),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,re=0){const ae=Math.pow(2,-re),Y=Math.floor(I.image.width*ae),Ee=Math.floor(I.image.height*ae),ke=j!==null?j.x:0,We=j!==null?j.y:0;we.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,re,0,0,ke,We,Y,Ee),ce.unbindTexture()};const Qr=k.createFramebuffer(),Ao=k.createFramebuffer();this.copyTextureToTexture=function(I,j,re=null,ae=null,Y=0,Ee=null){Ee===null&&(Y!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=Y,Y=0):Ee=0);let ke,We,He,Ze,Qe,Ye,ut,rt,W;const te=I.isCompressedTexture?I.mipmaps[Ee]:I.image;if(re!==null)ke=re.max.x-re.min.x,We=re.max.y-re.min.y,He=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,Qe=re.min.y,Ye=re.isBox3?re.min.z:0;else{const gn=Math.pow(2,-Y);ke=Math.floor(te.width*gn),We=Math.floor(te.height*gn),I.isDataArrayTexture?He=te.depth:I.isData3DTexture?He=Math.floor(te.depth*gn):He=1,Ze=0,Qe=0,Ye=0}ae!==null?(ut=ae.x,rt=ae.y,W=ae.z):(ut=0,rt=0,W=0);const ee=Fe.convert(j.format),ve=Fe.convert(j.type);let Ue;j.isData3DTexture?(we.setTexture3D(j,0),Ue=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(we.setTexture2DArray(j,0),Ue=k.TEXTURE_2D_ARRAY):(we.setTexture2D(j,0),Ue=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);const Xe=k.getParameter(k.UNPACK_ROW_LENGTH),Rt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Mn=k.getParameter(k.UNPACK_SKIP_PIXELS),cn=k.getParameter(k.UNPACK_SKIP_ROWS),Ks=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,te.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,te.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ze),k.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ye);const wt=I.isDataArrayTexture||I.isData3DTexture,mn=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){const gn=ge.get(I),Qt=ge.get(j),rn=ge.get(gn.__renderTarget),Co=ge.get(Qt.__renderTarget);ce.bindFramebuffer(k.READ_FRAMEBUFFER,rn.__webglFramebuffer),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,Co.__webglFramebuffer);for(let wi=0;wi<He;wi++)wt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(I).__webglTexture,Y,Ye+wi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(j).__webglTexture,Ee,W+wi)),k.blitFramebuffer(Ze,Qe,ke,We,ut,rt,ke,We,k.DEPTH_BUFFER_BIT,k.NEAREST);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||ge.has(I)){const gn=ge.get(I),Qt=ge.get(j);ce.bindFramebuffer(k.READ_FRAMEBUFFER,Qr),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ao);for(let rn=0;rn<He;rn++)wt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,Y,Ye+rn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,Y),mn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qt.__webglTexture,Ee,W+rn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qt.__webglTexture,Ee),Y!==0?k.blitFramebuffer(Ze,Qe,ke,We,ut,rt,ke,We,k.COLOR_BUFFER_BIT,k.NEAREST):mn?k.copyTexSubImage3D(Ue,Ee,ut,rt,W+rn,Ze,Qe,ke,We):k.copyTexSubImage2D(Ue,Ee,ut,rt,Ze,Qe,ke,We);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else mn?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Ue,Ee,ut,rt,W,ke,We,He,ee,ve,te.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Ue,Ee,ut,rt,W,ke,We,He,ee,te.data):k.texSubImage3D(Ue,Ee,ut,rt,W,ke,We,He,ee,ve,te):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,ut,rt,ke,We,ee,ve,te.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,ut,rt,te.width,te.height,ee,te.data):k.texSubImage2D(k.TEXTURE_2D,Ee,ut,rt,ke,We,ee,ve,te);k.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mn),k.pixelStorei(k.UNPACK_SKIP_ROWS,cn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ks),Ee===0&&j.generateMipmaps&&k.generateMipmap(Ue),ce.unbindTexture()},this.initRenderTarget=function(I){ge.get(I).__webglFramebuffer===void 0&&we.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?we.setTextureCube(I,0):I.isData3DTexture?we.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?we.setTexture2DArray(I,0):we.setTexture2D(I,0),ce.unbindTexture()},this.resetState=function(){E=0,M=0,w=null,ce.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function ib(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Dt;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=zh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);const p=zh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function zh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Xt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Hh(i,e){if(e===Zp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ec||e===Yd){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Ec)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class hu extends Xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lb(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new _b(t)}),this.register(function(t){return new yb(t)}),this.register(function(t){return new xb(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new db(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new vb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new rb(t)}),this.register(function(t){return new bb(t)}),this.register(function(t){return new Sb(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=br.extractUrlBase(e);a=br.resolveURL(c,this.path)}else a=br.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Rf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Of){try{a[ht.KHR_BINARY_GLTF]=new Mb(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ob(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:a[u]=new ab;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new Eb(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[u]=new wb;break;case ht.KHR_MESH_QUANTIZATION:a[u]=new Tb;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function sb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rb{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new qe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],nn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ei(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ng(h),c.distance=u;break;case"spot":c=new eg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Dn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class ab{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(e,t,n){const s=[];e.color=new qe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}}class ob{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class lb{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(o,o)}return Promise.all(r)}}class cb{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ub{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class hb{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Tt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class db{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class fb{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}}class pb{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class mb{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Tt)),Promise.all(r)}}class gb{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class vb{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class _b{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class yb{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class xb{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class bb{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class Sb{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==_n.TRIANGLES&&c.mode!==_n.TRIANGLE_STRIP&&c.mode!==_n.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const y=new at,g=new z,m=new Pn,S=new z(1,1,1),T=new nu(p.geometry,p.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&S.fromBufferAttribute(l.SCALE,x),T.setMatrixAt(x,y.compose(g,m,S));for(const x in l)if(x==="_COLOR_0"){const b=l[x];T.instanceColor=new Tc(b.array,b.itemSize,b.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);St.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Of="glTF",lr=12,Gh={JSON:1313821514,BIN:5130562};class Mb{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-lr,r=new DataView(e,lr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Gh.JSON){const c=new Uint8Array(e,lr+a,o);this.content=n.decode(c)}else if(l===Gh.BIN){const c=lr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Eb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Dc[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Dc[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Ts[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const p in f.attributes){const y=f.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}u(f)},o,c,nn,d)})})}}class wb{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Tb{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}}class kf extends jr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,y=p-c,g=-2*f+3*d,m=f-d,S=1-g,T=m-d+u;for(let x=0;x!==o;x++){const b=a[y+x+o],E=a[y+x+l]*h,M=a[p+x+o],w=a[p+x]*h;r[x]=S*b+T*E+g*M+m*w}return r}}const Ab=new Pn;class Cb extends kf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Ab.fromArray(r).normalize().toArray(r),r}}const _n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vh={9728:Jt,9729:fn,9984:Hd,9985:Va,9986:hr,9987:ei},Wh={33071:yi,33648:no,10497:$i},pl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rb={CUBICSPLINE:void 0,LINEAR:Ur,STEP:Dr},ml={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),i.DefaultMaterial}function Ii(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Dn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Lb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Ib(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nb(i){let e;const t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gl(t.attributes):e=i.indices+":"+gl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gl(i.targets[n]);return e}function gl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Db(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ub=new at;class Ob{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Pf(this.options.manager):this.textureLoader=new sg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ii(r,o,s),Dn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(br.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=pl[s.type],o=Ts[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Xt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=pl[s.type],c=Ts[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let y,g;if(f&&f!==u){const m=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let T=t.cache.get(S);T||(y=new c(o,m*f,s.count*f/h),T=new lf(y,f/h),t.cache.add(S,T)),g=new Fr(T,l,d%f/h,p)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new Xt(y,l,p);if(s.sparse!==void 0){const m=pl.SCALAR,S=Ts[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,b=new S(a[1],T,s.sparse.count*m),E=new c(a[2],x,s.sparse.count*l);o!==null&&(g=new Xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,w=b.length;M<w;M++){const v=b[M];if(g.setX(v,E[M*l]),l>=2&&g.setY(v,E[M*l+1]),l>=3&&g.setZ(v,E[M*l+2]),l>=4&&g.setW(v,E[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Vh[d.magFilter]||fn,h.minFilter=Vh[d.minFilter]||ei,h.wrapS=Wh[d.wrapS]||$i,h.wrapT=Wh[d.wrapT]||$i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==fn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(y){const g=new Ot(y);g.needsUpdate=!0,d(g)}),t.load(br.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Dn(u,a),u.userData.mimeType=a.mimeType||Db(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new pf,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ff,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return st}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){const u=s[ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],nn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Tt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=an);const h=r.alphaMode||ml.OPAQUE;if(h===ml.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ml.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==bn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==bn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==bn){const u=r.emissiveFactor;o.emissive=new qe().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&a!==bn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Dn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ii(s,u,r),u})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $h(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Nb(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=$h(new Dt,c,t),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Pb(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const y=h[f],g=a[f];let m;const S=c[f];if(g.mode===_n.TRIANGLES||g.mode===_n.TRIANGLE_STRIP||g.mode===_n.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Qm(y,S):new et(y,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===_n.TRIANGLE_STRIP?m.geometry=Hh(m.geometry,Yd):g.mode===_n.TRIANGLE_FAN&&(m.geometry=Hh(m.geometry,Ec));else if(g.mode===_n.LINES)m=new r0(y,S);else if(g.mode===_n.LINE_STRIP)m=new su(y,S);else if(g.mode===_n.LINE_LOOP)m=new a0(y,S);else if(g.mode===_n.POINTS)m=new o0(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ib(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Dn(m,r),g.extensions&&Ii(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ii(s,u[0],r),u[0];const d=new vt;r.extensions&&Ii(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Zd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new yo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new at;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new tu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],p=s.samplers[f.sampler],y=f.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],y=u[3],g=u[4],m=[];for(let T=0,x=d.length;T<x;T++){const b=d[T],E=f[T],M=p[T],w=y[T],v=g[T];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const _=n._createAnimationTracks(b,E,M,w,v);if(_)for(let A=0;A<_.length;A++)m.push(_[A])}const S=new Lc(r,void 0,m);return Dn(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ub)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new hf:c.length>1?h=new vt:c.length===1?h=c[0]:h=new St,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Dn(h,r),r.extensions&&Ii(n,h,r),r.matrix!==void 0){const u=new at;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),Dn(r,n),n.extensions&&Ii(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Ln||d instanceof Ot)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];di[r.path]===di.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(di[r.path]){case di.weights:c=Fs;break;case di.rotation:c=Bs;break;case di.translation:case di.scale:c=zs;break;default:n.itemSize===1?c=Fs:c=zs;break}const h=s.interpolation!==void 0?Rb[s.interpolation]:Ur,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+di[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Uc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Bs?Cb:kf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kb(i,e,t){const n=e.attributes,s=new ln;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),o.normalized){const h=Uc(Ts[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new z,l=new z;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const y=Uc(Ts[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function $h(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Dc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return dt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Dn(i,e),kb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Lb(i,e.targets,t):i})}function Fb(i){const e=new Map,t=new Map,n=i.clone();return Ff(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ff(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ff(i.children[n],e.children[n],t)}const Xh={charcoal:"/models/characters/dark-hoodie-avatar-playable.glb",trail:"/models/characters/red-trail-adventurer-motion.glb"},Bb=1.7,gs={charcoal:2.05,trail:1.8},Na={curly:{file:"adventurer-short-curly-hair",kind:"hair",fit:1.14,lift:.21,forward:0},swept:{file:"adventurer-side-swept-hair",position:[0,1.65,-.015],scale:[.148,.106,.139]},red:{file:"adventurer-red-cap",position:[0,1.7,-.041],scale:[.395,.423,.402],yaw:Math.PI}},qh={top:["Spine","Spine01","Spine02","LeftShoulder","RightShoulder","LeftArm","RightArm"],bottom:["Hips","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg"]},Da="#ffffff",Ua=new Map;function zb(i){const e=Xh[i]||Xh.charcoal;return Ua.has(e)||Ua.set(e,new hu().loadAsync(e).catch(t=>{throw Ua.delete(e),t})),Ua.get(e)}const Oa=new Map;function jh(i){return Oa.has(i)||Oa.set(i,new hu().loadAsync(`/models/characters/${i}.glb`).then(e=>e.scene).catch(e=>{throw Oa.delete(i),e})),Oa.get(i)}function Hb(i){const e=new ln,t=new z;return i.traverse(n=>{if(!n.isSkinnedMesh)return;const{position:s,skinIndex:r,skinWeight:a}=n.geometry.attributes;if(!s||!r||!a)return;const o=n.skeleton.bones.map(l=>l.name);for(let l=0;l<s.count;l++){let c=0;for(let h=0;h<4;h++)o[r.getComponent(l,h)]==="Head"&&(c+=a.getComponent(l,h));c>.5&&e.expandByPoint(t.fromBufferAttribute(s,l))}}),e.isEmpty()?null:e}function Gb(i,e,t){const n=new ln().setFromObject(i),s=n.getSize(new z),r=n.getCenter(new z),a=t.getSize(new z),o=t.getCenter(new z),l=e.kind==="cap"?a.x*e.fit/s.x:a.y*e.fit/s.y;i.scale.setScalar(l),i.position.set(o.x-r.x*l,e.kind==="cap"?t.max.y+e.top-n.max.y*l:o.y+a.y*e.lift-r.y*l,(e.kind==="cap"?o.z+a.z*e.back:o.z+a.z*e.forward)-r.z*l)}function Vb(i,e){const t=new qe(e.outfitTop||Da),n=new qe(e.outfitBottom||Da),s=!!e.outfitTop&&e.outfitTop!==Da,r=!!e.outfitBottom&&e.outfitBottom!==Da;if(!s&&!r)return()=>{};for(const u of[t,n])u.multiplyScalar(1/Math.max(u.r,u.g,u.b,.001));const a=[],o=new Set(qh.top),l=new Set(qh.bottom),c=new Set(["LeftHand","RightHand","Head","head_end","headfront","neck"]),h=Zd.smoothstep;return i.traverse(u=>{if(!u.isSkinnedMesh)return;const d=u.geometry,{position:f,skinIndex:p,skinWeight:y}=d.attributes;if(!f||!p||!y)return;const g=u.skeleton.bones.map(x=>x.name),m=new Float32Array(f.count*3);for(let x=0;x<f.count;x++){const b=f.getZ(x)>-.02;let E=0,M=0,w=0;for(let K=0;K<4;K++){const de=y.getComponent(x,K),Le=g[p.getComponent(x,K)];de<=0||(o.has(Le)?E+=de:l.has(Le)?M+=de:c.has(Le)&&(b||Le==="LeftHand"||Le==="RightHand")&&(w+=de))}const v=Math.abs(f.getX(x)),_=f.getY(x),A=f.getZ(x),P=E+M,L=Math.max(0,1-w),F=h(_,.918,.942),O=(1-h(v,.18,.225))*(1-h(_,1.31,1.38)),B=b?(1-h(v,.056,.08))*h(A,-.012,.016)*h(_,1.369,1.391):0,R=(1-h(v,.065,.096))*h(A,-.123,-.082)*h(_,1.41,1.443),G=h(v+Math.max(0,1.091-_)*.65,.326,.348);let Q=(P>0?E/P:0)*L;Q=(Q*(1-O)+F*O)*(1-Math.max(B,R))*(1-G);const N=h(M,.25,.85)*(1-F)*(1-Q);m[x*3]=1+(t.r-1)*Q+(n.r-1)*N,m[x*3+1]=1+(t.g-1)*Q+(n.g-1)*N,m[x*3+2]=1+(t.b-1)*Q+(n.b-1)*N}const S=d.clone();S.setAttribute("color",new Xt(m,3));const T=u.material.clone();T.vertexColors=!0,u.geometry=S,u.material=T,a.push(S,T)}),()=>{for(const u of a)u.dispose?.()}}function Wb(i,{onReady:e=()=>{},onError:t=()=>{}}={}){const n=new qr,s=new Ht(30,1,.1,60),r=new Kr({antialias:!0,alpha:!0});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.outputColorSpace=Tt,i.append(r.domElement),n.add(new Yr(16777215,7310687,2.6));const a=new Ei(16777215,2.7);a.position.set(2.4,5,3.4),n.add(a);const o=new Ei(16770736,1.5);o.position.set(-3,2.4,-2.6),n.add(o);const l=new et(new go(.6,48),new bn({color:2038550,transparent:!0,opacity:.16,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.004,n.add(l);let c=null,h=null,u=!0,d=0,f=[];const p=new ag;function y(){const x=Math.max(120,i.clientWidth||320),b=Math.max(120,i.clientHeight||400);r.setSize(x,b,!1),s.aspect=x/b,s.updateProjectionMatrix()}function g(x){const b=x*.52;s.position.set(x*.11,x*.56,x*2.02),s.lookAt(0,b,0),l.scale.setScalar(Math.max(.75,x*.42))}function m(){h?.stopAllAction(),h=null;for(const x of f)x();f=[],c&&n.remove(c),c=null,y(),g(gs.charcoal)}async function S(x){const b=++d;m();try{const[E,M,w]=await Promise.all([zb(x.avatar),x.avatar==="charcoal"&&x.avatarHair!=="none"?jh(Na[x.avatarHair].file).catch(()=>null):null,x.avatar==="charcoal"&&x.avatarCap==="red"?jh(Na.red.file).catch(()=>null):null]);if(!u||b!==d)return;const v=gs[x.avatar]||gs.charcoal,_=new vt;_.scale.setScalar(v/Bb);const A=Fb(E.scene);if(A.traverse(L=>{!L.isMesh&&!L.isSkinnedMesh||(L.frustumCulled=!1)}),_.add(A),x.avatar==="charcoal"){const L=A.getObjectByName("Head");if(L){const F=new vt;_.add(F),L.attach(F);const D=Hb(A),O=[];x.avatarHair!=="none"&&M&&O.push([M,Na[x.avatarHair]]),x.avatarCap==="red"&&w&&O.push([w,Na.red]);for(const[B,R]of O){const G=B.clone(!0);G.rotation.y=R.yaw||0,R.position?(G.position.set(...R.position),G.scale.set(...R.scale)):D&&Gb(G,R,D),F.add(G)}}}f.push(Vb(A,x)),h=new yg(A);const P=E.animations.find(L=>/idle/i.test(L.name))||E.animations[0];P&&h.clipAction(P).play(),c=new vt,c.add(_),n.add(c),y(),g(v),e(x)}catch(E){b===d&&t(E)}}const T=new ResizeObserver(()=>{y(),c&&g(gs[c.userData.height]||gs.charcoal)});return T.observe(i),y(),g(gs.charcoal),r.setAnimationLoop(()=>{const x=Math.min(p.getDelta(),.05);h?.update(x),r.render(n,s)}),{show:S,dispose(){u=!1,T.disconnect(),r.setAnimationLoop(null),m(),l.geometry.dispose(),l.material.dispose(),r.dispose(),r.domElement.remove()}}}const Yh=[{id:"player",label:"Player",route:"games"},{id:"game",label:"Game",route:"games"},{id:"hostjoin",label:"Host or Join",route:"games"},{id:"play",label:"Play",route:null}],$b={trainer:"player",mode:"hostjoin"};function si(i){const e=$b[i]||i,t=Math.max(0,Yh.findIndex(n=>n.id===e));return`<ol class="steps" aria-label="Lobby steps">
    ${Yh.map((n,s)=>{const r=s<t?"done":s===t?"now":"todo",a=`<span class="step-num" aria-hidden="true">${r==="done"?"✓":s+1}</span><span class="step-label">${n.label}</span>`;return`<li class="step is-${r}">${r==="done"&&n.route?`<button class="step-btn" type="button" data-route="${n.route}">${a}</button>`:`<span class="step-btn"${r==="now"?' aria-current="step"':""}>${a}</span>`}</li>`}).join("")}
  </ol>`}function Xb(i){const e=i.trainers();let t=null,n={...Dl},s="",r=null;return{html:`
      ${si("trainer")}
      <header class="screen-head">
        <span class="kicker">${Be.trainer} Character creation</span>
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
            <button class="btn primary" type="button" id="save">${Be.check} Save trainer</button>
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
    `,mount(a){const o=x=>a.querySelector(x),l=o(".preview-loader"),c=o("#badge-name"),h=o("#model-note"),u=o("#t-name");r=Wb(o("#preview-canvas"),{onReady(){l.classList.add("hidden")},onError(){l.classList.remove("hidden"),l.innerHTML="<strong>Model did not load</strong><span>Keep the model files in public/models/characters.</span>"}});function d(){const x=n.avatar==="charcoal";o("#hair-field").hidden=!x,o("#cap-field").hidden=!x,h.textContent=x?"Charcoal Adventurer · hoodie and cargo trousers":"Red Trail Adventurer · fixed look, hair and cap locked"}function f(x,b,E,M){x.innerHTML=Object.entries(b).map(([w,v])=>`<button type="button" class="chip" data-value="${w}" aria-pressed="${w===E}">${i.esc(v)}</button>`).join(""),x.addEventListener("click",w=>{const v=w.target.closest("button[data-value]");v&&M(v.dataset.value)})}function p(){c.textContent=s.trim()||"New trainer"}function y(x,b=!1){d(),o("#c-top").value=x.outfitTop,o("#c-bottom").value=x.outfitBottom,b&&r.show(x)}function g(x){t=x.id,s=x.name,n={...x.look},u.value=x.name,o("#edit-state").textContent="Editing "+x.name,o("#save").innerHTML=`${Be.check} Save changes`,p(),y(n,!0),S()}function m(){t=null,s="",n={...Dl},u.value="",o("#edit-state").textContent="New character",o("#save").innerHTML=`${Be.check} Save trainer`,p(),y(n,!0),S()}function S(){const x=o("#trainer-list"),b=i.trainers(),E=i.active();if(o("#saved-count").textContent=`${b.length} saved`,!b.length){x.innerHTML='<div class="empty-state">No trainers yet. Name your first trainer above and save.</div>';return}x.innerHTML=b.map(M=>{const w=[`Lv ${M.level||1}`,`${M.pokemonCount||0} Pokémon`].join(" · ");return`
          <div class="trainer-row${E?.id===M.id?" is-active":""}">
            <div class="avatar-dot" aria-hidden="true">${i.esc(Wi(M.name))}</div>
            <div class="who">
              <b>${i.esc(M.name)}</b>
              <small>${i.esc(Il[M.look.avatar].label)}${M.look.avatar==="charcoal"?" · "+i.esc(Nl[M.look.avatarHair]):""} · ${i.esc(w)}</small>
            </div>
            <div class="row-actions">
              <button class="btn small ${E?.id===M.id?"grass":"ghost"}" type="button" data-act="select" data-id="${M.id}">${E?.id===M.id?"Selected":"Select"}</button>
              <button class="btn small ghost" type="button" data-act="edit" data-id="${M.id}">Edit</button>
              <button class="btn small ghost" type="button" data-act="delete" data-id="${M.id}" aria-label="Delete ${i.esc(M.name)}">${Be.trash}</button>
            </div>
          </div>`}).join(""),x.querySelectorAll("[data-act]").forEach(M=>{M.addEventListener("click",()=>{const w=i.trainers().find(v=>v.id===M.dataset.id);if(w)if(M.dataset.act==="select")i.setActiveTrainer(w.id),i.syncChrome(),S(),i.toast(w.name+" is now your trainer.");else if(M.dataset.act==="edit")g(w),a.querySelector(".create-grid").scrollIntoView({behavior:"smooth",block:"start"});else{if(!window.confirm(`Delete ${w.name}? This also deletes their JesseWorld save and Pokémon. This cannot be undone.`))return;M.disabled=!0,i.removeTrainer(w.id).then(()=>{i.syncChrome(),t===w.id?m():S(),i.toast("Trainer deleted.")}).catch(v=>{M.disabled=!1,i.toast(v.message||"Could not delete the trainer.")})}})})}f(o("#model-chips"),Object.fromEntries(Object.entries(Il).map(([x,b])=>[x,b.label])),n.avatar,x=>{n.avatar=x,y(n,!0)}),f(o("#hair-chips"),Nl,n.avatarHair,x=>{n.avatarHair=x,y(n,!0)}),f(o("#cap-chips"),Nd,n.avatarCap,x=>{n.avatarCap=x,y(n,!0)});function T(){for(const[x,b]of[["#model-chips",n.avatar],["#hair-chips",n.avatarHair],["#cap-chips",n.avatarCap]])o(x).querySelectorAll(".chip").forEach(E=>E.setAttribute("aria-pressed",String(E.dataset.value===b)))}a.querySelectorAll(".chip-set").forEach(x=>x.addEventListener("click",T)),u.addEventListener("input",()=>{s=u.value,p()}),o("#c-top").addEventListener("input",x=>{n.outfitTop=x.target.value,r.show(n)}),o("#c-bottom").addEventListener("input",x=>{n.outfitBottom=x.target.value,r.show(n)}),o("#save").addEventListener("click",async()=>{const x=o("#save");x.disabled=!0;try{const b=await i.saveTrainer({id:t,name:Rs(s,"Trainer"),look:n});i.syncChrome(),i.toast(`${b.name} is ready. Choose a game.`),i.go("games")}catch(b){i.toast(b.message||"Could not save the trainer.")}finally{x.disabled=!1}}),o("#reset").addEventListener("click",m),p(),y(n,!0),S()},destroy(){r?.dispose(),r=null}}}const Bf=[{id:"world",title:"Build and explore",games:[{id:"jesse-craft",name:"Jesse Craft",tag:"Build",players:"both",max:8,accent:"#c8d8a3",icon:"craft",blurb:"Mine blocks, build a base and craft tools with your friends."},{id:"horizon",name:"Pokémon Horizon",tag:"World",players:"both",max:8,accent:"#b7e4ff",icon:"world",blurb:"Explore the horizon islands solo, or sail with friends in open rooms."},{id:"jesseworld",name:"JesseWorld",tag:"World",players:"both",max:8,accent:"#f4c97a",icon:"ship",blurb:"Sail, build and battle in the shared open world with your trainer."}]},{id:"board",title:"Board and card games",games:[{id:"chess",name:"Chess",tag:"Board",players:"both",max:2,accent:"#e7d7b1",icon:"crown",blurb:"Play a friend or the island champion on the garden boards."},{id:"uno",name:"Pokémon UNO",tag:"Cards",players:"both",max:4,accent:"#ffd166",icon:"cards",blurb:"Match colours and numbers. Call out when you hold one card."},{id:"snakes",name:"Pokémon Snakes and Ladders",tag:"Board",players:"both",max:4,accent:"#b8e986",icon:"ladder",blurb:"Climb the ladders and dodge the snakes to the last square."},{id:"yugioh",name:"Yu-Gi-Oh!",tag:"Cards",players:"both",max:2,accent:"#c9b3ff",icon:"duel",blurb:"Build a small deck and win the duel on the island table."},{id:"monopoly",name:"Monopoly",tag:"Board",players:"both",max:8,accent:"#f2b8c6",icon:"dice",blurb:"Play Harbour City. Buy streets, take rent and stay out of the red."}]},{id:"action",title:"Action games",games:[{id:"racing",name:"Racing",tag:"Race",players:"both",max:6,accent:"#a9c8ff",icon:"car",blurb:"Race cars and boats around the island tracks."},{id:"mechfall",name:"Mechfall",tag:"Arena",players:"both",max:4,accent:"#a5f3d0",icon:"mech",blurb:"Pick a mech and fight in the indoor arena."}]}],qb=Bf.flatMap(i=>i.games.map(e=>({...e,group:i.title}))),zf="jesse-games-choice-v1";function Hs(i){return qb.find(e=>e.id===i)||null}function $n(){try{const i=JSON.parse(localStorage.getItem(zf)||"null");return!i||!Hs(i.gameId)?null:{gameId:i.gameId,mode:i.mode==="online"?"online":"solo"}}catch{return null}}function $t(i,e){try{return localStorage.setItem(zf,JSON.stringify({gameId:i,mode:e==="online"?"online":"solo"})),!0}catch{return!1}}const jb={solo:"Single player",online:"Multiplayer"},Hf="jesse-games-world-launch-v1",Yb=1800*1e3;function Gr(i){try{sessionStorage.setItem(Hf,JSON.stringify({...i,at:Date.now()}))}catch{}}function Kb(){try{const i=JSON.parse(sessionStorage.getItem(Hf)||"null");return!i||typeof i!="object"||Date.now()-Number(i.at||0)>Yb?null:i}catch{return null}}const Kh=4e3;function Jb(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function Zb(){const i=new URL("/horizon",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function Qb(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.searchParams.set("mode","racing"),i.href}const cr=()=>({uno:null,snakes:null,monopoly:null,yugioh:null,racing:[],horizon:[]});function Gf({onChange:i=()=>{}}={}){const e={status:"idle",rooms:"idle",roomList:[],game:null,role:null,started:!1,message:"",error:"",trainer:null,live:cr()};let t=null,n=!1,s=null,r=null,a=0,o=null,l=null,c=null,h=null,u=null;const d=3,f=()=>i(e);function p(L){Object.assign(e,L),f()}function y(L){return t?.readyState!==WebSocket.OPEN?!1:(t.send(JSON.stringify(L)),!0)}function g(){const L=e.trainer;L&&y({type:"identify",token:fo(),name:L.name,appearance:L.look,level:1})}function m(L){p({trainer:L,live:cr()}),n=!0,a=0,v(),T(),b()}function S(){clearTimeout(c),c=null;const L=l;l=null;try{L?.close()}catch{}}function T(){if(l||!n)return;let L;try{L=new WebSocket(Zb())}catch{return}l=L,L.addEventListener("open",()=>{if(l===L)try{L.send(JSON.stringify({t:"rooms"}))}catch{}}),L.addEventListener("message",F=>{let D;try{D=JSON.parse(F.data)}catch{return}if(!(!D||typeof D!="object")&&D.t==="rooms"&&Array.isArray(D.rooms)){const O=D.rooms.filter(B=>B&&B.room&&Number(B.count)>0).map(B=>({room:String(B.room),count:Number(B.count)||0,names:Array.isArray(B.names)?B.names:[]}));E({horizon:O})}}),L.addEventListener("close",F=>{if(l===L){if(l=null,F.code===4403){n=!1,_i();return}n&&(c=setTimeout(T,6e3))}}),L.addEventListener("error",()=>{})}function x(){clearTimeout(u),u=null;const L=h;h=null;try{L?.close()}catch{}}function b(){if(h||!n)return;let L;try{L=new WebSocket(Qb())}catch{return}h=L,L.addEventListener("open",()=>{if(h===L)try{L.send(JSON.stringify({type:"raceList"}))}catch{}}),L.addEventListener("message",F=>{let D;try{D=JSON.parse(F.data)}catch{return}if(!(!D||typeof D!="object")&&D.type==="raceList"&&Array.isArray(D.rooms)){const O=D.rooms.filter(B=>B&&B.code).map(B=>({code:String(B.code),name:String(B.name||"Racer")}));E({racing:O})}}),L.addEventListener("close",F=>{if(h===L){if(h=null,F.code===4403){n=!1,_i();return}n&&(u=setTimeout(b,6e3))}}),L.addEventListener("error",()=>{})}function E(L){const F={...e.live,...L};JSON.stringify(F)!==JSON.stringify(e.live)&&p({live:F})}function M(){if(t?.readyState===WebSocket.OPEN&&(y({type:"unoPresence"}),y({type:"arcadePresence",game:"snakes"}),y({type:"arcadePresence",game:"monopoly"}),y({type:"arcadePresence",game:"duel"})),l?.readyState===WebSocket.OPEN)try{l.send(JSON.stringify({t:"rooms"}))}catch{}if(h?.readyState===WebSocket.OPEN)try{h.send(JSON.stringify({type:"raceList"}))}catch{}}function w(){n=!0,a=0,v()}function v(){if(t&&(t.readyState===WebSocket.OPEN||t.readyState===WebSocket.CONNECTING)){g();return}clearTimeout(s),p({status:"connecting",error:""});try{t=new WebSocket(Jb())}catch{p({status:"offline",error:"The game server address is not valid."}),_();return}const L=t;r=setTimeout(()=>{L.readyState!==WebSocket.OPEN&&L.close()},Kh),L.addEventListener("open",()=>{clearTimeout(r),p({status:"online",error:""}),g(),P(),M(),clearInterval(o),o=setInterval(M,3e3)}),L.addEventListener("message",F=>{let D;try{D=JSON.parse(F.data)}catch{return}if(!(!D||typeof D!="object")){if(D.type==="welcome"){g(),M();return}if(D.type==="unoState"){const O=Array.isArray(D.players)?D.players:[];E({uno:O.length?{count:O.length,names:O.map(B=>B.name||"Trainer"),started:!!D.started,result:D.result||null}:null});return}if(D.type==="arcadeState"&&(D.game==="snakes"||D.game==="monopoly"||D.game==="duel")){const O=Array.isArray(D.players)?D.players:[],B=D.game==="duel"?"yugioh":D.game;E({[B]:O.length?{count:O.length,names:O.map(R=>R.name||"Trainer"),started:!!(D.started||D.locked),locked:!!D.locked,result:D.result||null}:null});return}if(D.type==="hostedGame"){p({game:D.game||null,role:D.role||null,started:!!D.started,message:D.message||"",error:""}),P();return}(D.type==="hostedGameError"||D.type==="error")&&p({error:D.error||D.message||"The server refused that action."})}}),L.addEventListener("close",F=>{if(clearTimeout(r),t===L){if(t=null,F.code===4403){n=!1,a=d,clearInterval(o),o=null,S(),x(),p({status:"offline",game:null,role:null,live:cr()}),_i();return}a+=1,clearInterval(o),o=null,p({status:n?"offline":"idle",game:null,role:null,live:cr()}),_()}}),L.addEventListener("error",()=>{})}function _(){clearTimeout(s),!(!n||a>=d)&&(s=setTimeout(()=>{n&&v()},6e3))}function A(){n=!1,a=0,clearTimeout(s),clearTimeout(r),clearInterval(o),o=null,S(),x(),t?.close(),t=null,p({status:"idle",game:null,role:null,rooms:"idle",roomList:[],message:"",error:"",live:cr()})}async function P(){p({rooms:"loading"});try{const L=new AbortController,F=setTimeout(()=>L.abort(),Kh),D=await fetch("/api/games",{signal:L.signal,cache:"no-store"});if(clearTimeout(F),Ud(D.status))throw _i(),Error("Access is restricted in your region.");if(!D.ok)throw Error(`Server replied ${D.status}`);const O=await D.json();p({rooms:"ready",roomList:Array.isArray(O.games)?O.games:[],error:""})}catch{p({rooms:"error",roomList:[],status:e.status==="online"?"online":"offline"})}}return{state:e,connect:m,retry:w,disconnect:A,refreshRooms:P,probe:M,host:L=>y({type:"hostedGameHost",name:L}),join:L=>y({type:"hostedGameJoin",gameId:L}),leave:()=>y({type:"hostedGameLeave"}),start:()=>y({type:"hostedGameStart"})}}const e1=["chess","uno","snakes","monopoly","yugioh","racing","horizon"],t1=["jesse-craft","mechfall"],Jh={uno:2,snakes:2,yugioh:2,monopoly:8};function n1(i){let t=$n()?.gameId||null,n=i.active()?.id||null,s=1,r=!0,a=null,o=null,l=!0;const c=u=>u.look?.avatar==="trail"?"Red Trail Adventurer":"Charcoal Adventurer",h=u=>`
    <button class="game-card" type="button" data-game="${u.id}" aria-pressed="false" style="--accent:${u.accent}">
      <span class="game-ico" aria-hidden="true">${Be[u.icon]||Be.play}</span>
      <span class="game-badges">
        <span class="badge">${i.esc(u.tag)}</span>
        <span class="badge">${u.max>1?`1–${u.max} players`:"1 player"}</span>
      </span>
      <h3>${i.esc(u.name)}</h3>
      <p>${i.esc(u.blurb)}</p>
      <span class="go">Host or join ${Be.arrow}</span>
    </button>`;return{html:`
      <header class="screen-head">
        <span class="kicker">${Be.dice} Game menu</span>
        <h1>Multiplayer games</h1>
        <p class="lead">${i.active()?`You are playing as ${i.esc(i.active().name)}. All games are multiplayer. Three steps: select player, select game, then host or join.`:"Create a trainer first. Then select player, select game, and host or join."}</p>
      </header>

      <div id="wizard">
        <div id="flow"></div>
        <section class="panel step-panel" id="step-zone"></section>
      </div>
    `,mount(u){const d=u.querySelector("#flow"),f=u.querySelector("#step-zone");function p(){d.innerHTML=i.trainers().length?si(s===1?"player":s===2?"game":"hostjoin"):""}function y(_,A){return`<div class="step-head">
          <span class="step-tag">Step ${s} of 3</span>
          <h2>${i.esc(_)}</h2>
          ${A?`<p class="sub">${i.esc(A)}</p>`:""}
        </div>`}function g(){o=null;const _=a;a=null,_?.disconnect()}function m(_){a||(a=Gf({onChange:S}),a.connect(_))}function S(_){if(!r||s!==3)return;const A=f.querySelector("#join-dot"),P=f.querySelector("#join-status");!A||!P||(A.className="dot-live "+(_.status==="online"?"on":_.status==="connecting"?"":"off"),P.textContent=_.status==="online"?"Game server connected":_.status==="connecting"?"Connecting to the game server…":"Game server offline",M(_))}function T(){const _=i.trainers();if(!_.length){f.innerHTML=`
            ${y("Select player","Create a trainer to start.")}
            <div class="empty-state">
              <p style="margin:0 0 12px">Create a trainer before you choose a game.</p>
              <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
            </div>`;return}_.some(A=>A.id===n)||(n=i.active()?.id||_[0].id),f.innerHTML=`
          ${y("Select player","Pick the trainer you play as.")}
          <div class="player-list">
            ${_.map(A=>`
              <button class="player-pick" type="button" data-player="${A.id}" aria-pressed="${A.id===n}">
                <span class="player-pick-face" aria-hidden="true">${i.esc(Wi(A.name))}</span>
                <span class="player-pick-text">
                  <b>${i.esc(A.name)}</b>
                  <small>${i.esc(c(A))} · Lv ${A.level||1}</small>
                </span>
                <span class="go">${Be.arrow}</span>
              </button>`).join("")}
          </div>
          <div class="step-nav">
            <button class="btn ghost" type="button" data-route="create">${Be.plus} New trainer</button>
          </div>`,f.querySelectorAll("button[data-player]").forEach(A=>{A.addEventListener("click",()=>{n=A.dataset.player,i.setActiveTrainer(n),i.syncChrome(),s=2,v()})})}function x(){const _=i.trainers().find(P=>P.id===n)||i.active();if(!_){s=1,v();return}n=_.id,f.innerHTML=`
          ${y("Select game",`Playing as ${_.name}. Pick a game to host or join.`)}
          <div id="game-groups">
            ${Bf.map(P=>`
              <section class="game-group">
                <div class="group-head"><span class="ball small" aria-hidden="true"></span><h2>${i.esc(P.title)}</h2></div>
                <div class="game-grid">${P.games.map(h).join("")}</div>
              </section>`).join("")}
          </div>
          <div class="step-nav">
            <button class="btn ghost" type="button" id="back">${Be.arrow} Back</button>
          </div>`;const A=f.querySelector("#game-groups");A&&(A.querySelectorAll(".game-card").forEach(P=>{P.classList.toggle("is-selected",P.dataset.game===t),P.setAttribute("aria-pressed",String(P.dataset.game===t))}),A.addEventListener("click",P=>{const L=P.target.closest("button[data-game]");L&&(t=L.dataset.game,s=3,v())}),f.querySelector("#back").addEventListener("click",()=>{s=1,v()}))}function b(_){if(g(),$t(_.id,"online"),i.toast(`Hosting ${_.name}…`),_.id==="horizon"){const A=`hz-${Math.random().toString(36).slice(2,6)}`;try{localStorage.setItem("horizon-room",A)}catch{}i.toast(`Hosting Horizon room ${A.toUpperCase()}…`),i.go("horizon");return}if(e1.includes(_.id)){if(_.id==="racing")try{sessionStorage.setItem("jesse-racing-intent-v1","host")}catch{}i.go(_.id);return}Gr({shared:!0,roomName:`${_.name} room`}),i.go("jesseworld")}function E(_,A){const P=A.live||{uno:null,snakes:null,monopoly:null,yugioh:null,racing:[],horizon:[]},L=[];if(Jh[_.id]){const F=P[_.id];if(F&&F.count>0){const D=Jh[_.id],O=F.count>=D,B=!F.started&&!F.result&&!O;L.push({key:_.id,name:_.name,small:`${F.names.join(", ")} · ${F.result?"Round over":F.started?"In play":O?"Table full":"Open table"}`,badge:`${F.count}/${D}`,label:B?"Join":F.started||F.result?"In play":"Full",enabled:B})}}else if(_.id==="horizon")for(const F of P.horizon||[])L.push({key:"horizon",room:F.room,name:"Pokémon Horizon room",small:`${(F.names||[]).join(", ")||"Open room"} · Room ${String(F.room).toUpperCase()}`,badge:`${F.count} trainer${F.count===1?"":"s"}`,label:"Join",enabled:!0});else if(_.id==="chess")L.push({key:"chess",name:"Chess table",small:"First trainer is White, second trainer is Black.",badge:"2 seats",label:"Join",enabled:!0});else if(_.id==="racing"){const F=P.racing||[];for(const D of F)L.push({key:"racing",room:D.code,name:"Racing · Race Island",small:`${D.name||"Host"} is waiting · Room ${String(D.code).toUpperCase()}`,badge:"1/2 racers",label:"Join",enabled:!0});F.length||L.push({key:"racing",name:"Racing · Race Island",small:"Open a new race, or join the next trainer on the track.",badge:"2 seats",label:"Join",enabled:!0})}else(_.id==="jesseworld"||t1.includes(_.id))&&L.push({key:"jesseworld",name:"JesseWorld shared world",small:_.id==="jesseworld"?"Sail, build and battle together in the open world.":`Shared world room for ${_.name}.`,badge:"Shared world",label:"Enter",enabled:!0});return L}function M(_){const A=f.querySelector("#join-list"),P=Hs(t);if(!A||!P)return;const L=`${P.id}|${_.status}|${JSON.stringify(_.live)}`;if(L===o)return;o=L;const F=E(P,_);if(!F.length){A.innerHTML=`<div class="empty-state">${_.status==="online"?`No open ${i.esc(P.name)} game yet. Host one, or press Refresh.`:_.status==="offline"?"The game server is offline. Start the server, then press Refresh.":"Looking for open games…"}</div>`;return}A.innerHTML=F.map(D=>`
          <div class="room">
            <div>
              <b>${i.esc(D.name)}</b>
              <small>${i.esc(D.small)}</small>
            </div>
            <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
              <span class="players-count">${i.esc(D.badge)}</span>
              <button class="btn small blue" type="button" data-join="${i.esc(D.key)}"${D.room?` data-room="${i.esc(D.room)}"`:""}${D.enabled?"":" disabled"}>${i.esc(D.label)}</button>
            </div>
          </div>`).join(""),A.querySelectorAll("button[data-join]").forEach(D=>{D.addEventListener("click",()=>{if(D.disabled)return;const O=D.dataset.join;if(O==="horizon"){const B=D.dataset.room;if(B)try{localStorage.setItem("horizon-room",B)}catch{}$t("horizon","online"),i.go("horizon");return}if(O==="jesseworld"){$t(P.id,"online"),Gr({shared:!0,roomName:P.id==="jesseworld"?"JesseWorld room":`${P.name} room`}),i.go("jesseworld");return}if(O==="racing"){const B=D.dataset.room;try{sessionStorage.setItem("jesse-racing-intent-v1",B?`join:${B}`:"auto")}catch{}$t("racing","online"),i.go("racing");return}$t(O,"online"),i.go(O)})})}function w(){const _=Hs(t),A=i.trainers().find(P=>P.id===n)||i.active();if(!_||!A){s=1,v();return}n=A.id,f.innerHTML=`
          ${y("Host or join?",`${A.name} · ${_.name}. Host a new table, or select an open game to join.`)}
          <div class="review">
            <div class="review-row"><span>Player</span><b>${i.esc(A.name)}</b></div>
            <div class="review-row"><span>Game</span><b>${i.esc(_.name)}</b></div>
          </div>
          <div class="mode-picks" style="margin-top:14px">
            <button class="mode-pick" type="button" id="pick-host">
              <b>${Be.plus} Host a ${i.esc(_.name)} game</b>
              <small>Open a new table or room. You are the host. Friends join you.</small>
            </button>
            <button class="mode-pick" type="button" id="pick-lobby">
              <b>${Be.online} Open the multiplayer lobby</b>
              <small>See all open games and rooms. Join with a room code.</small>
            </button>
          </div>
          <section class="panel" style="margin-top:16px">
            <div class="panel-head">
              <div><h2>Select to join</h2><p class="sub">Open ${i.esc(_.name)} games on the server. Select one to join.</p></div>
              <button class="btn small ghost" type="button" id="join-refresh">${Be.refresh} Refresh</button>
            </div>
            <p class="status-line"><span class="dot-live" id="join-dot" aria-hidden="true"></span><span id="join-status">Connecting to the game server…</span></p>
            <div class="room-list" id="join-list" style="margin-top:10px"></div>
          </section>
          <div class="step-nav">
            <button class="btn ghost" type="button" id="back">${Be.arrow} Back</button>
          </div>`,f.querySelector("#pick-host").addEventListener("click",()=>b(_)),f.querySelector("#pick-lobby").addEventListener("click",()=>{g(),$t(_.id,"online"),i.go("online")}),f.querySelector("#back").addEventListener("click",()=>{g(),s=2,v()}),f.querySelector("#join-refresh").addEventListener("click",()=>{o=null,a&&a.state.status!=="online"&&a.retry(),a?.refreshRooms?.(),a?.probe?.(),a&&S(a.state)}),m(A),S(a.state)}function v(){p(),s!==3&&g(),s===1?T():s===2?x():w(),l||f.scrollIntoView({behavior:"smooth",block:"nearest"}),l=!1}v()},destroy(){r=!1;const u=a;a=null,u?.disconnect()}}}const Zh="jesse-games-solo-v1";function i1(i){const e=i.trainers(),t=$n(),n=t?Hs(t.gameId):null;let s={};try{s=JSON.parse(localStorage.getItem(Zh)||"null")||{}}catch{}let r=i.active()?.id||e[0]?.id||null,a=Object.hasOwn(Hi,s?.mode)?s.mode:"adventure",o=typeof s?.worldName=="string"&&s.worldName.trim()?s.worldName.trim():"Monster Island";return{html:`
      ${si("play")}
      <header class="screen-head">
        <span class="kicker">${Be.solo} Single player</span>
        <h1>Start a solo adventure</h1>
        <p class="lead">${n?`Solo session for ${i.esc(n.name)}. `:""}Choose your trainer, a mode and a world. This step saves the setup for the world that comes next.</p>
      </header>

      <div class="solo-grid">
        <section class="panel">
          <div class="panel-head">
            <div><h2>Who is playing?</h2><p class="sub">Pick one of your saved trainers.</p></div>
            <button class="btn small ghost" type="button" data-route="create">${Be.plus} New</button>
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
    `,mount(l){const c=T=>l.querySelector(T),h=c("#trainer-chips"),u=c("#mode-options"),d=c("#summary"),f=c("#world-name");function p(){return i.trainers().find(T=>T.id===r)||null}function y(){const T=i.trainers();if(!T.length){h.innerHTML="";return}h.innerHTML=T.map(x=>`
          <button type="button" class="chip" data-id="${x.id}" aria-pressed="${x.id===r}">
            <span aria-hidden="true">${i.esc(Wi(x.name))}</span> ${i.esc(x.name)}
          </button>`).join("")}function g(){u.innerHTML=Object.entries(Hi).map(([T,x])=>`
          <button type="button" class="mode-option" data-mode="${T}" aria-pressed="${T===a}">
            <span class="dot" aria-hidden="true">${T==="creative"?Be.leaf:Be.flame}</span>
            <span><b>${i.esc(x.label)}</b><small>${i.esc(x.note)}</small></span>
          </button>`).join("")}function m(){const T=p();d.innerHTML=`
          <div class="panel-head"><div><h2>Session</h2><p class="sub">Ready when you are.</p></div></div>
          <div class="trainer-card">
            <div class="trainer-face" aria-hidden="true">${T?i.esc(Wi(T.name)):"?"}</div>
            <div>
              <p class="name">${T?i.esc(T.name):"No trainer"}</p>
              <p class="sub">${T?T.look.avatar==="trail"?"Red Trail Adventurer":"Charcoal Adventurer":"Create a trainer first"}</p>
            </div>
          </div>
          <div class="divider"></div>
          ${n?`<p class="sub" style="margin:0 0 8px;font-size:12.5px">Game: <b>${i.esc(n.name)}</b></p>`:""}
          <div class="mini-stats">
            <div class="mini-stat"><b>${i.esc(Hi[a].label)}</b><span>Mode</span></div>
            <div class="mini-stat"><b style="font-size:15px;word-break:break-word">${i.esc(o)}</b><span>World</span></div>
          </div>
          <button class="btn primary wide" type="button" id="start" style="margin-top:14px"${T?"":" disabled"}>${Be.play} Start adventure</button>
          <p class="sub" style="margin:10px 0 0;font-size:12px;color:var(--muted);line-height:1.5">The lobby saves this setup. Start adventure opens the world for your trainer.</p>
          <p id="start-status" role="status" style="margin:8px 0 0;font-size:13px;font-weight:700;color:var(--grass)"></p>
        `,c("#start")?.addEventListener("click",S)}function S(){const T=p();if(!T)return;const x={trainerId:T.id,name:Rs(T.name),look:T.look,mode:a,worldName:Rs(o,"Monster Island"),game:n?.id||null,savedAt:new Date().toISOString()};try{localStorage.setItem(Zh,JSON.stringify(x)),c("#start-status").textContent=`${x.mode==="creative"?"Creative":"Adventure"} saved for ${x.name}.`,i.toast("Solo setup saved.")}catch{i.toast("This browser blocked local storage.")}n?.id==="chess"?($t("chess","solo"),i.go("chess")):n?.id==="uno"?($t("uno","solo"),i.go("uno")):n?.id==="snakes"?($t("snakes","solo"),i.go("snakes")):n?.id==="monopoly"?($t("monopoly","solo"),i.go("monopoly")):n?.id==="horizon"?($t("horizon","solo"),i.go("horizon")):n?.id==="yugioh"||n?.id==="racing"?($t(n.id,"online"),i.toast(`${n.name} opens the multiplayer host/join screen.`),i.go(n.id)):(!n||n.id==="jesseworld")&&(Gr({shared:!1}),i.go("jesseworld"))}h.addEventListener("click",T=>{const x=T.target.closest("button[data-id]");x&&(r=x.dataset.id,i.setActiveTrainer(r),i.syncChrome(),y(),m())}),u.addEventListener("click",T=>{const x=T.target.closest("button[data-mode]");x&&(a=x.dataset.mode,g(),m())}),f.addEventListener("input",()=>{o=f.value;const T=d.querySelectorAll(".mini-stat b")[1];T&&(T.textContent=o.trim()||"Monster Island")}),y(),g(),m()}}}function s1(i){const e=i.active(),t=$n(),n=t?Hs(t.gameId):null,s=["chess","uno","snakes","monopoly","yugioh","racing","horizon"],r=!n||n.id==="jesseworld",a=n&&s.includes(n.id)?n.id:null;let o=!1;const l=n?`${n.name} room`:e?`${e.name}'s room`:"Trainer room";let c=null,h=null,u=null,d=null;return{html:`
      ${si("play")}
      <header class="screen-head">
        <span class="kicker">${Be.online} Multiplayer</span>
        <h1>Multiplayer lobby</h1>
        <p class="lead">${n?`Room for ${i.esc(n.name)}. `:""}Join an active game table, or open a room for your friends with a room code. Every room holds up to eight trainers.${r?" When the host starts, everyone enters the shared JesseWorld.":""}</p>
      </header>

      ${e?`
      <div class="online-grid">
        <section class="panel">
          <div class="panel-head">
            <div><h2>Active games</h2><p class="sub">Live tables on the JesseWorld game server. Tap Join to go in.</p></div>
            <button class="btn small ghost" type="button" id="refresh">${Be.refresh} Refresh</button>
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
          <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
        </div>
      </section>`}
    `,mount(f){if(!e)return;const p=_=>f.querySelector(_),y=p("#active-zone"),g=p("#room-zone"),m=p("#side"),S=p("#msg"),T=p("#notice"),x=p("#conn-dot"),b=p("#conn-text");c=Gf({onChange:E}),c.connect(e);function E(_){x.className="dot-live "+(_.status==="online"?"on":_.status==="connecting"?"":"off"),b.textContent=_.status==="online"?"Game server connected":_.status==="connecting"?"Connecting to the game server…":"Game server offline",T.hidden=_.status!=="offline",S.textContent=_.error||_.message||"",S.style.color=_.error?"var(--red-dark)":"var(--ink-soft)",M(_),w(_),v(_),_.started&&_.game&&!o&&(r?(o=!0,Gr({shared:!0,roomId:_.game.id,roomName:_.game.name}),i.toast("Starting the shared world…"),i.go("jesseworld")):a&&(o=!0,$t(a,"online"),i.go(a)))}function M(_){const A=_.live||{uno:null,snakes:null,monopoly:null,yugioh:null,racing:[],horizon:[]},P=`${_.status}|${JSON.stringify(A)}`;if(P===d)return;d=P;const L=[],F=A.uno;if(F&&F.count>0){const R=F.count>=2,G=!F.started&&!R;L.push({key:"uno",name:"Pokémon UNO",small:`${F.names.join(", ")} · ${F.result?"Round over":F.started?"In play":R?"Table full":"Waiting for a second trainer"}`,badge:`${F.count}/2`,join:G,disabledLabel:F.started||F.result?"In play":"Full"})}const D=A.snakes;if(D&&D.count>0){const R=D.count>=2,G=!D.started&&!R;L.push({key:"snakes",name:"Pokémon Snakes and Ladders",small:`${D.names.join(", ")} · ${D.result?D.result:D.started?"In play":R?"Table full":"Waiting for a second trainer"}`,badge:`${D.count}/2`,join:G,disabledLabel:D.started||D.result?"In play":"Full"})}const O=A.monopoly;if(O&&O.count>0){const R=O.count>=8,G=!O.started&&!R;L.push({key:"monopoly",name:"Monopoly · Harbour City",small:`${O.names.join(", ")} · ${O.result?"Round over":O.started?"In play":`${O.count}/8 at the table`}`,badge:`${O.count}/8`,join:G,disabledLabel:O.started||O.result?"In play":"Full"})}const B=A.yugioh;if(B&&B.count>0){const R=B.count>=2,G=!B.started&&!R;L.push({key:"yugioh",name:"Yu-Gi-Oh!",small:`${B.names.join(", ")} · ${B.result?"Duel over":B.started?"In play":R?"Table full":"Waiting for a second duelist"}`,badge:`${B.count}/2`,join:G,disabledLabel:B.started||B.result?"In play":"Full"})}for(const R of A.racing||[])L.push({key:"racing",room:R.code,name:"Racing · Race Island",small:`${R.name||"Host"} is waiting · Room ${String(R.code).toUpperCase()}`,badge:"1/2 racers",join:!0});for(const R of A.horizon||[])L.push({key:"horizon",room:R.room,name:"Pokémon Horizon",small:`${(R.names||[]).join(", ")||"Open room"} · Room ${String(R.room).toUpperCase()}`,badge:`${R.count} trainer${R.count===1?"":"s"}`,join:!0});L.push({key:"chess",name:"Chess",small:"Poké Ball chess board · first trainer is White, second is Black",badge:"2 seats",join:!0}),L.push({key:"jesseworld",name:"JesseWorld",small:"Shared open world · sail, build and battle together",badge:"Shared world",join:!0,action:"Enter"}),y.innerHTML=L.map(R=>`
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
          </div>`).join(""),y.querySelectorAll("button[data-live]").forEach(R=>{R.addEventListener("click",()=>{if(R.disabled)return;const G=R.dataset.live;if(G==="horizon"){const Q=R.dataset.room;if(Q)try{localStorage.setItem("horizon-room",Q)}catch{}$t("horizon","online"),i.go("horizon");return}if(G==="jesseworld"){$t("jesseworld","online"),Gr({shared:!0,roomName:"JesseWorld room"}),i.go("jesseworld");return}if(G==="racing"){const Q=R.dataset.room;try{sessionStorage.setItem("jesse-racing-intent-v1",Q?`join:${Q}`:"auto")}catch{}$t("racing","online"),i.go("racing");return}$t(G,"online"),i.go(G)})})}function w(_){const A=[_.rooms,_.game?.id||"",_.roomList.map(P=>`${P.id}:${P.players}`).join(","),_.status].join("|");if(A!==u){if(u=A,_.rooms==="loading"){g.innerHTML='<div class="empty-state">Looking for open rooms…</div>';return}if(_.rooms==="error"||_.status==="offline"){g.innerHTML='<div class="empty-state">The room list is not reachable. Start the game server, then press Refresh.</div>';return}if(!_.roomList.length){g.innerHTML='<div class="empty-state">No open rooms yet. Create one below and share the room code.</div>';return}g.innerHTML=_.roomList.map(P=>{const L=P.id===_.game?.id,F=P.players>=P.max;return`
            <div class="room${L?" mine":""}">
              <div>
                <b>${i.esc(P.name)}</b>
                <small>Host ${i.esc(P.host)} · ${i.esc((P.playerNames||[]).join(", "))||"No trainers listed"}</small>
              </div>
              <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
                <span class="players-count">${P.players}/${P.max}</span>
                <button class="btn small ${L?"grass":"blue"}" type="button" data-room="${P.id}"${F&&!L?" disabled":""}>
                  ${L?"In room":"Join"}
                </button>
              </div>
            </div>`}).join(""),g.querySelectorAll("button[data-room]").forEach(P=>{P.addEventListener("click",()=>{P.disabled||(c.join(P.dataset.room),i.toast("Joining room…"))})})}}function v(_){const A=_.game?`${_.game.id}:${_.role}`:"forms";if(A===h)return;if(h=A,!_.game){m.innerHTML=`
            <div class="panel-head"><div><h2>Create a room</h2><p class="sub">You become the host.</p></div></div>
            <label class="field">
              <span>Room name</span>
              <input id="host-name" type="text" maxlength="40" value="${i.esc(l)}" />
            </label>
            <button class="btn red wide" type="button" id="host">${Be.plus} Open room</button>
            <div class="divider" style="margin:18px 0"></div>
            <div class="panel-head"><div><h2>Join with a code</h2><p class="sub">Ask the host for the room code.</p></div></div>
            <label class="field">
              <span>Room code</span>
              <input id="join-code" type="text" maxlength="64" placeholder="Paste the room code" autocomplete="off" spellcheck="false" />
            </label>
            <button class="btn blue wide" type="button" id="join">${Be.arrow} Join room</button>
          `,m.querySelector("#host").addEventListener("click",()=>{const D=m.querySelector("#host-name").value.trim();c.host(D||l),i.toast("Opening room…")}),m.querySelector("#join").addEventListener("click",()=>{const D=m.querySelector("#join-code").value.trim();if(D.length<8){i.toast("Paste the full room code.");return}c.join(D),i.toast("Joining room…")});return}const P=_.game,L=P.playerNames||[],F=Array.from({length:P.max||8},(D,O)=>L[O]||null);m.innerHTML=`
          <div class="room-card">
            <div class="panel-head" style="margin-bottom:8px">
              <div>
                <h2 style="font-size:20px">${i.esc(P.name)}</h2>
                <p class="sub">Host ${i.esc(P.host)} · you are the ${_.role==="host"?"host":"guest"}</p>
              </div>
            </div>
            <p class="label" style="margin:0 0 6px">Room code</p>
            <button class="room-code" type="button" id="copy-code" title="Copy the room code">${Be.copy} ${i.esc(P.id)}</button>
            <div class="slot-grid">
              ${F.map((D,O)=>D?`<div class="slot filled${O===0?" host":""}"><span class="slot-initials">${i.esc(Wi(D))}</span><span class="slot-name">${i.esc(D)}</span></div>`:'<div class="slot" aria-label="Empty seat">+</div>').join("")}
            </div>
            ${_.started?r?'<p class="sub" style="font-size:13px">The room has started. Opening the shared JesseWorld…</p>':`<p class="sub" style="font-size:13px">The game has started. Opening ${a?i.esc(Hs(a)?.name||"the game"):"the game"}…</p>`:`<button class="btn primary wide" type="button" id="start"${_.role==="host"?"":" disabled"}>${Be.play} ${_.role==="host"?r?"Start shared world":"Start game":"Waiting for the host"}</button>`}
            <button class="btn ghost wide" type="button" id="leave" style="margin-top:8px">Leave room</button>
          </div>
        `,m.querySelector("#copy-code").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(P.id),i.toast("Room code copied.")}catch{i.toast("Copy failed. Select the code and copy it by hand.")}}),m.querySelector("#start")?.addEventListener("click",()=>c.start()),m.querySelector("#leave").addEventListener("click",()=>{c.leave(),i.toast("You left the room.")})}f.querySelector("#refresh").addEventListener("click",()=>{u=null,d=null,c.state.status!=="online"&&c.retry(),c.refreshRooms(),c.probe?.()}),E(c.state)},destroy(){c?.disconnect(),c=null}}}function r1(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function a1(i,e,t,n,s){const r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function o1(...i){const[e,...t]=i;let n=e;for(const s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function l1(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function c1(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Gs(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Gs.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}c1(Gs,Error);function vl(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Gs.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(t){var o=this.location.end,l=vl("",r.line.toString().length," "),c=t[s.line-1],h=s.line===o.line?o.column:c.length+1,u=h-s.column||1;e+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+vl("",s.column-1," ")+vl("",u,"^")}else e+=`
 at `+a}return e};Gs.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function a(c){return t[c.type](c)}function o(c){var h=c.map(a),u,d;if(h.sort(),h.length>0){for(u=1,d=1;u<h.length;u++)h[u-1]!==h[u]&&(h[d]=h[u],d++);h.length=d}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(i)+" but "+l(e)+" found."};function u1(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:Zr},r=Zr,a="[",o='"',l="]",c=".",h="O-O-O",u="O-O",d="0-0-0",f="0-0",p="$",y="{",g="}",m=";",S="(",T=")",x="1-0",b="0-1",E="1/2-1/2",M="*",w=/^[a-zA-Z]/,v=/^[^"]/,_=/^[0-9]/,A=/^[.]/,P=/^[a-zA-Z1-8\-=]/,L=/^[+#]/,F=/^[!?]/,D=/^[^}]/,O=/^[^\r\n]/,B=/^[ \t\r\n]/,R=Vt("tag pair"),G=Ct("[",!1),Q=Ct('"',!1),N=Ct("]",!1),K=Vt("tag name"),de=Zt([["a","z"],["A","Z"]],!1,!1),Le=Vt("tag value"),Ne=Zt(['"'],!0,!1),ne=Vt("move number"),he=Zt([["0","9"]],!1,!1),Pe=Ct(".",!1),Ae=Zt(["."],!1,!1),xe=Vt("standard algebraic notation"),fe=Ct("O-O-O",!1),ze=Ct("O-O",!1),k=Ct("0-0-0",!1),ie=Ct("0-0",!1),oe=Zt([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),le=Zt(["+","#"],!1,!1),ce=Vt("suffix annotation"),Se=Zt(["!","?"],!1,!1),ge=Vt("NAG"),we=Ct("$",!1),Ke=Vt("brace comment"),Je=Ct("{",!1),U=Zt(["}"],!0,!1),C=Ct("}",!1),$=Vt("rest of line comment"),Z=Ct(";",!1),pe=Zt(["\r",`
`],!0,!1),J=Vt("variation"),De=Ct("(",!1),Te=Ct(")",!1),Ge=Vt("game termination marker"),q=Ct("1-0",!1),V=Ct("0-1",!1),ue=Ct("1/2-1/2",!1),Ce=Ct("*",!1),Fe=Vt("whitespace"),X=Zt([" ","	","\r",`
`],!1,!1),Me=function(W,te){return l1(W,te)},H=function(W){return Object.fromEntries(W)},ye=function(W,te){return[W,te]},Re=function(W,te){return{root:W,marker:te}},Ve=function(W,te){return o1(r1(W),...te.flat())},be=function(W,te,ee,ve,Ue){return a1(W,te,ee,ve,Ue)},me=function(W){return W},$e=function(W){return W.replace(/[\r\n]+/g," ")},it=function(W){return W.trim()},xt=function(W){return W},ft=function(W,te){return{result:W,comment:te}},se=e.peg$currPos|0,Gt=[{line:1,column:1}],sn=se,pn=e.peg$maxFailExpected||[],Ie=e.peg$silentFails|0,ri;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function Ct(W,te){return{type:"literal",text:W,ignoreCase:te}}function Zt(W,te,ee){return{type:"class",parts:W,inverted:te,ignoreCase:ee}}function Jr(){return{type:"end"}}function Vt(W){return{type:"other",description:W}}function js(W){var te=Gt[W],ee;if(te)return te;if(W>=Gt.length)ee=Gt.length-1;else for(ee=W;!Gt[--ee];);for(te=Gt[ee],te={line:te.line,column:te.column};ee<W;)i.charCodeAt(ee)===10?(te.line++,te.column=1):te.column++,ee++;return Gt[W]=te,te}function Ys(W,te,ee){var ve=js(W),Ue=js(te),Xe={source:n,start:{offset:W,line:ve.line,column:ve.column},end:{offset:te,line:Ue.line,column:Ue.column}};return Xe}function je(W){se<sn||(se>sn&&(sn=se,pn=[]),pn.push(W))}function wo(W,te,ee){return new Gs(Gs.buildMessage(W,te),W,te,ee)}function Zr(){var W,te,ee;return W=se,te=To(),ee=j(),W=Me(te,ee),W}function To(){var W,te,ee;for(W=se,te=[],ee=Qr();ee!==t;)te.push(ee),ee=Qr();return ee=rt(),W=H(te),W}function Qr(){var W,te,ee,ve,Ue,Xe,Rt;return Ie++,W=se,rt(),i.charCodeAt(se)===91?(te=a,se++):(te=t,Ie===0&&je(G)),te!==t?(rt(),ee=Ao(),ee!==t?(rt(),i.charCodeAt(se)===34?(ve=o,se++):(ve=t,Ie===0&&je(Q)),ve!==t?(Ue=I(),i.charCodeAt(se)===34?(Xe=o,se++):(Xe=t,Ie===0&&je(Q)),Xe!==t?(rt(),i.charCodeAt(se)===93?(Rt=l,se++):(Rt=t,Ie===0&&je(N)),Rt!==t?W=ye(ee,Ue):(se=W,W=t)):(se=W,W=t)):(se=W,W=t)):(se=W,W=t)):(se=W,W=t),Ie--,W===t&&Ie===0&&je(R),W}function Ao(){var W,te,ee;if(Ie++,W=se,te=[],ee=i.charAt(se),w.test(ee)?se++:(ee=t,Ie===0&&je(de)),ee!==t)for(;ee!==t;)te.push(ee),ee=i.charAt(se),w.test(ee)?se++:(ee=t,Ie===0&&je(de));else te=t;return te!==t?W=i.substring(W,se):W=te,Ie--,W===t&&(te=t,Ie===0&&je(K)),W}function I(){var W,te,ee;for(Ie++,W=se,te=[],ee=i.charAt(se),v.test(ee)?se++:(ee=t,Ie===0&&je(Ne));ee!==t;)te.push(ee),ee=i.charAt(se),v.test(ee)?se++:(ee=t,Ie===0&&je(Ne));return W=i.substring(W,se),Ie--,te=t,Ie===0&&je(Le),W}function j(){var W,te,ee;return W=se,te=re(),rt(),ee=ut(),ee===t&&(ee=null),rt(),W=Re(te,ee),W}function re(){var W,te,ee,ve;for(W=se,te=He(),te===t&&(te=null),ee=[],ve=ae();ve!==t;)ee.push(ve),ve=ae();return W=Ve(te,ee),W}function ae(){var W,te,ee,ve,Ue,Xe,Rt,Mn;if(W=se,rt(),Y(),rt(),te=Ee(),te!==t){for(ee=ke(),ee===t&&(ee=null),ve=[],Ue=We();Ue!==t;)ve.push(Ue),Ue=We();for(Ue=rt(),Xe=He(),Xe===t&&(Xe=null),Rt=[],Mn=Ye();Mn!==t;)Rt.push(Mn),Mn=Ye();W=be(te,ee,ve,Xe,Rt)}else se=W,W=t;return W}function Y(){var W,te,ee,ve,Ue,Xe;for(Ie++,W=se,te=[],ee=i.charAt(se),_.test(ee)?se++:(ee=t,Ie===0&&je(he));ee!==t;)te.push(ee),ee=i.charAt(se),_.test(ee)?se++:(ee=t,Ie===0&&je(he));if(i.charCodeAt(se)===46?(ee=c,se++):(ee=t,Ie===0&&je(Pe)),ee!==t){for(ve=rt(),Ue=[],Xe=i.charAt(se),A.test(Xe)?se++:(Xe=t,Ie===0&&je(Ae));Xe!==t;)Ue.push(Xe),Xe=i.charAt(se),A.test(Xe)?se++:(Xe=t,Ie===0&&je(Ae));te=[te,ee,ve,Ue],W=te}else se=W,W=t;return Ie--,W===t&&(te=t,Ie===0&&je(ne)),W}function Ee(){var W,te,ee,ve,Ue,Xe;if(Ie++,W=se,te=se,i.substr(se,5)===h?(ee=h,se+=5):(ee=t,Ie===0&&je(fe)),ee===t&&(i.substr(se,3)===u?(ee=u,se+=3):(ee=t,Ie===0&&je(ze)),ee===t&&(i.substr(se,5)===d?(ee=d,se+=5):(ee=t,Ie===0&&je(k)),ee===t&&(i.substr(se,3)===f?(ee=f,se+=3):(ee=t,Ie===0&&je(ie)),ee===t))))if(ee=se,ve=i.charAt(se),w.test(ve)?se++:(ve=t,Ie===0&&je(de)),ve!==t){if(Ue=[],Xe=i.charAt(se),P.test(Xe)?se++:(Xe=t,Ie===0&&je(oe)),Xe!==t)for(;Xe!==t;)Ue.push(Xe),Xe=i.charAt(se),P.test(Xe)?se++:(Xe=t,Ie===0&&je(oe));else Ue=t;Ue!==t?(ve=[ve,Ue],ee=ve):(se=ee,ee=t)}else se=ee,ee=t;return ee!==t?(ve=i.charAt(se),L.test(ve)?se++:(ve=t,Ie===0&&je(le)),ve===t&&(ve=null),ee=[ee,ve],te=ee):(se=te,te=t),te!==t?W=i.substring(W,se):W=te,Ie--,W===t&&(te=t,Ie===0&&je(xe)),W}function ke(){var W,te,ee;for(Ie++,W=se,te=[],ee=i.charAt(se),F.test(ee)?se++:(ee=t,Ie===0&&je(Se));ee!==t;)te.push(ee),te.length>=2?ee=t:(ee=i.charAt(se),F.test(ee)?se++:(ee=t,Ie===0&&je(Se)));return te.length<1?(se=W,W=t):W=te,Ie--,W===t&&(te=t,Ie===0&&je(ce)),W}function We(){var W,te,ee,ve,Ue;if(Ie++,W=se,rt(),i.charCodeAt(se)===36?(te=p,se++):(te=t,Ie===0&&je(we)),te!==t){if(ee=se,ve=[],Ue=i.charAt(se),_.test(Ue)?se++:(Ue=t,Ie===0&&je(he)),Ue!==t)for(;Ue!==t;)ve.push(Ue),Ue=i.charAt(se),_.test(Ue)?se++:(Ue=t,Ie===0&&je(he));else ve=t;ve!==t?ee=i.substring(ee,se):ee=ve,ee!==t?W=me(ee):(se=W,W=t)}else se=W,W=t;return Ie--,W===t&&Ie===0&&je(ge),W}function He(){var W;return W=Ze(),W===t&&(W=Qe()),W}function Ze(){var W,te,ee,ve,Ue;if(Ie++,W=se,i.charCodeAt(se)===123?(te=y,se++):(te=t,Ie===0&&je(Je)),te!==t){for(ee=se,ve=[],Ue=i.charAt(se),D.test(Ue)?se++:(Ue=t,Ie===0&&je(U));Ue!==t;)ve.push(Ue),Ue=i.charAt(se),D.test(Ue)?se++:(Ue=t,Ie===0&&je(U));ee=i.substring(ee,se),i.charCodeAt(se)===125?(ve=g,se++):(ve=t,Ie===0&&je(C)),ve!==t?W=$e(ee):(se=W,W=t)}else se=W,W=t;return Ie--,W===t&&(te=t,Ie===0&&je(Ke)),W}function Qe(){var W,te,ee,ve,Ue;if(Ie++,W=se,i.charCodeAt(se)===59?(te=m,se++):(te=t,Ie===0&&je(Z)),te!==t){for(ee=se,ve=[],Ue=i.charAt(se),O.test(Ue)?se++:(Ue=t,Ie===0&&je(pe));Ue!==t;)ve.push(Ue),Ue=i.charAt(se),O.test(Ue)?se++:(Ue=t,Ie===0&&je(pe));ee=i.substring(ee,se),W=it(ee)}else se=W,W=t;return Ie--,W===t&&(te=t,Ie===0&&je($)),W}function Ye(){var W,te,ee,ve;return Ie++,W=se,rt(),i.charCodeAt(se)===40?(te=S,se++):(te=t,Ie===0&&je(De)),te!==t?(ee=re(),ee!==t?(rt(),i.charCodeAt(se)===41?(ve=T,se++):(ve=t,Ie===0&&je(Te)),ve!==t?W=xt(ee):(se=W,W=t)):(se=W,W=t)):(se=W,W=t),Ie--,W===t&&Ie===0&&je(J),W}function ut(){var W,te,ee;return Ie++,W=se,i.substr(se,3)===x?(te=x,se+=3):(te=t,Ie===0&&je(q)),te===t&&(i.substr(se,3)===b?(te=b,se+=3):(te=t,Ie===0&&je(V)),te===t&&(i.substr(se,7)===E?(te=E,se+=7):(te=t,Ie===0&&je(ue)),te===t&&(i.charCodeAt(se)===42?(te=M,se++):(te=t,Ie===0&&je(Ce))))),te!==t?(rt(),ee=He(),ee===t&&(ee=null),W=ft(te,ee)):(se=W,W=t),Ie--,W===t&&(te=t,Ie===0&&je(Ge)),W}function rt(){var W,te;for(Ie++,W=[],te=i.charAt(se),B.test(te)?se++:(te=t,Ie===0&&je(X));te!==t;)W.push(te),te=i.charAt(se),B.test(te)?se++:(te=t,Ie===0&&je(X));return Ie--,te=t,Ie===0&&je(Fe),W}if(ri=r(),e.peg$library)return{peg$result:ri,peg$currPos:se,peg$FAILED:t,peg$maxFailExpected:pn,peg$maxFailPos:sn};if(ri!==t&&se===i.length)return ri;throw ri!==t&&se<i.length&&je(Jr()),wo(pn,sn<i.length?i.charAt(sn):null,sn<i.length?Ys(sn,sn+1):Ys(sn,sn))}const Ya=0xffffffffffffffffn;function _l(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Qh(i,e){return i*e&Ya}function h1(i){return function(){let e=BigInt(i&Ya),t=BigInt(i>>64n&Ya);const n=Qh(_l(Qh(e,5n),7n),9n);return t^=e,e=(_l(e,24n)^t^t<<16n)&Ya,t=_l(t,37n),i=t<<64n|e,n}}const bo=h1(0xa187eb39cdcaed8f31c4b365b102e01en),d1=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>bo()))),f1=Array.from({length:8},()=>bo()),p1=Array.from({length:16},()=>bo()),yl=bo(),Yt="w",dn="b",Nt="p",Oc="n",Ka="b",pr="r",mi="q",Ut="k",xl="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class ka{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){const{color:n,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=t,h=zt(r),u=zt(a);this.color=n,this.piece=s,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const d in nt)nt[d]&o&&(this.flags+=Ni[d]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Ni.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Ni.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Ni.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Ni.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Ni.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Ni.BIG_PAWN)>-1}}const Wt=-1,Ni={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},nt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},kc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},m1={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},g1={...kc,...m1},tt={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},bl={b:[16,32,17,15],w:[-16,-32,-17,-15]},ed={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},v1=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],_1=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],y1={p:1,n:2,b:4,r:8,q:16,k:32},x1="pnbrqkPNBRQK",td=[Oc,Ka,pr,mi],b1=7,S1=6,M1=1,E1=0,Fa={[Ut]:nt.KSIDE_CASTLE,[mi]:nt.QSIDE_CASTLE},fi={w:[{square:tt.a1,flag:nt.QSIDE_CASTLE},{square:tt.h1,flag:nt.KSIDE_CASTLE}],b:[{square:tt.a8,flag:nt.QSIDE_CASTLE},{square:tt.h8,flag:nt.KSIDE_CASTLE}]},w1={b:M1,w:S1},Sl="--";function Gi(i){return i>>4}function Vr(i){return i&15}function Vf(i){return"0123456789".indexOf(i)!==-1}function zt(i){const e=Vr(i),t=Gi(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function ur(i){return i===Yt?dn:Yt}function T1(i){const e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(Vf(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:a,regex:o}of r){if(!o.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function A1(i,e){const t=i.from,n=i.to,s=i.piece;let r=0,a=0,o=0;for(let l=0,c=e.length;l<c;l++){const h=e[l].from,u=e[l].to,d=e[l].piece;s===d&&t!==h&&n===u&&(r++,Gi(t)===Gi(h)&&a++,Vr(t)===Vr(h)&&o++)}return r>0?a>0&&o>0?zt(t):o>0?zt(t).charAt(1):zt(t).charAt(0):""}function pi(i,e,t,n,s,r=void 0,a=nt.NORMAL){const o=Gi(n);if(s===Nt&&(o===b1||o===E1))for(let l=0;l<td.length;l++){const c=td[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:a|nt.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:a})}function nd(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Nt:(e=e.toLowerCase(),e==="o"?Ut:e)}function Ml(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class El{_board=new Array(128);_turn=Yt;_header={};_kings={w:Wt,b:Wt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=xl,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Wt,b:Wt},this._turn=Yt,this._castling={w:0,b:0},this._epSquare=Wt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...g1},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){const o=["-","-","0","1"];e=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){const{ok:o,error:l}=T1(e);if(!o)throw new Error(l)}const r=s[0];let a=0;this.clear({preserveHeaders:n});for(let o=0;o<r.length;o++){const l=r.charAt(o);if(l==="/")a+=8;else if(Vf(l))a+=parseInt(l,10);else{const c=l<"a"?Yt:dn;this._put({type:l.toLowerCase(),color:c},zt(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=nt.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=nt.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=nt.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=nt.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Wt:tt[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let a=tt.a8;a<=tt.h1;a++){if(this._board[a]){t>0&&(n+=t,t=0);const{color:o,type:l}=this._board[a];n+=o===Yt?l.toUpperCase():l.toLowerCase()}else t++;a+1&136&&(t>0&&(n+=t),a!==tt.h1&&(n+="/"),t=0,a+=8)}let s="";this._castling[Yt]&nt.KSIDE_CASTLE&&(s+="K"),this._castling[Yt]&nt.QSIDE_CASTLE&&(s+="Q"),this._castling[dn]&nt.KSIDE_CASTLE&&(s+="k"),this._castling[dn]&nt.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Wt)if(e)r=zt(this._epSquare);else{const a=this._epSquare+(this._turn===Yt?16:-16),o=[a+1,a-1];for(const l of o){if(l&136)continue;const c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Nt){this._makeMove({color:c,from:l,to:this._epSquare,piece:Nt,captured:Nt,flags:nt.EP_CAPTURE});const h=!this._isKingAttacked(c);if(this._undoMove(),h){r=zt(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return d1[s][r][e]}_epKey(){return this._epSquare===Wt?0n:f1[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return p1[e]}_computeHash(){let e=0n;for(let t=tt.a8;t<=tt.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=yl),e}_updateSetup(e){this._history.length>0||(e!==xl?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(xl)}get(e){return this._board[tt[e]]}findPiece(e){const t=[];for(let n=tt.a8;n<=tt.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(zt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(x1.indexOf(e.toLowerCase())===-1||!(n in tt))return!1;const s=tt[n];if(e==Ut&&!(this._kings[t]==Wt||this._kings[t]==s))return!1;const r=this._board[s];return r&&r.type===Ut&&(this._kings[r.color]=Wt),this._set(s,{type:e,color:t}),e===Ut&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(tt[e]),t&&t.type===Ut&&(this._kings[t.color]=Wt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const e=this._board[tt.e1]?.type===Ut&&this._board[tt.e1]?.color===Yt,t=this._board[tt.e8]?.type===Ut&&this._board[tt.e8]?.color===dn;(!e||this._board[tt.a1]?.type!==pr||this._board[tt.a1]?.color!==Yt)&&(this._castling.w&=-65),(!e||this._board[tt.h1]?.type!==pr||this._board[tt.h1]?.color!==Yt)&&(this._castling.w&=-33),(!t||this._board[tt.a8]?.type!==pr||this._board[tt.a8]?.color!==dn)&&(this._castling.b&=-65),(!t||this._board[tt.h8]?.type!==pr||this._board[tt.h8]?.color!==dn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Wt)return;const e=this._epSquare+(this._turn===Yt?-16:16),t=this._epSquare+(this._turn===Yt?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==ur(this._turn)||this._board[t]?.type!==Nt){this._hash^=this._epKey(),this._epSquare=Wt;return}const s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Nt;n.some(s)||(this._hash^=this._epKey(),this._epSquare=Wt)}_attacked(e,t,n){const s=[];for(let r=tt.a8;r<=tt.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const a=this._board[r],o=r-t;if(o===0)continue;const l=o+119;if(v1[l]&y1[a.type]){if(a.type===Nt){if(o>0&&a.color===Yt||o<=0&&a.color===dn)if(n)s.push(zt(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(n){s.push(zt(r));continue}else return!0;const c=_1[l];let h=r+c,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(n){s.push(zt(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,tt[e],!0):this._attacked(this._turn,tt[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(ur(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,tt[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,s=0;for(let r=tt.a8;r<=tt.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}const a=this._board[r];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===Ka&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[Ka]===1||e[Oc]===1))return!0;if(n===e[Ka]+2){let r=0;const a=t.length;for(let o=0;o<a;o++)r+=t[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const s=this._moves({square:t,piece:n});return e?s.map(r=>new ka(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){const s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),a=[],o=this._turn,l=ur(o);let c=tt.a8,h=tt.h1,u=!1;if(s)if(s in tt)c=h=tt[s],u=!0;else return[];for(let f=c;f<=h;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;const{type:p}=this._board[f];let y;if(p===Nt){if(r&&r!==p)continue;y=f+bl[o][0],this._board[y]||(pi(a,o,f,y,Nt),y=f+bl[o][1],w1[o]===Gi(f)&&!this._board[y]&&pi(a,o,f,y,Nt,void 0,nt.BIG_PAWN));for(let g=2;g<4;g++)y=f+bl[o][g],!(y&136)&&(this._board[y]?.color===l?pi(a,o,f,y,Nt,this._board[y].type,nt.CAPTURE):y===this._epSquare&&pi(a,o,f,y,Nt,Nt,nt.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let g=0,m=ed[p].length;g<m;g++){const S=ed[p][g];for(y=f;y+=S,!(y&136);){if(!this._board[y])pi(a,o,f,y,p);else{if(this._board[y].color===o)break;pi(a,o,f,y,p,this._board[y].type,nt.CAPTURE);break}if(p===Oc||p===Ut)break}}}}if((r===void 0||r===Ut)&&(!u||h===this._kings[o])){if(this._castling[o]&nt.KSIDE_CASTLE){const f=this._kings[o],p=f+2;!this._board[f+1]&&!this._board[p]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f+1)&&!this._attacked(l,p)&&pi(a,o,this._kings[o],p,Ut,void 0,nt.KSIDE_CASTLE)}if(this._castling[o]&nt.QSIDE_CASTLE){const f=this._kings[o],p=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f-1)&&!this._attacked(l,p)&&pi(a,o,this._kings[o],p,Ut,void 0,nt.QSIDE_CASTLE)}}if(!e||this._kings[o]===-1)return a;const d=[];for(let f=0,p=a.length;f<p;f++)this._makeMove(a[f]),this._isKingAttacked(o)||d.push(a[f]),this._undoMove();return d}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Sl,t);else if(typeof e=="object"){const r=this._moves();for(let a=0,o=r.length;a<o;a++)if(e.from===zt(r[a].from)&&e.to===zt(r[a].to)&&(!("promotion"in r[a])||e.promotion===r[a].promotion)){n=r[a];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&nt.NULL_MOVE)throw new Error("Null move not allowed when in check");const s=new ka(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){const t=this._turn,n=ur(t);if(this._push(e),e.flags&nt.NULL_MOVE){t===dn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Wt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&nt.EP_CAPTURE&&(this._turn===dn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Ut){if(this._kings[t]=e.to,e.flags&nt.KSIDE_CASTLE){const s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&nt.QSIDE_CASTLE){const s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=fi[t].length;s<r;s++)if(e.from===fi[t][s].square&&this._castling[t]&fi[t][s].flag){this._castling[t]^=fi[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=fi[n].length;s<r;s++)if(e.to===fi[n][s].square&&this._castling[n]&fi[n][s].flag){this._castling[n]^=fi[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&nt.BIG_PAWN){let s;t===dn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Nt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Nt&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Wt}else this._epSquare=Wt;e.piece===Nt?this._halfMoves=0:e.flags&(nt.CAPTURE|nt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===dn&&this._moveNumber++,this._turn=n,this._hash^=yl}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new ka(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=yl;const n=this._turn,s=ur(n);if(t.flags&nt.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&nt.EP_CAPTURE){let r;n===dn?r=t.to-16:r=t.to+16,this._set(r,{type:Nt,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(nt.KSIDE_CASTLE|nt.QSIDE_CASTLE)){let r,a;t.flags&nt.KSIDE_CASTLE?(r=t.to+1,a=t.to-1):(r=t.to-2,a=t.to+1),this._movePiece(a,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let s=!1;for(const d in this._header)this._header[d]&&n.push(`[${d} "${this._header[d]}"]`+e),s=!0;s&&this._history.length&&n.push(e);const r=d=>{const f=this._comments[this.fen()];if(typeof f<"u"){const p=d.length>0?" ":"";d=`${d}${p}{${f}}`}return d},a=[];for(;this._history.length>0;)a.push(this._undoMove());const o=[];let l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);const d=a.pop();if(!d)break;if(!this._history.length&&d.color==="b"){const f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else d.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(d,this._moves({legal:!0})),this._makeMove(d)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),t===0)return n.join("")+o.join(" ");const c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(d,f){for(const p of f.split(" "))if(p){if(d+p.length>t){for(;c();)d--;n.push(e),d=0}n.push(p),d+=p.length,n.push(" "),d++}return c()&&d--,d};let u=0;for(let d=0;d<o.length;d++){if(u+o[d].length>t&&o[d].includes("{")){u=h(u,o[d]);continue}u+o[d].length>t&&d!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):d!==0&&(n.push(" "),u++),n.push(o[d]),u+=o[d].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??kc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=kc[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const s=u1(e);this.reset();const r=s.headers;let a="";for(const c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){const c=this._moveFromSan(o.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}const l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&nt.KSIDE_CASTLE)n="O-O";else if(e.flags&nt.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&nt.NULL_MOVE)return Sl;if(e.piece!==Nt){const s=A1(e,t);n+=e.piece.toUpperCase()+s}e.flags&(nt.CAPTURE|nt.EP_CAPTURE)&&(e.piece===Nt&&(n+=zt(e.from)[0]),n+="x"),n+=zt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Ml(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Sl)return{color:this._turn,from:0,to:0,piece:"k",flags:nt.NULL_MOVE};let s=nd(n),r=this._moves({legal:!0,piece:s});for(let d=0,f=r.length;d<f;d++)if(n===Ml(this._moveToSan(r[d],r)))return r[d];if(t)return null;let a,o,l,c,h,u=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(u=!0)):(o=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(u=!0))),s=nd(n),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let d=0,f=r.length;d<f;d++)if(l){if((!a||a.toLowerCase()==r[d].piece)&&tt[l]==r[d].from&&tt[c]==r[d].to&&(!h||h.toLowerCase()==r[d].promotion))return r[d];if(u){const p=zt(r[d].from);if((!a||a.toLowerCase()==r[d].piece)&&tt[c]==r[d].to&&(l==p[0]||l==p[1])&&(!h||h.toLowerCase()==r[d].promotion))return r[d]}}else if(n===Ml(this._moveToSan(r[d],r)).replace("x",""))return r[d];return null}ascii(){let e=`   +------------------------+
`;for(let t=tt.a8;t<=tt.h1;t++){if(Vr(t)===0&&(e+=" "+"87654321"[Gi(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===Yt?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const s=this._turn;for(let r=0,a=t.length;r<a;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=tt.a8;n<=tt.h1;n++)this._board[n]==null?t.push(null):t.push({square:zt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in tt){const t=tt[e];return(Gi(t)+Vr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const s=t.pop();if(!s)break;e?n.push(new ka(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const s of[Ut,mi])t[s]!==void 0&&(t[s]?this._castling[e]|=Fa[s]:this._castling[e]&=~Fa[s]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[Ut]===void 0||t[Ut]===n[Ut])&&(t[mi]===void 0||t[mi]===n[mi])}getCastlingRights(e){return{[Ut]:(this._castling[e]&Fa[Ut])!==0,[mi]:(this._castling[e]&Fa[mi])!==0}}moveNumber(){return this._moveNumber}}function C1({root:i,limbs:e,gear:t,color:n,explorer:s=!1}){if(!Object.keys(t).length)return()=>{};const r=new Set,a=new Map,o=b=>(r.add(b),b),l=o(new Mt(1,1,1)),c=o(new Lt(1,16,12)),h=o(new Et(1,1,1,12)),u=o(new On(1,1,6));function d(b,E=!1){const M=b+E;return a.has(M)||a.set(M,new st({color:b,roughness:E?.3:.8,metalness:E?.65:0})),a.get(M)}function f(b,E,M,w,v,_=!1){const A=new et(E,d(v,_));return A.position.set(...M),A.scale.set(...w),A.castShadow=A.receiveShadow=!0,b.add(A),A}const p=(b,E,M,w,v=!1)=>f(b,l,E,M,w,v);function y(b,E,M,w){const v=new vt;return v.name=E,v.userData.gearSlot=M,v.position.set(...w),b.add(v),v}const g="#d7b66d",m="#614733",S="#d9e5e9",T=t.weapon||t.tool;if(T){const b=T,E=b.replace(/^(wooden|stone|metal|crystal)-/,""),M=y(e[3],`Crafted ${b}`,t.weapon?"weapon":"tool",s?[.03,-.512,-.063]:[.07,-.43,-.1]),w=n(t.weapon?"weapon":"tool");M.rotation.set(s?-.1:-.5,0,s?-.06:-.18),(E==="sword"||b==="sword"||E==="dagger")&&(M.rotation.y=Math.PI/2,M.userData.gripBase=M.rotation.clone(),i.userData.weapon=M);const _=b.startsWith("metal-")||b==="sword",A=b.startsWith("wooden-"),P=b.startsWith("crystal-"),L=A?"#8c5f37":P?"#8fb6b0":_?"#6a7277":"#777875",F=A?"#8c5f37":P?"#a9f4e6":_?"#c5d1d4":"#989d9c";if(E==="sword"||b==="sword"){const D=new xr([[-.065,.12],[-.075,.72],[0,.91],[.075,.72],[.065,.12]].map(R=>new _e(...R)));D.closePath();const O=o(new ws(D,{depth:.035,bevelEnabled:!0,bevelThickness:.009,bevelSize:.009,bevelSegments:1,steps:1}));f(M,O,[0,0,-.018],[1,1,1],w,!0),p(M,[0,.44,-.029],[.018,.58,.012],S,!0);const B=p(M,[0,.105,0],[.32,.045,.075],g,!0);B.rotation.z=.06,f(M,h,[0,-.015,0],[.035,.19,.035],m);for(let R=0;R<5;R++)p(M,[0,-.085+R*.034,-.033],[.055,.012,.012],"#a48663");f(M,c,[0,-.13,0],[.055,.05,.045],g,!0)}else if(E==="bow"||b==="bow"){s&&M.position.add(new z(-.057,-.445,.003));for(const[D,O]of[[.76,-.26],[.14,.26]]){const B=p(M,[.1,D,0],[.055,.66,.06],F,!0);B.rotation.z=O}p(M,[.03,.45,0],[.075,.3,.08],w),p(M,[.03,.45,-.048],[.05,.17,.02],m),p(M,[.185,.45,0],[.012,1.24,.012],S);for(const D of[1.06,-.16])f(M,c,[.185,D,0],[.026,.026,.018],g,!0)}else if(E==="lantern"||b==="lantern"){const D=p(M,[0,.52,0],[.16,.34,.16],w);D.material=d(w),D.material.emissive.set(w),D.material.emissiveIntensity=.65,p(M,[0,.32,0],[.19,.05,.19],g,!0);for(const[O,B]of[[-1,0],[1,0],[0,-1],[0,1]])p(M,[O*.085,.52,B*.085],[.02,.36,.02],g,!0);p(M,[0,.72,0],[.19,.05,.19],g,!0),f(M,u,[0,.79,0],[.11,.14,.11],g,!0),p(M,[0,.87,0],[.018,.08,.018],g,!0),f(M,o(new ks(.076,.012,6,16,Math.PI)),[0,.92,0],[1,1,1],g,!0)}else if(E==="dagger"){const D=new xr([[-.05,.08],[-.06,.44],[0,.6],[.06,.44],[.05,.08]].map(B=>new _e(...B)));D.closePath();const O=o(new ws(D,{depth:.03,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1,steps:1}));f(M,O,[0,0,-.016],[1,1,1],F,!0),p(M,[0,.34,-.026],[.014,.36,.01],S,!0),p(M,[0,.055,0],[.22,.035,.06],g,!0),f(M,h,[0,-.02,0],[.032,.16,.032],m),f(M,c,[0,-.11,0],[.05,.045,.04],w,!0)}else if(["staff","hammer","pickaxe","spade","fishing-rod","axe","spear"].includes(E)||b==="staff"){const D=E==="staff"||b==="staff",O=E==="hammer",B=E==="pickaxe",R=E==="spade",G=E==="fishing-rod",Q=E==="axe",N=E==="spear";f(M,h,[0,.12,0],[G?.018:.027,1.35,G?.018:.027],L);for(const K of[-.1,.05,.2])f(M,h,[0,K,0],[.035,.045,.035],g,!0);if(p(M,[0,.6,0],[.06,.09,.06],w,!0),D){const K=o(new ks(.13,.022,8,20));f(M,K,[0,.88,0],[1,1,1],g,!0);const de=f(M,u,[0,.88,0],[.09,.27,.09],w,!0);de.material=d(w,!0),de.material.emissive.set(w),de.material.emissiveIntensity=.45;const Le=f(M,u,[0,.72,0],[.07,.15,.07],w,!0);Le.rotation.z=Math.PI;for(const Ne of[-1,1]){const ne=p(M,[Ne*.105,.8,0],[.025,.21,.035],g,!0);ne.rotation.z=Ne*-.35}}else if(O)p(M,[0,.9,0],[.43,.17,.2],F,!0),p(M,[0,.9,-.012],[.12,.2,.22],F,!0);else if(B){const K=f(M,h,[0,.92,0],[.035,.49,.035],F,!0);K.rotation.z=Math.PI/2;for(const de of[-1,1]){const Le=f(M,u,[de*.24,.92,0],[.055,.22,.07],F,!0);Le.rotation.z=de===1?Math.PI/2:-Math.PI/2}}else if(R)f(M,l,[0,.88,0],[.24,.31,.08],F,!0),f(M,u,[0,.68,0],[.12,.17,.08],F,!0).rotation.z=Math.PI;else if(G){const K=f(M,h,[.13,.93,0],[.008,.64,.008],S);K.rotation.z=-.48,f(M,c,[.28,.63,0],[.045,.045,.045],w)}else if(Q){p(M,[0,.7,0],[.095,.32,.15],g,!0),p(M,[.125,.7,0],[.19,.21,.11],F,!0),p(M,[.225,.7,0],[.12,.3,.06],F,!0),p(M,[.288,.7,0],[.03,.27,.045],S,!0);const K=f(M,u,[-.02,.7,0],[.045,.1,.1],F,!0);K.rotation.z=Math.PI/2,p(M,[0,.42,0],[.05,.22,.05],m)}else if(N){f(M,u,[0,.93,0],[.075,.34,.05],F,!0),p(M,[0,.76,0],[.09,.055,.09],g,!0),p(M,[0,.91,-.036],[.012,.2,.01],S,!0);for(let K=0;K<3;K++)p(M,[0,.16+K*.06,0],[.055,.025,.055],m)}else f(M,h,[0,.81,0],[.045,.14,.045],g,!0),f(M,u,[0,1.02,0],[.075,.32,.045],w,!0),p(M,[0,.96,-.041],[.014,.17,.012],S,!0);f(M,h,[0,-.57,0],[.035,.09,.035],g,!0)}}if(t.shield&&(t.shield==="shield"||t.shield.endsWith("-shield"))){const b=y(e[1],`Crafted ${t.shield}`,"shield",[-.13,-.34,-.16]);b.rotation.y=-.16;const E=new xr([[-.27,.3],[.27,.3],[.25,-.08],[0,-.4],[-.25,-.08]].map(w=>new _e(...w)));E.closePath();const M=o(new ws(E,{depth:.055,bevelEnabled:!0,bevelThickness:.012,bevelSize:.025,bevelSegments:2,steps:1}));f(b,M,[0,0,-.04],[1,1,1],n("shield"));for(const w of[-.15,-.05,.05,.15])p(b,[w,.065,-.057],[.009,.44,.012],m);p(b,[0,.08,-.075],[.48,.035,.025],g,!0),p(b,[0,-.03,-.078],[.035,.56,.025],g,!0),f(b,c,[0,.08,-.095],[.075,.075,.045],S,!0);for(const w of[-1,1])for(const v of[.23,-.03])f(b,c,[w*.2,v,-.065],[.018,.018,.014],g,!0)}if(t.head==="iron-helm"){const b=y(i,"Crafted iron helm","head",[0,0,0]),E=n("head");f(b,c,[0,.1,.02],[.31,.26,.31],E,!0),f(b,h,[0,-.01,.02],[.315,.05,.315],E,!0),p(b,[0,-.04,-.27],[.055,.2,.06],E,!0);for(const M of[-1,1])f(b,c,[M*.235,.04,.06],[.075,.11,.19],E,!0);for(const[M,w]of[[-.19,.17],[.19,.17],[0,.3]])f(b,c,[M,w,-.19],[.022,.022,.012],g,!0)}if(t.head==="hood"){const b=y(i,"Crafted trail hood","head",[0,0,0]),E=n("head");f(b,c,[0,.08,.06],[.28,.21,.25],E);for(const M of[-1,1])f(b,c,[M*.22,-.08,.02],[.075,.24,.18],E);f(b,c,[0,-.31,.04],[.32,.075,.24],E);for(const M of[-1,1])p(b,[M*.08,-.38,-.19],[.015,.13,.015],g)}if(t.chest==="coat"){const b=y(i,"Crafted ranger coat","chest",[0,0,0]);for(const E of[-1,1]){const M=p(b,[E*.1,-.47,-.195],[.1,.22,.035],m);M.rotation.z=E*-.32,p(b,[E*.18,-.83,-.13],[.17,.12,.045],n("chest"))}for(const E of[-.58,-.69,-.8])f(b,c,[0,E,-.213],[.018,.018,.012],g,!0)}if(t.legs==="trousers")for(const b of[0,2]){const E=y(e[b],"Crafted trouser knee","legs",[0,-.29,-.12]);f(E,c,[0,0,0],[.105,.12,.035],n("legs")),p(E,[0,-.09,-.025],[.13,.018,.012],m)}if(t.feet==="boots")for(const b of[0,2]){const E=y(e[b],"Crafted explorer boot","feet",[0,0,0]),M=n("feet");f(E,c,[0,-.48,0],[.14,.15,.16],M),f(E,c,[0,-.58,-.07],[.15,.085,.22],M),p(E,[0,-.64,-.055],[.29,.045,.39],"#27393b");for(const w of[-.42,-.47,-.52])p(E,[0,w,-.158],[.13,.018,.025],g)}if(t.back==="travel-cloak"){const b=y(i,"Crafted travel cloak","back",[0,0,0]),E=n("back");f(b,u,[0,-.62,.28],[.46,.6,.28],E),f(b,c,[0,-.36,.22],[.33,.16,.16],E),p(b,[0,-.35,.3],[.2,.055,.04],g,!0);for(const M of[-1,1])f(b,c,[M*.145,-.35,.3],[.035,.035,.02],g,!0)}if(t.back==="pack"){const b=y(i,"Crafted expedition pack details","back",[0,0,0]),E=f(b,h,[0,-.32,.3],[.09,.48,.09],n("back"));E.rotation.z=Math.PI/2;for(const M of[-1,1])p(b,[M*.15,-.32,.39],[.035,.16,.025],m);p(b,[0,-.53,.43],[.08,.065,.025],g,!0)}if(t.head==="sun-hat"){const b=y(i,"Crafted straw sun hat","head",[0,0,0]),E=n("head");f(b,h,[0,.2,.01],[.4,.035,.4],E),f(b,h,[0,.3,.01],[.21,.19,.21],E),f(b,h,[0,.39,.01],[.215,.025,.215],n("back")||m),p(b,[0,.28,-.19],[.2,.045,.03],"#8c5f37")}if(t.chest==="work-apron"){const b=y(i,"Crafted workshop apron","chest",[0,0,0]),E=n("chest");p(b,[0,-.66,-.196],[.4,.52,.03],E),p(b,[0,-.5,-.214],[.26,.2,.025],E),p(b,[0,-.55,-.208],[.23,.05,.04],m),p(b,[0,-.82,-.222],[.26,.14,.025],m);for(const M of[-1,1])p(b,[M*.125,-.4,.1],[.035,.34,.02],E)}if(t.feet==="wellies")for(const b of[0,2]){const E=y(e[b],"Crafted wellies","feet",[0,0,0]),M=n("feet");f(E,h,[0,-.46,0],[.155,.3,.16],M),p(E,[0,-.63,-.05],[.3,.1,.4],M),p(E,[0,-.675,-.05],[.305,.02,.405],"#253438"),p(E,[0,-.31,0],[.16,.03,.17],"#e8e3cf")}if(t.back==="rain-cloak"){const b=y(i,"Crafted rain cloak","back",[0,0,0]),E=n("back");f(b,u,[0,-.6,.26],[.42,.72,.3],E),f(b,c,[0,-.3,.18],[.3,.2,.16],E),p(b,[0,-.305,.28],[.19,.05,.03],g,!0),p(b,[0,-.86,.3],[.44,.05,.03],n("back"))}const x=b=>b.split("-")[0];if(t.head&&t.head!=="iron-helm"&&t.head!=="hood"&&t.head!=="sun-hat"&&t.head.endsWith("-helm")){const b=t.head,E=n("head"),M=x(b)!=="leather",w=y(i,`Crafted ${b}`,"head",[0,0,0]);f(w,c,[0,.1,.02],[.3,.25,.3],E,M),f(w,h,[0,-.005,.02],[.305,.06,.305],E,M),p(w,[0,-.05,-.255],[.06,.19,.06],E,M);for(const v of[-1,1])f(w,c,[v*.24,.02,.06],[.07,.12,.17],E,M);if(x(b)==="crystal")for(const[v,_,A,P]of[[0,.34,-.02,.075],[0,.28,-.2,.05],[-.17,.24,-.12,.045],[.17,.24,-.12,.045]]){const L=f(w,u,[v,_,A],[P,P*2.1,P],E,!0);L.material=d(E,!0),L.material.emissive.set(E),L.material.emissiveIntensity=.5}else if(x(b)==="iron"){const v=p(w,[0,.36,.02],[.035,.16,.22],g,!0);v.rotation.x=-.2;for(const _ of[-1,1])f(w,c,[_*.22,-.08,-.1],[.028,.028,.02],g,!0)}else for(const v of[-1,1])p(w,[v*.2,.02,-.02],[.04,.24,.04],m)}if(t.chest&&t.chest.endsWith("-cuirass")){const b=t.chest,E=n("chest"),M=x(b)!=="leather",w=y(i,`Crafted ${b}`,"chest",[0,0,0]);p(w,[0,-.62,-.186],[.52,.42,.055],E,M),p(w,[0,-.62,.186],[.5,.4,.05],E,M);for(const v of[-1,1]){const _=f(w,c,[v*.3,-.36,.01],[.14,.11,.19],E,M);_.rotation.z=v*.22,p(w,[v*.235,-.52,-.1],[.1,.3,.16],E,M)}if(p(w,[0,-.82,0],[.5,.08,.36],m),p(w,[0,-.82,-.19],[.13,.07,.03],g,!0),x(b)==="crystal"){const v=p(w,[0,-.58,-.215],[.1,.14,.04],E,!0);v.material=d(E,!0),v.material.emissive.set(E),v.material.emissiveIntensity=.55;for(const _ of[-1,1])p(w,[_*.16,-.58,-.207],[.03,.22,.03],E,!0)}else if(x(b)==="iron")for(const v of[-.46,-.62,-.78])p(w,[0,v,-.216],[.44,.02,.025],"#8b989e",!0);else for(const v of[-1,1])p(w,[v*.17,-.6,-.212],[.035,.34,.02],m)}if(t.legs&&t.legs.endsWith("-greaves"))for(const b of[0,2]){const E=t.legs,M=n("legs"),w=x(E)!=="leather",v=y(e[b],`Crafted ${E}`,"legs",[0,0,0]);if(p(v,[0,-.22,-.145],[.24,.34,.05],M,w),p(v,[0,-.05,-.02],[.27,.1,.31],M,w),x(E)==="crystal")for(const _ of[-.18,-.32])p(v,[0,_,-.175],[.16,.03,.03],M,!0);else x(E)==="iron"?p(v,[0,-.38,-.155],[.2,.04,.03],g,!0):p(v,[0,-.12,-.175],[.18,.035,.02],m)}if(t.feet&&t.feet.endsWith("-boots")&&t.feet!=="boots")for(const b of[0,2]){const E=t.feet,M=n("feet"),w=x(E)!=="leather",v=y(e[b],`Crafted ${E}`,"feet",[0,0,0]);if(f(v,c,[0,-.5,0],[.145,.16,.16],M,w),p(v,[0,-.615,-.05],[.3,.11,.4],M,w),p(v,[0,-.675,-.05],[.305,.025,.405],"#253438",!1),x(E)==="crystal")for(const _ of[-.44,-.52])p(v,[0,_,-.16],[.16,.025,.025],M,!0);else p(v,[0,-.42,-.155],[.19,.03,.025],g,!0)}return()=>{for(const b of r)b.dispose();for(const b of a.values())b.dispose()}}function Wf(i){for(const t of[...i.children])t.isGroup&&Wf(t);const e=new Map;for(const t of[...i.children])if(t.isMesh){t.updateMatrix();const n=t.geometry.clone().applyMatrix4(t.matrix);e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(n),i.remove(t)}for(const[t,n]of e){const s=ib(n);for(const a of n)a.dispose();const r=new et(s,t);r.castShadow=r.receiveShadow=!0,r.userData.animalGeometry=!0,i.add(r)}}const R1=["head","chest","legs","feet","weapon","tool","shield","back"],$f=[],P1=[["wooden","Wood","#9c7042",{4:3}],["stone","Stone","#a7aaa4",{2:3,4:1}],["metal","Metal","#c2d1d6",{19:2,11:1,4:1}],["crystal","Crystal","#93f2e0",{27:2,26:2}]],L1=[["sword","weapon"],["dagger","weapon"],["shield","shield"],["staff","weapon"],["hammer","weapon"],["axe","tool"],["pickaxe","tool"],["fishing-rod","tool"],["spade","tool"]];for(const[i,e,t,n]of P1)for(const[s,r]of L1)$f.push({id:`${i}-${s}`,name:`${e} ${s.replace("-"," ").replace(/^./,a=>a.toUpperCase())}`,slot:r,color:t,cost:{...n}});const I1={leather:{label:"Leather",color:"#8a5f3d",cost:{5:6,4:3}},iron:{label:"Iron",color:"#b9c6cc",cost:{19:4,11:2}},crystal:{label:"Crystal",color:"#8ff0dd",cost:{27:3,26:2}}},N1=[["helm","Helm","head"],["cuirass","Cuirass","chest"],["greaves","Greaves","legs"],["boots","Boots","feet"]],D1=Object.entries(I1).flatMap(([i,e])=>N1.map(([t,n,s])=>({id:`${i}-${t}`,name:`${e.label} ${n}`,slot:s,color:e.color,cost:{...e.cost}}))),du=[{id:"sun-hat",name:"Straw sun hat",slot:"head",color:"#e8cf92",cost:{5:3,3:2}},{id:"work-apron",name:"Workshop apron",slot:"chest",color:"#a9713f",cost:{5:4,11:1}},{id:"wellies",name:"Garden wellies",slot:"feet",color:"#6f9a58",cost:{5:3,4:2}},{id:"rain-cloak",name:"Rain cloak",slot:"back",color:"#547c8a",cost:{5:5,26:1}},{id:"hood",name:"Trail hood",slot:"head",color:"#527a68",cost:{5:4,4:2}},{id:"coat",name:"Ranger coat",slot:"chest",color:"#487863",cost:{5:8,4:2}},{id:"trousers",name:"Field trousers",slot:"legs",color:"#6c5876",cost:{5:6}},{id:"boots",name:"Explorer boots",slot:"feet",color:"#805c3c",cost:{4:4,5:2}},{id:"sword",name:"Steel sword",slot:"weapon",color:"#c4d6dc",cost:{19:3,4:2}},{id:"spear",name:"Trail spear",slot:"weapon",color:"#d8b56c",cost:{4:4,2:2}},{id:"staff",name:"Crystal staff",slot:"weapon",color:"#75daca",cost:{4:4,8:2,12:1}},{id:"shield",name:"Oak shield",slot:"shield",color:"#a77b49",cost:{4:6,19:1}},{id:"pack",name:"Expedition pack",slot:"back",color:"#a7784a",cost:{5:6,4:3}},{id:"bow",name:"Hunting bow",slot:"weapon",color:"#a97a46",cost:{4:3,2:1}},{id:"lantern",name:"Copper lantern",slot:"tool",color:"#f4cf86",cost:{11:2,8:1}},{id:"iron-helm",name:"Iron helm",slot:"head",color:"#b9c6cc",cost:{19:3,11:1}},{id:"travel-cloak",name:"Travel cloak",slot:"back",color:"#4b6d7a",cost:{5:6,4:2}},...D1,...$f];function U1(i={}){const e={};for(const t of R1)du.some(n=>n.id===i?.[t]&&n.slot===t)&&(e[t]=i[t]);return e}function O1(i={}){const e={};for(const t of du)/^#[0-9a-f]{6}$/i.test(i?.[t.id]||"")&&(e[t.id]=i[t.id].toLowerCase());return e}const k1={auto:"Automatic",short:"Short",swept:"Swept",bob:"Bob",ponytail:"Ponytail",bun:"Bun",buzz:"Buzz cut",curly:"Curly",long:"Long layers",braids:"Twin braids"},F1={trail:"Trail jacket",town:"Town jacket",hoodie:"Hoodie",tee:"Short-sleeve T-shirt",vest:"Utility vest",armor:"Scout armor"},B1={pants:"Trousers",cargo:"Cargo trousers",shorts:"Shorts",skirt:"Skirt",dress:"Dress"},z1={curly:"Short curls",swept:"Side-swept",none:"No hair"},H1={none:"No cap",red:"Backward red cap"},G1={avatar:"charcoal",avatarHair:"curly",avatarCap:"none",outfitTop:"#ffffff",outfitBottom:"#ffffff",gender:"male",skin:"#b98b69",hair:"#402c24",shirt:"#c96b48",pants:"#345b60",outfit:"cargo",accessory:"none",hairstyle:"auto",jacket:"hoodie"};function V1(i={}){const e={...G1};["charcoal","classic"].includes(i?.avatar)&&(e.avatar=i.avatar);for(const[t,n]of[["avatarHair",z1],["avatarCap",H1]])typeof i?.[t]=="string"&&Object.hasOwn(n,i[t])&&(e[t]=i[t]);["female","male"].includes(i?.gender)&&(e.gender=i.gender);for(const t of["skin","hair","shirt","pants","outfitTop","outfitBottom"])/^#[0-9a-f]{6}$/i.test(i?.[t]||"")&&(e[t]=i[t]);return typeof i?.outfit=="string"&&Object.hasOwn(B1,i?.outfit)&&(e.outfit=i.outfit),["none","hat","glasses","backpack"].includes(i?.accessory)&&(e.accessory=i.accessory),typeof i?.hairstyle=="string"&&Object.hasOwn(k1,i?.hairstyle)&&(e.hairstyle=i.hairstyle),typeof i?.jacket=="string"&&Object.hasOwn(F1,i?.jacket)&&(e.jacket=i.jacket),i?.gearColors&&(e.gearColors=O1(i.gearColors)),i?.gear&&(e.gear=U1(i.gear)),e}const W1=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Nn=(i,e)=>new qe(i).lerp(new qe(0),e).getHex(),Ba=(i,e)=>new qe(i).lerp(new qe(16777215),e).getHex();function $1(i,{sphereSegments:e=16,sphereRings:t=12,explorer:n=!1,apron:s=!1}={}){const r=V1(i),a=r.gender==="female",o=a&&["dress","skirt"].includes(r.outfit)?r.outfit:"pants",l=W1(`${r.skin}|${r.hair}`),c=r.outfit==="shorts",h=r.outfit==="cargo",u=r.gear||{},d=q=>du.find(V=>V.id===u[q]),f=q=>r.gearColors?.[u[q]]||d(q)?.color;d("chest")&&(r.shirt=f("chest")),d("legs")&&(r.pants=f("legs"));const p=a?["bob","ponytail","bun","swept"]:["short","swept","ponytail","bun"],y=n?"swept":r.hairstyle==="auto"?p[Math.floor(l*p.length)]:r.hairstyle,g=["#5b3a26","#3f6d8f","#4f7a4a","#6b5a3a","#32475f"],m=n?"#603820":g[Math.floor(l*977)%g.length],S=new vt;S.name="JesseWorld wayfinder";const T=Math.max(8,e),x=Math.max(6,t),b=new Lt(1,T,x),E=new Lt(1,T,x);{const q=E.attributes.position;for(let V=0;V<q.count;V++){const ue=q.getY(V);if(ue>=0)continue;const Ce=Math.min(1,-ue);q.setX(V,q.getX(V)*(1-Ce*.18)),q.setZ(V,q.getZ(V)*(1-Ce*.04))}E.computeVertexNormals()}const M=new Lt(1,T,x,0,Math.PI*2,0,Math.PI*.5),w=new Mt(1,1,1),v=new Et(1,1,1,Math.max(8,Math.round(T*.75)),1),_=new Et(.82,1,1,Math.max(8,Math.round(T*.75)),1),A=new Et(.62,1,1,Math.max(10,Math.round(T*.8)),1),P=new On(1,1,Math.max(6,Math.round(T*.5))),L=new vo([new _e(.98,0),new _e(.96,.1),new _e(.88,.3),new _e(.95,.5),new _e(1,.72),new _e(.99,.86),new _e(.82,1)],Math.max(10,Math.round(T*.9))),F=new Et(1,.8,1,Math.max(8,Math.round(T*.75)),1),D=new Et(.95,.7,1,Math.max(8,Math.round(T*.75)),1),O=new Et(1,.84,1,Math.max(8,Math.round(T*.75)),1),B=new Et(.9,.68,1,Math.max(8,Math.round(T*.75)),1),R=[b,E,M,w,v,_,A,P,L,F,D,O,B],G=new Map,Q=(q,V="cloth")=>{const ue=`${q}|${V}`;if(G.has(ue))return G.get(ue);const Ce=V==="metal"?.34:V==="skin"?.68:V==="hair"?.78:V==="shoe"?.52:V==="glass"?.08:.82,Fe=V==="metal"?.58:V==="glass"?.18:0,X=V==="glass"?{transparent:!0,opacity:.26,depthWrite:!1}:{},Me=new st({color:q,roughness:Ce,metalness:Fe,...X});return G.set(ue,Me),Me};function N(q,V,ue,Ce,Fe,X=null,Me="cloth"){const H=new et(V,Q(ue,Me));return H.position.set(...Ce),H.scale.set(...Fe),X&&H.rotation.set(...X),H.castShadow=!0,q.add(H),H}const K=r.skin,de=r.hair,Le=r.shirt,Ne=r.pants,ne=Nn(K,.13);Ba(K,.12);const he=Nn(de,.2),Pe=Ba(de,.18),Ae=Nn(Le,.2),xe=Ba(Le,.18),fe=Nn(Ne,.24),ze="#4b3a2c",k="#6b523c",ie="#f2dfb5",oe="#d7b66d",le=r.jacket==="trail"?"#563620":"#2d3a3e",ce="#1b262a",Se=n?"trail":r.jacket,ge=Se==="trail",we=Se==="hoodie",Ke=Se==="tee",Je=Se==="vest",U=Se==="armor",C=ge||Se==="town",$=a?.228:.275,Z=a?.17:.2;if(N(S,L,Le,[0,-.95,0],[$,.55,Z]),N(S,b,Le,[0,-.415,0],[$*.96,.09,Z*.94]),C){N(S,b,Ae,[0,-.845,0],[$*.83,.05,Z*.86]),N(S,w,Ae,[0,-.66,-Z*.94],[.016,.44,.012]),N(S,v,ie,[0,-.365,0],[.105,.05,.095]),ge&&N(S,w,Ae,[0,-.605,-Z*1.005],[.157,.36,.023]);for(const V of[-1,1]){const ue=ge?N(S,w,ie,[V*.075,-.501,-Z*1.09],[.065,.212,.014],[0,0,V*-.34]):N(S,w,xe,[V*.072,-.5,-Z*.99],[.06,.21,.022],[0,0,V*.26]);ue.castShadow=!1,N(S,w,Ae,[V*.135,-.73,-Z*.99],[.09,.1,.025],[0,0,V*.05]),N(S,w,ie,[V*.135,-.685,-Z*1.06],[.092,.018,.02])}for(let V=0;V<3;V++)N(S,b,oe,[ge?.063:0,-.55-V*.1,-Z*(ge?1.13:1.02)],[.016,.016,.012],null,"metal");N(S,v,ze,[0,-.945,0],[$*1.02,.06,Z*1.03]),N(S,w,oe,[0,-.945,-Z*1.05],[.055,.045,.018],null,"metal"),N(S,w,Ae,[0,-.975,0],[$*.97,.028,Z*.98]);const q=N(S,w,oe,[.155,-.585,-Z*1.02],[.05,.05,.014],[0,0,Math.PI/4],"metal");q.castShadow=!1,N(S,w,"#7a5a2f",[.155,-.585,-Z*1.08],[.026,.026,.006],[0,0,Math.PI/4],"metal")}else{if(N(S,v,Ae,[0,-.378,0],[.108,.043,.098]),N(S,v,Ae,[0,-.94,0],[$,.055,Z]),we){N(S,b,Ae,[0,-.39,.104],[.16,.115,.13]),N(S,b,Le,[0,-.42,.141],[.147,.1,.11]),N(S,b,Ae,[0,-.79,-Z*.9],[.15,.087,.035]);for(const q of[-1,1])N(S,w,ie,[q*.052,-.5,-Z],[.014,.17,.018],[0,0,q*.13])}if(Ke&&N(S,w,xe,[0,-.6,-Z*.93],[.28,.06,.025]),Je){N(S,w,ze,[0,-.66,-Z],[.02,.45,.016]);for(const q of[-1,1])N(S,w,Ae,[q*.115,-.76,-Z],[.13,.14,.055]),N(S,w,xe,[q*.115,-.7,-Z*1.16],[.13,.032,.024])}}if(s&&(N(S,w,ie,[0,-.65,-Z*1.17],[.24,.28,.024]),N(S,w,ie,[0,-.87,-Z*1.17],[.36,.24,.024]),N(S,w,ze,[0,-.79,-Z*1.25],[.36,.035,.018])),o!=="pants"){const q=o==="dress",V=q?.66:.54,ue=q?-.88:-.92;N(S,A,Ne,[0,ue-V/2,0],[q?.36:.33,V,q?.3:.27]),N(S,v,ie,[0,ue-V,0],[q?.345:.315,.025,q?.3:.27]),N(S,v,fe,[0,ue+.02,0],[.205,.06,.165])}else N(S,b,Ne,[0,-.985,0],[.215,.075,.162]);const pe=[];for(const q of[-1,1]){const V=new vt;V.position.set(q*.145,-.96,0),S.add(V),N(V,F,Ne,[0,-.15,0],[.115,.3,.122]),U&&N(V,b,"#687784",[0,-.18,-.07],[.12,.09,.065],null,"metal"),N(V,b,c?K:Ne,[0,-.305,0],[.098,.085,.108]),N(V,b,c?K:Ne,[0,-.405,.006],[.086,.115,.094]),N(V,D,c?K:Ne,[0,-.47,0],[.084,.19,.092]),c&&N(V,v,fe,[0,-.27,0],[.103,.044,.112]),h&&(N(V,w,fe,[q*.106,-.19,0],[.055,.15,.125]),N(V,w,Ne,[q*.133,-.14,0],[.024,.045,.14])),ge&&!c?(N(V,v,le,[0,-.54,-.008],[.086,.135,.097],null,"shoe"),N(V,v,ie,[0,-.475,0],[.091,.044,.097]),N(V,b,fe,[q*.095,-.195,.008],[.022,.09,.08])):N(V,v,"#efe7d5",[0,-.555,0],[.076,.055,.084]),N(V,b,le,[0,-.588,-.025],[.105,.058,.162]),N(V,b,Nn(le,.18),[0,-.612,-.118],[.094,.046,.078]),N(V,b,Nn(le,.3),[0,-.6,.05],[.088,.05,.07]),N(V,w,ce,[0,-.642,-.03],[.215,.028,.335]);for(const Ce of[-.566,-.588])N(V,w,ie,[0,Ce,-.084],[.098,.011,.016]);pe.push(V);const ue=new vt;ue.position.set(q*($+.055),-.39,0),S.add(ue),U&&N(ue,b,"#687784",[0,-.03,-.015],[.14,.11,.13],null,"metal"),N(ue,b,Je?K:Le,[0,-.02,0],a?[.103,.092,.105]:[.113,.105,.116]),N(ue,O,Je||Ke?K:Le,[0,-.15,0],[.082,.17,.09]),Ke&&N(ue,v,xe,[0,-.095,0],[.09,.045,.096]),N(ue,b,Je||Ke?K:Le,[0,-.25,0],[.073,.06,.081]),!Je&&!Ke&&N(ue,v,ge?ie:Ae,[0,-.3,0],ge?[.084,.066,.091]:[.074,.045,.084]),N(ue,B,we?Le:K,[0,-.395,0],[.062,.16,.068]),U&&N(ue,w,"#536371",[0,-.31,-.045],[.13,.18,.07],null,"metal"),N(ue,v,we?Ae:ne,[0,-.475,0],[.047,.04,.053]);{const Ce=ge?ze:K,Fe=q===1&&!!(u.weapon||u.tool);N(ue,b,Ce,[0,-.509,0],[.044,.047,.033]);for(const[X,Me]of[.034,.043,.041,.031].entries()){const H=q*(-.029+X*.018);if(Fe){const ye=-.48-X*.022;N(ue,b,Ce,[.02,ye,-.037],[.022,.011,.036]),N(ue,b,K,[.036,ye,-.063],[.018,.01,.019],[0,-.48,0])}else N(ue,b,Ce,[H,-.545,-.007],[.01,.019,.013]),N(ue,b,K,[H,-.55-Me/2,-.014],[.008,Me/2,.01],[.21,0,0])}N(ue,b,K,[q*-.041,-.52,Fe?-.047:-.02],[.015,.028,.015],[.35,0,q*-.39])}pe.push(ue)}if(U){const q=new xr,V=$*.72;q.moveTo(-V,-.13),q.lineTo(V,-.13),q.lineTo(V*.78,.09),q.lineTo(V*.48,.15),q.lineTo(-V*.48,.15),q.lineTo(-V*.78,.09),q.closePath();const ue=new ws(q,{depth:.035,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.008,bevelThickness:.008}),Ce=N(S,ue,"#536371",[0,-.67,-Z*1.12],[1,1,1],null,"metal");Ce.castShadow=!1,N(S,w,"#d6b24b",[0,-.56,-Z*1.24],[$*.32,.025,.012],null,"metal"),N(S,v,"#d6b24b",[0,-.93,0],[$*1.1,.045,Z*1.1],null,"metal")}const J=new vt;J.position.set(0,-.12,0),S.add(J),N(J,E,K,[0,-.015,0],a?[.19,.232,.194]:[.198,.235,.195]);for(const q of[-1,1])N(J,b,K,[q*.19,-.01,.012],[.037,.063,.048]),N(J,b,ne,[q*.198,-.012,.016],[.019,.036,.022]);N(J,b,K,[0,-.035,-.196],[.032,.042,.03]);for(const q of[-1,1]){N(J,b,"#f7f2e8",[q*.083,.018,-.173],[.048,.041,.023],null,"eye"),N(J,b,m,[q*.086,.014,-.192],[.026,.03,.012],null,"eye"),N(J,b,"#151f28",[q*.087,.012,-.2],[.013,.019,.008],null,"eye"),N(J,b,"#ffffff",[q*.08,.028,-.203],[.008,.008,.005],null,"eye");const V=N(J,b,de,[q*.083,.075,-.181],[.054,.012,.014]);V.rotation.z=q*.12}N(J,b,"#8a5b50",[0,-.118,-.19],n?[.056,.021,.014]:[.046,.011,.012]),n&&N(J,b,ie,[0,-.113,-.202],[.039,.008,.005]),N(J,b,"#9d6859",[0,-.128,-.188],[.031,.007,.01]);const De=y;if(De==="buzz")N(J,M,de,[0,.085,.008],[.201,.151,.196]);else if(De==="curly"){N(J,M,de,[0,.095,.012],[.218,.202,.211]);for(let q=0;q<10;q++){const V=q*Math.PI/5;N(J,b,q%3===0?Pe:de,[Math.cos(V)*.164,.156+.025*Math.sin(q*2),Math.sin(V)*.155],[.077,.09,.079])}N(J,b,de,[0,.239,0],[.153,.089,.157])}else{if(N(J,M,de,[0,.105,.012],[.207,.18,.202]),N(J,b,he,[0,-.02,.115],[.175,.16,.085]),De==="swept")for(const[q,V,ue,Ce,Fe]of[[-.145,.168,-.103,-.72,.12],[-.088,.227,-.112,-.85,.135],[-.01,.264,-.115,-.98,.155],[.069,.246,-.098,-1.03,.143],[.132,.17,-.085,-.85,.103]])N(J,b,q<0?de:Pe,[q,V,ue],[.061,Fe,.084],[-.32,0,Ce]);else for(const[q,V,ue,Ce,Fe]of[[-.14,.14,-.3,.072,.11],[-.07,.148,-.14,.078,.13],[0,.15,0,.082,.14],[.07,.148,.14,.078,.13],[.14,.14,.3,.072,.11]])N(J,b,de,[q,V,-.152],[Ce,Fe,.052],[.1,0,ue]);for(const q of[-1,1])N(J,b,de,[q*.183,.055,.03],[.048,.1,.11]),(De==="bob"||De==="ponytail")&&N(J,b,he,[q*.176,-.085,.035],[.052,.14,.1]);if(De==="bob"&&(N(J,M,de,[0,-.055,.1],[.185,.19,.12]),N(J,b,he,[0,-.14,.105],[.16,.1,.09])),De==="ponytail"){N(J,v,he,[0,.055,.195],[.045,.065,.045]);for(let q=0;q<3;q++)N(J,b,q%2?Pe:de,[0,.02-q*.075,.225+q*.035],[.062-q*.008,.075,.058-q*.006],[.35+q*.1,0,0])}De==="bun"&&(N(J,b,de,[0,.125,.155],[.115,.1,.11]),N(J,v,he,[0,.075,.165],[.06,.05,.05]))}if(De==="long"||De==="braids")for(const q of[-1,1])if(De==="long")N(J,b,he,[q*.157,-.185,.118],[.08,.224,.098],[0,0,q*.12]),N(J,b,de,[q*.191,-.154,.052],[.055,.226,.082],[.15,0,q*.1]);else{for(let V=0;V<6;V++){const ue=q*(.176+.008*V+(V%2?.011:-.011));N(J,b,V%2?Pe:de,[ue,-.035-V*.054,-.06],[.044,.052,.047],[0,0,q*.24])}N(J,b,xe,[q*.215,-.331,-.06],[.04,.018,.045])}if(N(S,v,K,[0,-.335,0],[.083,.11,.088]),N(S,b,K,[0,-.345,-.02],[.095,.035,.07]),N(S,b,Le,[0,-.385,0],[.145,.055,.125]),r.accessory==="hat"&&(N(S,v,Ne,[0,.187,0],[.182,.15,.182]),N(S,v,fe,[0,.117,0],[.3,.022,.3]),N(S,v,Nn(Ne,.35),[0,.147,0],[.186,.035,.186])),r.accessory==="glasses"){const q="#202b33",V="#b9e3ee";for(const ue of[-1,1]){N(S,w,V,[ue*.086,-.105,-.213],[.09,.064,.006],null,"glass");for(const Ce of[-.068,-.142])N(S,w,q,[ue*.086,Ce,-.216],[.107,.012,.012],null,"metal");for(const Ce of[.035,.137])N(S,w,q,[ue*Ce,-.105,-.216],[.012,.078,.012],null,"metal");N(S,w,q,[ue*.172,-.105,-.16],[.014,.014,.1],null,"metal")}N(S,w,q,[0,-.105,-.214],[.06,.012,.012],null,"metal")}if(r.accessory==="backpack"||u.back==="pack"){const q=u.back?f("back"):"#9c6c45";N(S,b,q,[0,-.63,.252],[.195,.232,.127]),N(S,w,Ba(q,.12),[0,-.43,.255],[.38,.12,.19]),N(S,w,Nn(q,.18),[0,-.7,.345],[.2,.2,.025]),N(S,v,Nn(q,.08),[0,-.36,.3],[.055,.34,.055],[0,0,Math.PI/2]);for(const V of[-1,1])N(S,w,k,[V*.135,-.63,-.142],[.045,.42,.022]),N(S,w,oe,[V*.135,-.82,-.152],[.042,.032,.014],null,"metal"),N(S,w,Nn(q,.12),[V*.175,-.63,.255],[.045,.26,.14])}if(n){N(S,v,"#bd873d",[0,-.365,.306],[.075,.39,.075],[0,0,Math.PI/2]);for(const q of[-.12,.12])N(S,v,ze,[q,-.365,.306],[.078,.025,.078],[0,0,Math.PI/2]);N(S,v,oe,[.146,-.973,-.184],[.039,.021,.039],[Math.PI/2,0,0],"metal"),N(S,v,ie,[.146,-.973,-.197],[.031,.006,.031],[Math.PI/2,0,0]),N(S,w,"#9b4028",[.146,-.973,-.201],[.007,.043,.003],[0,0,-.4])}const Te=C1({root:S,limbs:pe,gear:u,color:f,explorer:!0});Object.keys(u).length||Wf(S),S.userData.limbs=pe,S.userData.head=J,S.userData.appearance=r,S.userData.hairstyle=y;const Ge=new Set(G.values());return S.userData.dispose=()=>{Te();const q=new Set;S.traverse(V=>{if(!V.isMesh)return;!R.includes(V.geometry)&&!q.has(V.geometry)&&(q.add(V.geometry),V.geometry.dispose?.());const ue=Array.isArray(V.material)?V.material:[V.material];for(const Ce of ue)!Ce||Ge.has(Ce)||q.has(Ce)||(q.add(Ce),Ce.dispose?.())});for(const V of R)V.dispose();for(const V of G.values())V.dispose();S.removeFromParent()},S}const Sr=2,X1={p:1.65,r:2.15,n:2.6,b:2.7,q:2.9,k:3.15};function Xf(i){const e=i.charCodeAt(0)-97,t=Number(i[1])-1;return{x:(e-3.5)*Sr,y:0,z:(3.5-t)*Sr}}function wl(i,e){const t=i.replace("#",""),n=t.length===3?t.split("").map(o=>o+o).join(""):t,s=parseInt(n.slice(0,2),16),r=parseInt(n.slice(2,4),16),a=parseInt(n.slice(4,6),16);return`rgba(${s}, ${r}, ${a}, ${e})`}function q1(i,e){const t=new mo(i);return t.colorSpace=Tt,t.wrapS=t.wrapT=$i,t.repeat.set(e,e),t.anisotropy=8,t}function Mr({base:i="#f4ecd9",vein:e="#c8b696",shade:t="#a89372",size:n=256,repeat:s=1,strength:r=1}={}){const a=document.createElement("canvas");a.width=a.height=n;const o=a.getContext("2d");o.fillStyle=i,o.fillRect(0,0,n,n);for(let l=0;l<24;l++){const c=Math.random()*n,h=Math.random()*n,u=n*(.08+Math.random()*.24),d=o.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,wl(t,(.08+Math.random()*.14)*r)),d.addColorStop(1,wl(t,0)),o.fillStyle=d,o.beginPath(),o.arc(c,h,u,0,Math.PI*2),o.fill()}o.lineCap="round";for(let l=0;l<10;l++){o.strokeStyle=wl(e,(.16+Math.random()*.22)*r),o.lineWidth=n*(.003+Math.random()*.008)*(.6+r*.5),o.beginPath();let c=Math.random()*n,h=Math.random()*n;o.moveTo(c,h);for(let u=0;u<5;u++)c+=n*(.08+Math.random()*.16),h+=n*(Math.random()-.5)*.3,o.lineTo(c,h);o.stroke()}return q1(a,s)}class j1{constructor(){this.marbleWhite=Mr({base:"#f8f1e2",vein:"#d5c6aa",shade:"#b8a688",size:128}),this.marbleBlack=Mr({base:"#202730",vein:"#4d5866",shade:"#0b0f14",size:128}),this.materials={w:new st({map:this.marbleWhite,roughness:.3,metalness:.06}),b:new st({map:this.marbleBlack,roughness:.26,metalness:.3}),teal:new st({color:3316635,roughness:.65}),silver:new st({color:12967139,roughness:.3,metalness:.65}),red:new st({color:11087171,roughness:.65}),gold:new st({color:14133845,roughness:.3,metalness:.65}),amber:new st({color:16756021,roughness:.34,metalness:.32,emissive:4727808,emissiveIntensity:.22}),eye:new st({color:1382939,roughness:.2})};const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.62,"rgba(0,0,0,0.34)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),this.shadowTexture=new mo(e),this.shadowMaterial=new bn({map:this.shadowTexture,transparent:!0,depthWrite:!1,opacity:.9}),this.shadowGeometry=new go(.95,24),this.templates=new Map,this.sourceGeometry=[],this.images=null;for(const s of["w","b"])for(const r of["p","r","n","b","q","k"])this.templates.set(s+r,this.build(r,s));this.sourceGeometry=[]}geometry(e){return this.sourceGeometry.push(e),e}mesh(e,t,n,s=0,r=0,a=0){const o=new et(this.geometry(t),n);return o.position.set(s,r,a),e.add(o),o}lathe(e,t,n){return this.mesh(e,new vo(t.map(s=>new _e(...s)),24),n)}ball(e,t,n,s,r,a=0){return this.mesh(e,new Lt(t,16,12),n,s,r,a)}build(e,t){const n=new vt,s=t==="w",r=this.materials[t],a=s?this.materials.gold:this.materials.silver,o=s?this.materials.red:this.materials.amber,l={p:"Scout pawn",r:"Castle guardian",n:"Armoured knight",b:"Lantern bishop",q:"Star queen",k:"Crown king"};n.name=`${s?"White":"Black"} ${l[e]}`;const c=$1({gender:e==="q"?"female":"male",outfit:e==="q"?"dress":"pants",hairstyle:e==="q"?"bob":"short",jacket:"town",skin:s?"#f5f3eb":"#343b45",hair:s?"#c6cbd0":"#111720",shirt:s?"#f1f1e9":"#222b35",pants:s?"#cbd1d5":"#151d27"});c.position.y=1.625,n.add(c),c.userData.limbs.forEach((S,T)=>S.name=`chess-limb-${T}`);const h=new Set,u=new Set([s?"f1f1e9":"222b35",s?"cbd1d5":"151d27"]);c.traverse(S=>{if(S.isMesh){h.add(S.material);const T=S.material.color.getHexString();S.material=u.has(T)?o:["f5f3eb","343b45","c6cbd0","111720"].includes(T)?r:["243d46","79584d"].includes(T)?this.materials.eye:a}});for(const S of h)S.dispose();const d=1.98;if(e==="p"&&(this.mesh(n,new Et(.25,.27,.12,20),r,0,d),this.ball(n,.075,a,0,d+.1)),e==="r"){this.mesh(n,new Et(.29,.25,.25,16),r,0,d);for(let S=0;S<4;S++){const T=S*Math.PI/2;this.mesh(n,new Mt(.13,.18,.13),a,Math.sin(T)*.22,d+.19,Math.cos(T)*.22)}this.mesh(n,new Mt(.48,.5,.12),r,-.37,1.04,-.23)}if(e==="n"){c.name="Mounted knight rider",c.scale.setScalar(.78),c.position.set(0,2.03,.08),c.userData.limbs.forEach((v,_)=>{v.name=`rider-limb-${_}`,_%2===0?(v.rotation.x=-.42,v.rotation.z=_===0?-.26:.26):v.rotation.x=-.65}),this.mesh(c,new Lt(.28,16,12),r,0,.08),this.mesh(c,new Mt(.34,.055,.05),a,0,.05,-.27),this.mesh(c,new On(.12,.38,12),a,0,.4),this.mesh(c,new Mt(.4,.5,.1),a,-.39,-.65,-.25);const S=new vt;S.name="Knight horse",n.add(S),this.mesh(S,new Lt(1,20,14),r,0,1.02,0).scale.set(.3,.36,.62),this.mesh(S,new Lt(1,16,12),o,0,1.27,.08).scale.set(.34,.14,.28);const b=this.mesh(S,new Lt(1,16,12),r,0,1.39,-.43);b.scale.set(.2,.46,.22),b.rotation.x=.32,this.mesh(S,new Lt(1,20,14),r,0,1.72,-.61).scale.set(.22,.23,.32),this.mesh(S,new Lt(1,16,12),r,0,1.59,-.84).scale.set(.18,.14,.23);for(const v of[-1,1]){this.mesh(S,new On(.065,.25,12),r,v*.14,1.98,-.55),this.ball(S,.04,a,v*.205,1.75,-.7);const _=this.mesh(S,new Et(.015,.015,.65,8),a,v*.2,1.48,-.4);_.rotation.x=-.75}for(let v=0;v<4;v++){const _=new vt;_.name=`chess-limb-${v}`,_.position.set(v%2===0?-.21:.21,.76,v<2?-.38:.38),S.add(_),this.mesh(_,new Et(.075,.055,.67,12),r,0,-.34),this.mesh(_,new Mt(.15,.12,.2),a,0,-.7,-.025)}for(let v=0;v<5;v++)this.mesh(S,new Lt(1,12,8),a,0,1.3+v*.14,-.27-v*.055).scale.set(.075,.12,.14);const w=this.mesh(S,new Et(.045,.085,.62,12),a,0,.96,.69);w.rotation.x=-.4}if(e==="b"&&this.mesh(n,new On(.27,.56,20),r,0,d+.18),e==="q"||e==="k"){this.mesh(n,new Et(.29,.25,.15,24),a,0,d+.03);const S=e==="q"?7:5;for(let x=0;x<S;x++){const b=x*Math.PI*2/S;this.mesh(n,new On(.065,e==="q"?.25:.21,12),a,Math.sin(b)*.24,d+.22,Math.cos(b)*.24)}e==="k"?(this.mesh(n,new Mt(.07,.3,.07),a,0,d+.44),this.mesh(n,new Mt(.22,.06,.07),a,0,d+.46)):this.ball(n,.08,a,0,d+.4),this.mesh(n,new Lt(1,16,12),o,0,1.02,.16).scale.set(.35,.56,.13)}const f=c.userData.limbs[3],p=new vt;p.name="Chess weapon",p.position.set(0,-.43,-.08),f.add(p);const y=e==="n"?1.15:e==="p"?.85:e==="b"||e==="q"?.8:.5;this.mesh(p,new Et(.025,.025,y,12),a,0,y/2),e==="r"?this.mesh(p,new Mt(.25,.18,.18),r,0,y+.08):e==="b"||e==="q"?this.ball(p,.1,a,0,y+.12):(this.mesh(p,new On(e==="p"||e==="n"?.065:.09,.3,12),a,0,y+.15),e==="k"&&this.mesh(p,new Mt(.24,.04,.06),a,0,.12));const g=new ln().setFromObject(n),m=Math.min((X1[e]-.02)/g.max.y,.59/Math.max(Math.abs(g.min.x),Math.abs(g.max.x)));return n.scale.setScalar(m),n.rotation.y=s?0:Math.PI,n}create(e,t,n=s=>s.clone(!0)){const s=n(this.templates.get(t+e));s.userData={limbs:[]};for(let a=0;a<4;a++)s.userData.limbs.push(s.getObjectByName(`chess-limb-${a}`));s.userData.weapon=s.getObjectByName("Chess weapon"),s.userData.attackArm=s.getObjectByName(e==="n"?"rider-limb-3":"chess-limb-3"),s.userData.attackArmRest=s.userData.attackArm.rotation.x,s.userData.facing=t==="w"?0:Math.PI,s.rotation.set(0,s.userData.facing,0);const r=new et(this.shadowGeometry,this.shadowMaterial);return r.name="contact-shadow",r.rotation.x=-Math.PI/2,r.position.y=.06,r.renderOrder=1,s.add(r),s}pieceImage(e,t){if(!this.images){this.images={};let n;try{n=new Kr({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),n.setSize(192,192,!1),n.setClearColor(0,0),n.toneMapping=Wr,n.toneMappingExposure=1.35;const s=new qr,r=new yo(-1.75,1.75,1.75,-1.75,.1,30);r.position.set(4,3.2,6),r.lookAt(0,1.45,0),s.add(new Yr(15004415,9075037,2.6));const a=new Ei(16772820,4);a.position.set(4,7,5),s.add(a);for(const[o,l]of this.templates){const c=l.clone(!0);o[0]==="w"&&(c.rotation.y=Math.PI),s.add(c),n.render(s,r),this.images[o]=n.domElement.toDataURL("image/png"),s.remove(c)}}catch{this.images={}}finally{n?.dispose(),n?.forceContextLoss()}}return this.images[t+e]||null}dispose(){for(const e of this.templates.values())e.traverse(t=>t.geometry?.dispose());for(const e of Object.values(this.materials))e.dispose();this.marbleWhite.dispose(),this.marbleBlack.dispose(),this.shadowTexture.dispose(),this.shadowMaterial.dispose(),this.shadowGeometry.dispose()}}const qf="abcdefgh";function id(i,e,t){const n=i.image,s=n.getContext("2d"),r=n.width,a=r/2,o=r*.29;return s.save(),s.globalAlpha=t,s.strokeStyle=e,s.lineWidth=r*.022,s.beginPath(),s.arc(a,a,o,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(a-o,a),s.lineTo(a+o,a),s.stroke(),s.beginPath(),s.arc(a,a,o*.34,0,Math.PI*2),s.stroke(),s.restore(),i.needsUpdate=!0,i}function Y1(i){const e=[];return i.split(" ")[0].split("/").forEach((t,n)=>{let s=0;for(const r of t){if(r>="1"&&r<="8"){s+=Number(r);continue}e.push({square:qf[s]+(8-n),type:r.toLowerCase(),color:r===r.toUpperCase()?"w":"b"}),s++}}),e}function jf(i){const e=i.isMesh?new et(i.geometry,i.material):i.isGroup?new vt:new St;e.name=i.name,e.position.copy(i.position),e.quaternion.copy(i.quaternion),e.scale.copy(i.scale),e.visible=i.visible,e.castShadow=i.castShadow,e.receiveShadow=i.receiveShadow,e.renderOrder=i.renderOrder,e.userData={...i.userData};for(const t of i.children)e.add(jf(t));return e}class K1{constructor(e){this.scene=e,this.library=new j1,this.pieces=new Map}set(e){const t=Y1(e),n=[...this.pieces.values()],s=new Map;for(const r of t){const a=Xf(r.square);let o=n.find(l=>l.square===r.square&&l.type===r.type&&l.color===r.color)||n.find(l=>l.type===r.type&&l.color===r.color);if(o&&n.splice(n.indexOf(o),1),!o){const l=this.library.create(r.type,r.color,jf);this.scene.add(l),o={type:r.type,color:r.color,root:l}}o.square=r.square,o.root.position.set(a.x,a.y,a.z),o.root.userData.square=r.square,s.set(r.square,o)}for(const r of n)r.root.removeFromParent();this.pieces=s}}function J1(i,e){let t;try{t=new Kr({antialias:!0})}catch{return i.innerHTML='<p class="chess-fallback">This browser cannot draw the 3D board. Tap the squares in the move panel.</p>',null}t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.toneMapping=Wr,t.toneMappingExposure=1.12,t.outputColorSpace=Tt;const n=document.createElement("div");n.className="chess-3d-view";const s=t.domElement;s.style.cssText="display:block;width:100%;border-radius:16px;touch-action:none;background:#1a0409",s.setAttribute("aria-label","3D chess board with the JesseWorld characters. Tap a character, then a lit square. Drag to turn the board."),n.append(s),i.append(n);const r=new qr;r.background=new qe("#1a0409"),r.add(new Yr(16771542,5902618,2.6));const a=new Ei(16773334,3.1);a.position.set(-14,26,18),r.add(a);const o=new Ei(16756920,1.7);o.position.set(16,12,-20),r.add(o);const l=new Ht(38,1,.1,200),c=new K1(r),h=[],u=[],d=id(Mr({base:"#f7edd6",vein:"#c8a878",shade:"#a88a5c",size:256,strength:1.5}),"#9c0f1c",.16),f=id(Mr({base:"#a3162a",vein:"#e0707f",shade:"#6a0714",size:256,strength:1.4}),"#f7edd6",.13);u.push(d,f);const p=new st({map:d,roughness:.34,metalness:.05}),y=new st({map:f,roughness:.4,metalness:.12}),g=new st({color:"#ffcb05",roughness:.32,metalness:.25,emissive:"#8a5c10",emissiveIntensity:.45}),m=new st({color:"#59d48f",roughness:.4,emissive:"#12673a",emissiveIntensity:.4});u.push(p,y,g,m);const S=new Mt(Sr-.06,.25,Sr-.06);u.push(S);for(let fe=1;fe<=8;fe++)for(const ze of qf){const k=ze+fe,ie=Xf(k),oe=new et(S,(ze.charCodeAt(0)+fe)%2?p:y);oe.position.set(ie.x,-.125,ie.z),oe.userData.square=k,oe.userData.base=oe.material,r.add(oe),h.push(oe)}const T=new st({color:"#a8121f",roughness:.36,metalness:.16}),x=new st({color:"#f7efe3",roughness:.3,metalness:.1}),b=new st({color:"#ffcb05",roughness:.24,metalness:.7});u.push(T,x,b);const E=1.6,M=8*Sr,w=M/2,v=(fe,ze,k,ie,oe)=>{const le=new et(fe,ze);return le.position.set(k,ie,oe),r.add(le),u.push(fe),le},_=()=>new Mt(M+E*2,1.05,E),A=()=>new Mt(E,1.05,M+E*2),P=fe=>new Mt(M+E*2,.16,fe),L=fe=>new Mt(fe,.16,M+E*2);for(const fe of[-1,1]){v(_(),T,0,-.45,fe*(w+E/2)),v(A(),T,fe*(w+E/2),-.45,0),v(P(.6),x,0,.06,fe*(w+E/2)),v(L(.6),x,fe*(w+E/2),.06,0);const ze=new vt;ze.position.set(0,.1,fe*(w+E/2));const k=new et(new Et(.95,.95,.22,28),x),ie=new et(new Et(.62,.62,.3,28),b);k.position.y=.02,ie.position.y=.08,ze.add(k,ie),r.add(ze)}const F=Mr({base:"#3a0810",vein:"#78202c",shade:"#1a0409",size:256,repeat:6,strength:1.3}),D=new st({map:F,roughness:.85,metalness:.05}),O=new Et(15.5,15.5,.6,48),B=new et(O,D);B.position.y=-1.25,r.add(B);const R=new ks(14.1,.16,8,72),G=new et(R,b);G.rotation.x=-Math.PI/2,G.position.y=-.94,r.add(G),u.push(F,D,O,R);let Q=0,N="w",K=1,de=null,Le=!1,Ne=0;function ne(){const fe=24*K;l.position.set(Math.sin(Q)*fe,18*K,Math.cos(Q)*fe),l.lookAt(0,.8,0)}ne(),s.addEventListener("pointerdown",fe=>{if(fe.isPrimary){de={x:fe.clientX,y:fe.clientY,startX:fe.clientX,startY:fe.clientY},Le=!1;try{s.setPointerCapture(fe.pointerId)}catch{}}}),s.addEventListener("pointermove",fe=>{de&&(Math.hypot(fe.clientX-de.startX,fe.clientY-de.startY)>10&&(Le=!0),Le&&(Q-=(fe.clientX-de.x)*.009,ne()),de.x=fe.clientX)}),s.addEventListener("pointerup",fe=>{if(!de||(de=null,Le))return;const ze=s.getBoundingClientRect(),k=new xg;l.updateMatrixWorld(),r.updateMatrixWorld(!0),k.setFromCamera(new _e((fe.clientX-ze.left)/ze.width*2-1,1-(fe.clientY-ze.top)/ze.height*2),l);const ie=[...c.pieces.values()].map(ce=>ce.root),oe=k.intersectObjects([...ie,...h],!0)[0];if(!oe)return;let le=oe.object;for(;le;){const ce=ie.find(Se=>Se===le);if(ce)return e(ce.userData.square);if(le.userData.square)return e(le.userData.square);le=le.parent}}),s.addEventListener("pointercancel",()=>{de=null}),s.addEventListener("wheel",fe=>{fe.preventDefault(),K=Math.max(.85,Math.min(1.55,K+fe.deltaY*.001)),ne()},{passive:!1});const he=document.createElement("div");he.className="chess-zoom";for(const[fe,ze,k]of[["+",-.12,"Zoom in"],["−",.12,"Zoom out"]]){const ie=document.createElement("button");ie.type="button",ie.textContent=fe,ie.setAttribute("aria-label",k),ie.addEventListener("click",()=>{K=Math.max(.85,Math.min(1.55,K+ze)),ne()}),he.append(ie)}n.append(he);function Pe(){const fe=Math.max(1,n.clientWidth);if(fe===Ne)return;Ne=fe;const ze=Math.round(fe*(window.innerWidth>900?.78:.92));t.setSize(fe,ze,!1),s.style.height=`${ze}px`,l.aspect=fe/ze,l.updateProjectionMatrix()}function Ae(fe){if(!n.isConnected){xe();return}Pe(),t.render(r,l),Ae.id=requestAnimationFrame(Ae)}Pe(),t.render(r,l),Ae.id=requestAnimationFrame(Ae);function xe(){cancelAnimationFrame(Ae.id),t.dispose(),t.forceContextLoss(),u.forEach(fe=>fe.dispose?.()),c.library.dispose(),n.remove()}return{update(fe,ze,k,ie){c.set(fe),ie!==N&&(N=ie,Q=ie==="b"?Math.PI:0,ne());for(const oe of h){const le=oe.userData.square;oe.material=le===ze?g:k.some(ce=>ce.to===le)?m:oe.userData.base}t.render(r,l)},dispose:xe}}const Z1={p:100,n:320,b:335,r:500,q:900,k:0};function sd(i){return i.isCheckmate()?i.turn()==="b"?-1e5:1e5:i.isDraw()?0:i.board().flat().filter(Boolean).reduce((e,t)=>{const n=t.type==="p"?(t.color==="b"?7-Number(t.square[1]):Number(t.square[1])-2)*5:0;return e+(t.color==="b"?1:-1)*(Z1[t.type]+n)},0)}function Q1(i){let e=-1/0,t=null;for(const n of i.moves({verbose:!0})){i.move(n);let s=sd(i);if(!i.isGameOver()){s=1/0;for(const r of i.moves({verbose:!0}))i.move(r),s=Math.min(s,sd(i)),i.undo()}i.undo(),s>e&&(e=s,t=n)}return t}function eS(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function So({trainer:i,onOpen:e=()=>{},onMessage:t=()=>{},onClose:n=()=>{}}){let s=null,r=!0,a=0,o=null;function l(u){return s?.readyState!==WebSocket.OPEN?!1:(s.send(JSON.stringify(u)),!0)}function c(){i&&l({type:"identify",token:fo(),name:i.name,appearance:to(i.look),level:i.level||1})}function h(){if(!r)return;let u;try{u=new WebSocket(eS())}catch{n("offline");return}s=u,u.addEventListener("open",()=>{!r||s!==u||(a=0,c(),e())}),u.addEventListener("message",d=>{let f;try{f=JSON.parse(d.data)}catch{return}f&&typeof f=="object"&&t(f)}),u.addEventListener("close",d=>{if(s===u&&(s=null,!!r)){if(d.code===4403){r=!1,n("blocked"),_i();return}n("closed"),a<3&&(a+=1,o=setTimeout(h,5e3))}}),u.addEventListener("error",()=>{})}return h(),{send:l,close(){r=!1,clearTimeout(o);const u=s;s=null;try{u?.close()}catch{}}}}const tS={p:"Pawn",r:"Rook",n:"Knight",b:"Bishop",q:"Queen",k:"King"};function nS(i){const e=i.active(),t=$n(),n=t?.gameId==="chess"&&t.mode==="online";return{html:`
      ${si("play")}
      <header class="screen-head">
        <span class="kicker">${Be.crown} Chess</span>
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
              <button class="btn small ghost" type="button" id="flip">${Be.refresh} Flip</button>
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
          <button class="btn primary wide" type="button" data-route="games" style="margin-top:14px">${Be.dice} Choose another game</button>
        </aside>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=P=>s.querySelector(P);let a=new El,o=null,l="w",c=null,h=!1,u=null,d=null,f=!1,p=!0,y=null,g=!1,m=null,S="";const T=()=>n?!o||!m?[]:(m.legal||[]).filter(P=>P.from===o):o?a.moves({square:o,verbose:!0}):[],x=()=>n?m?.color||null:"w",b=()=>!!(m?.seats?.w&&m?.seats?.b),E=()=>!!(m&&m.color&&b()&&!m.result&&m.turn===m.color);function M(){d?.update(a.fen(),o,T(),l);let P;if(!f)P="Setting up the board…";else if(n)S?P=S:g?m?m.result?P=m.result:b()?m.color?m.turn===m.color?P=`Your turn · you play ${m.color==="w"?"White":"Black"}${m.check?" · Check!":""}`:P=`Opponent is thinking…${m.check?" · Check!":""}`:P="The chess table is full. You are watching this game.":P="Waiting for another trainer to join the chess table…":P="Looking for the chess table…":P="Connecting to the game server…";else{const R=a.turn()==="w"?"White":"Black";P=c||(h?"The island champion is thinking…":`${R} to move${a.isCheck()?" · Check!":""}`)}const L=r("#turn");L.textContent=P,L.classList.toggle("is-over",n?!!m?.result:!!c);const F=x();r("#side").textContent=F==="b"?"Black":F==="w"?"White":"Watching";const D=o?a.get(o):null,O=T();r("#picked").textContent=D?`${tS[D.type]} on ${o} · ${O.length} move${O.length===1?"":"s"}`:n?E()?"Tap your character to start.":"Wait for your turn.":"Tap a character to start.";const B=n?m?.history||[]:a.history();r("#history").textContent=B.length?B.map((R,G)=>`${G%2===0?`${Math.floor(G/2)+1}. `:""}${R}`).join(" "):"No moves yet.",r("#new-game").textContent=n?m?.result?"Rematch":"Resign":"New game"}function w(){return a.isCheckmate()?c=`${a.turn()==="w"?"Black":"White"} wins by checkmate`:a.isDraw()?c="Draw":a.isGameOver()&&(c="Game over"),!!c}function v(){h=!0,M(),u=setTimeout(()=>{u=null;const P=Q1(a);P&&a.move(P),h=!1,M(),w(),M(),i.toast("Your turn.")},550)}function _(P){if(!f)return;if(n){if(!E())return;const F=T();if(o&&o!==P&&F.some(O=>O.to===P)){y?.send({type:"chessMove",from:o,to:P,promotion:"q"}),o=null,M();return}const D=a.get(P);o=D&&D.color===m.color?P:null,M();return}if(c||h||!a)return;if(o&&T().some(F=>F.to===P)){a.move({from:o,to:P,promotion:"q"}),o=null,M(),w()?M():v();return}const L=a.get(P);o=L&&L.color===a.turn()?P:null,M()}const A=r("#chess-host");A.innerHTML='<div class="chess-loading" role="status">Placing the JesseWorld characters…</div>',setTimeout(()=>{A.isConnected&&(A.innerHTML="",d=J1(A,_),f=!0,M())},30),n&&(y=So({trainer:e,onOpen(){g=!0,S="",y?.send({type:"chessJoin"}),M()},onMessage(P){if(p)if(P.type==="chessState"){m=P,S="";try{a=new El(P.fen)}catch{}if(c=P.result||null,P.color&&(l=P.color),o){const L=a.get(o);(!L||L.color!==P.color)&&(o=null)}M()}else P.type==="chessError"&&(S=P.error||"That move is not allowed.",i.toast(S),M())},onClose(){g=!1,p&&M()}})),r("#new-game").addEventListener("click",()=>{if(n){if(!m)return;y?.send({type:m.result?"chessRematch":"chessResign"});return}clearTimeout(u),u=null,a=new El,o=null,l="w",c=null,h=!1,M(),i.toast("New game. White starts.")}),r("#flip").addEventListener("click",()=>{l=l==="w"?"b":"w",M()}),M(),this.destroy=()=>{p=!1,clearTimeout(u),n&&(y?.send({type:"chessLeave"}),y?.close(),y=null),d?.dispose(),d=null}}}}const As=["red","yellow","green","blue"],Vi={red:"Red",yellow:"Yellow",green:"Green",blue:"Blue",wild:"Wild"},iS=["skip","reverse","draw2"];function lo(i){return{skip:"Skip",reverse:"Reverse",draw2:"Draw two",wild:"Wild",wild4:"Wild draw four"}[i]||i}function sS(i){return{skip:"⊘",reverse:"⇄",draw2:"+2",wild4:"+4"}[i]||i}function Si(i){return!!i&&i.color==="wild"}function rS(){const i=[];let e=0;for(const t of As){i.push({id:e++,color:t,value:"0"});for(let n=1;n<=9;n++)i.push({id:e++,color:t,value:String(n)}),i.push({id:e++,color:t,value:String(n)});for(const n of iS)i.push({id:e++,color:t,value:n}),i.push({id:e++,color:t,value:n})}for(let t=0;t<4;t++)i.push({id:e++,color:"wild",value:"wild"}),i.push({id:e++,color:"wild",value:"wild4"});return i}function Yf(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function Mo(i,e,t){return!i||!e?!1:Si(i)?!0:i.color===t||i.value===e.value}function rd(i){const e=Yf(rS()),t=i.map(()=>[]);for(let s=0;s<7;s++)for(const r of t)r.push(e.pop());let n=e.pop();for(;n&&Si(n);)e.unshift(n),n=e.pop();return{names:i.slice(),deck:e,discard:[n],hands:t,turn:0,dir:1,currentColor:n.color,phase:"play",drawnId:null,over:null,log:[`The first card is ${Vi[n.color]} ${lo(n.value)}.`]}}function Kf(i,e=1){const t=i.hands.length;return((i.turn+i.dir*e)%t+t)%t}function Bi(i,e=1){i.turn=Kf(i,e)}function Jf(i){if(!i.deck.length){const e=i.discard.slice(0,-1);if(!e.length)return null;i.deck=Yf(e),i.discard=i.discard.slice(-1)}return i.deck.pop()||null}function co(i){return i.discard[i.discard.length-1]}function za(i,e,t,n){if(i.over)return{ok:!1,reason:"The game is over."};if(i.turn!==e)return{ok:!1,reason:"It is not your turn."};const s=i.hands[e],r=s.findIndex(c=>c.id===t);if(r<0)return{ok:!1,reason:"That card is not in your hand."};const a=s[r];if(!Mo(a,co(i),i.currentColor))return{ok:!1,reason:"That card does not match the table."};const o=Kf(i);s.splice(r,1),i.discard.push(a);const l=Si(a)?As.includes(n)?n:As[0]:a.color;if(i.currentColor=l,i.phase="play",i.drawnId=null,i.log.unshift(`${i.names[e]} played ${Si(a)?`${lo(a.value)} and chose ${Vi[l]}`:`${Vi[a.color]} ${lo(a.value)}`}.`),!s.length)return i.over={winner:e},i.log.unshift(`${i.names[e]} wins the round!`),{ok:!0,card:a};if(a.value==="skip")i.log.unshift(`${i.names[o]} loses a turn.`),Bi(i,2);else if(a.value==="reverse")i.dir*=-1,i.log.unshift("The turn order turns around."),Bi(i,1);else if(a.value==="draw2"||a.value==="wild4"){const c=a.value==="draw2"?2:4,h=[];for(let u=0;u<c;u++){const d=Jf(i);d&&h.push(d)}i.hands[o].push(...h),i.log.unshift(`${i.names[o]} draws ${c} and loses a turn.`),Bi(i,2)}else Bi(i,1);return{ok:!0,card:a}}function ad(i,e){if(i.over)return{ok:!1,reason:"The game is over."};if(i.turn!==e)return{ok:!1,reason:"It is not your turn."};if(i.phase==="afterDraw")return{ok:!1,reason:"Play the card you drew, or pass."};const t=Jf(i);return t?(i.hands[e].push(t),i.log.unshift(`${i.names[e]} draws a card.`),Mo(t,co(i),i.currentColor)?(i.phase="afterDraw",i.drawnId=t.id,{ok:!0,card:t,playable:!0}):(i.log.unshift(`${i.names[e]} has no play and passes.`),Bi(i,1),{ok:!0,card:t,playable:!1,pass:!0})):(i.log.unshift(`${i.names[e]} cannot draw. The turn passes.`),Bi(i,1),{ok:!0,card:null,pass:!0})}function od(i,e){return i.over?{ok:!1,reason:"The game is over."}:i.turn!==e?{ok:!1,reason:"It is not your turn."}:i.phase!=="afterDraw"?{ok:!1,reason:"You can only pass after a draw."}:(i.log.unshift(`${i.names[e]} passes.`),i.phase="play",i.drawnId=null,Bi(i,1),{ok:!0})}function ld(i,e){if(Si(i))return i.value==="wild4"?3:2;let t=i.value==="draw2"?9:i.value==="skip"||i.value==="reverse"?7:5;return i.color===e.currentColor&&(t+=2),t}function aS(i,e){const t=i.hands[e],n=i.discard[i.discard.length-1],s=t.filter(r=>Mo(r,n,i.currentColor));return s.length?s.reduce((r,a)=>ld(a,i)>ld(r,i)?a:r,s[0]):null}function cd(i,e){const t=Object.fromEntries(As.map(n=>[n,0]));for(const n of i.hands[e])t[n.color]!==void 0&&(t[n.color]+=1);return As.reduce((n,s)=>t[s]>t[n]?s:n,As[0])}const Fc={red:[6,4,58,37],yellow:[25,26,81,135],green:[1,2,43,114],blue:[7,8,54,131],wild:[133,151]},oS={1:"Bulbasaur",2:"Ivysaur",4:"Charmander",6:"Charizard",7:"Squirtle",8:"Wartortle",25:"Pikachu",26:"Raichu",37:"Vulpix",43:"Oddish",54:"Psyduck",58:"Growlithe",81:"Magnemite",114:"Tangela",131:"Lapras",133:"Eevee",135:"Jolteon",151:"Mew"},ud="jesse-uno-pokemon-names-v1",Bc=new Map(Object.entries(oS).map(([i,e])=>[Number(i),e]));function Zf(i){const e=Fc[i.color]||Fc.wild;return e[Math.abs(i.id)%e.length]}function zc(i){return`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`}function lS(i){return Bc.get(Zf(i))||"Pokémon"}let Ha=null;function cS(){return Ha||(Ha=(async()=>{try{const t=JSON.parse(localStorage.getItem(ud)||"null");if(t&&typeof t=="object"&&Object.keys(t).length){for(const[n,s]of Object.entries(t))Bc.set(Number(n),String(s));return!0}}catch{}const i=[...new Set(Object.values(Fc).flat())],e={};await Promise.all(i.map(async t=>{try{const n=await fetch(`https://pokeapi.co/api/v2/pokemon/${t}`);if(!n.ok)return;const s=await n.json();if(!s?.name)return;const r=s.name.charAt(0).toUpperCase()+s.name.slice(1);Bc.set(t,r),e[t]=r}catch{}}));try{Object.keys(e).length&&localStorage.setItem(ud,JSON.stringify(e))}catch{}return!0})(),Ha)}const uS=["Blue","Leaf","Ace"],hS=i=>i.value==="wild"?"★":sS(i.value);function hd(i){const e=hS(i);return`<span class="uno-poke"><img src="${zc(Zf(i))}" alt="" width="96" height="96" loading="lazy" decoding="async" /></span><span class="uno-corner">${e}</span><span class="uno-corner b">${e}</span>`}function dd(i,e={}){const t=`${lS(i)} · ${Vi[i.color]} ${lo(i.value)}`,n=`uno-card c-${i.color}${e.playable?" is-playable":""}${e.dim?" is-dim":""}`;return e.button?`<button type="button" class="${n}" data-card="${i.id}" aria-label="${t}" title="${t}">${hd(i)}</button>`:`<span class="${n}" role="img" aria-label="${t}" title="${t}">${hd(i)}</span>`}function fd(){return'<span class="uno-card back"><span class="uno-back-ball"></span></span>'}const pd=i=>i==="draw4"?"wild4":i;function dS(i){const e=i.active(),t=$n(),n=t?.gameId==="uno"&&t.mode==="online";return{html:`
      ${si("play")}
      <header class="screen-head">
        <span class="kicker">${Be.cards} Pokémon UNO</span>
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
              <button class="btn small ghost" type="button" id="draw-btn">${Be.plus} Draw a card</button>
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
          <button class="btn primary wide" type="button" id="new-game" style="margin-top:14px">${n?"Leave table":`${Be.refresh} New game`}</button>
          <button class="btn ghost wide" type="button" data-route="games" style="margin-top:10px">${Be.dice} Choose another game</button>
        </aside>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=R=>s.querySelector(R);let a=n?[e.name,"Waiting…"]:[e.name,...uS],o=rd(a),l=null,c=null,h=!0,u=null,d=!1,f=null,p="",y=[],g=0;n&&(o={names:a,hands:[[],[]],deck:[],discard:[],turn:0,dir:1,currentColor:null,phase:"play",drawnId:null,over:null,log:y,online:{started:!1,seat:-1,pendingUno:null,pendingDrawFour:null}});const m=()=>o.turn===0&&!o.over&&(!n||!!(f?.started&&o.online.seat>=0)),S=R=>n?o.phase==="afterDraw"&&R.id!==o.drawnId||o.online.pendingDrawFour&&o.online.pendingDrawFour.victim===o.online.seat?!1:!!R.playable:o.phase==="afterDraw"?R.id===o.drawnId:Mo(R,co(o),o.currentColor);function T(){r("#seats").innerHTML=o.hands.map((R,G)=>{if(G===0)return"";const Q=Array.from({length:Math.min(R.length,5)},(N,K)=>`<span class="uno-fan-card" style="margin-left:${K?"-16px":"0"}">${fd()}</span>`).join("");return`<div class="uno-seat${o.turn===G&&!o.over?" is-turn":""}">
            <div class="uno-who">${i.esc(a[G])}${R.length===1?' <span class="uno-call">UNO!</span>':""}</div>
            <div class="uno-fan">${Q}</div>
            <div class="uno-count">${R.length} card${R.length===1?"":"s"}</div>
          </div>`}).join("")}function x(){r("#draw-pile").innerHTML=`${fd()}<span class="uno-deck-count">${o.deck.length}</span>`;const R=co(o);r("#discard-pile").innerHTML=R?dd(R):"";const G=o.currentColor,Q=r("#colour-chip");Q.className=`uno-pile-label${G?` c-${G}`:""}`,Q.textContent=Vi[G]||"",r("#colour-name").textContent=Vi[G]||"—"}function b(){const R=o.hands[0];if(n&&o.online.seat<0){r("#hand").innerHTML=`<p class="sub" style="margin:0">${i.esc(p||"Looking for the UNO table…")}</p>`,r("#hand-count").textContent="",r("#draw-btn").disabled=!0,r("#pass-btn").disabled=!0,E();return}r("#hand").innerHTML=R.length?R.map(G=>dd(G,{button:!0,playable:m()&&S(G),dim:m()&&!S(G)})).join(""):'<p class="sub" style="margin:0">No cards in your hand yet.</p>',r("#hand-count").textContent=`${R.length} card${R.length===1?"":"s"} left`,r("#draw-btn").disabled=!m()||o.phase==="afterDraw",r("#pass-btn").disabled=!m()||o.phase!=="afterDraw",E()}function E(){if(!n)return;const R=o.online.pendingDrawFour,G=R&&R.victim===o.online.seat,Q=o.online.seat;r("#uno-call").hidden=!(Q>=0&&o.online.pendingUno===Q&&o.hands[0].length===1),r("#uno-catch").hidden=!(Q>=0&&o.online.pendingUno!==null&&o.online.pendingUno!==void 0&&o.online.pendingUno!==Q&&m()),r("#uno-accept").hidden=!G,r("#uno-challenge").hidden=!G}function M(){return p||(o.over?o.over.text||(o.over.winner==null?"The round is a tie.":`${a[o.over.winner]} wins the round!`):n&&(!f||!f.started||o.online.seat<0)?f?.started?"A UNO table is already in play. Waiting for it to close…":"Waiting for a second trainer to join the UNO table…":o.online?.pendingDrawFour?.victim===o.online?.seat?"You must accept or challenge the Wild +4.":o.turn===0?o.phase==="afterDraw"?"You drew a card. Play it or pass.":"Your turn":`${a[1]||"Opponent"} is thinking…`)}function w(){const R=r("#turn");R.textContent=M(),R.classList.toggle("is-over",!!o.over),r("#log").innerHTML=o.log.slice(0,10).map(G=>`<p>${i.esc(G)}</p>`).join("")}function v(){T(),x(),b(),w()}function _(){clearTimeout(l),l=null,!(n||o.over||o.turn===0)&&(v(),l=setTimeout(A,700))}function A(){if(l=null,n||o.over||o.turn===0)return;const R=o.turn,G=aS(o,R);if(G)za(o,R,G.id,Si(G)?cd(o,R):null);else{const Q=ad(o,R);if(Q.ok&&Q.playable&&o.turn===R){const N=o.hands[R].find(de=>de.id===o.drawnId);(N?za(o,R,N.id,Si(N)?cd(o,R):null):{ok:!1}).ok||od(o,R)}}if(v(),o.over){i.toast(a[o.over.winner]===e.name?"You win the round!":`${a[o.over.winner]} wins the round.`);return}_()}function P(){if(v(),o.over){i.toast("You win the round!");return}_()}function L(R){return!u||!d?!1:u.send(R)}function F(){!h||!d||!n||L({type:"unoPresence"})}function D(R){const G=Array.isArray(R.players)?R.players:[],Q=Number.isInteger(R.seat)?R.seat:-1,N=!!R.started,K=Q>=0?G[Q]:null,de=Q>=0?G[1-Q]:null,Le=Q>=0&&Array.isArray(R.hand)?R.hand.map((he,Pe)=>({id:Pe,color:he.color,value:pd(he.value),playable:Array.isArray(R.canPlay)?!!R.canPlay[Pe]:!0})):[],Ne=R.top?{id:0,color:R.top.color,value:pd(R.top.value)}:null,ne=de?.count??(Q<0&&G[0]&&G[0].count||0);a=[K?.name||e.name,de?.name||"Online trainer"],y=y.slice(),R.log&&y[0]!==R.log&&y.unshift(String(R.log)),R.result&&y[0]!==String(R.result)&&y.unshift(String(R.result)),o={names:a,hands:[Le,Array.from({length:ne},()=>({id:0,color:"wild",value:"wild"}))],deck:Array.from({length:Number.isFinite(R.deckCount)?R.deckCount:0}),discard:Ne?[Ne]:[],turn:Q>=0&&R.turn===Q?0:1,dir:1,currentColor:R.color||Ne?.color||null,phase:R.drawnIndex!==null&&R.drawnIndex!==void 0&&Q>=0&&R.turn===Q?"afterDraw":"play",drawnId:R.drawnIndex??null,over:R.result?{winner:null,text:String(R.result)}:null,log:y,online:{started:N,seat:Q,pendingUno:R.pendingUno??null,pendingDrawFour:R.pendingDrawFour||null}},f=R,p="",o.log=y,v()}function O(R){if(h){if(R.type==="unoState"){const G=Array.isArray(R.players)?R.players:[];if((Number.isInteger(R.seat)?R.seat:-1)>=0){D(R);return}if(R.started){f=R,p="A UNO table is already in play. Waiting for it to close…",v();return}if(R.locked){p="A UNO table is already in play. Waiting for it to close…",v();return}G.length?Date.now()-g>900&&(g=Date.now(),L({type:"unoJoin"})):Date.now()-g>900&&(g=Date.now(),L({type:"unoCreate",ai:!1})),p=p||"Looking for the UNO table…",v();return}if(R.type==="unoError"){const G=R.error||"The server refused that action.";/already hosted/i.test(G)||/No open/i.test(G)?(p="A UNO table is already in play. Waiting for it to close…",g=Date.now(),v()):(p=G,i.toast(G),v())}}}function B(R){if(!m())return;if(!S(R)){i.toast(o.phase==="afterDraw"?"Play the card you drew, or pass.":"That card does not match the table.");return}if(Si(R)){c=R.id,r("#colour").hidden=!1;return}if(n){L({type:"unoPlay",index:R.id,color:R.color});return}const G=za(o,0,R.id,null);if(!G.ok){i.toast(G.reason);return}P()}if(r("#hand").addEventListener("click",R=>{const G=R.target.closest("button[data-card]");if(!G)return;const Q=o.hands[0].find(N=>String(N.id)===G.dataset.card);Q&&B(Q)}),r("#colour-grid").innerHTML=["red","yellow","green","blue"].map(R=>`<button type="button" class="uno-colour-btn c-${R}" data-colour="${R}">${Vi[R]}</button>`).join(""),r("#colour-grid").addEventListener("click",R=>{const G=R.target.closest("button[data-colour]");if(!G||c===null)return;const Q=c;if(c=null,r("#colour").hidden=!0,n){L({type:"unoPlay",index:Q,color:G.dataset.colour});return}const N=za(o,0,Q,G.dataset.colour);if(!N.ok){i.toast(N.reason);return}P()}),r("#colour-cancel").addEventListener("click",()=>{c=null,r("#colour").hidden=!0}),r("#draw-btn").addEventListener("click",()=>{if(!m())return;if(n){if(o.phase==="afterDraw")return;L({type:"unoDraw"});return}const R=ad(o,0);if(!R.ok){i.toast(R.reason);return}v(),R.pass?(i.toast(R.card?"You cannot play that card. The turn passes.":"No cards left to draw."),_()):i.toast("That card can be played. Tap it, or pass.")}),r("#pass-btn").addEventListener("click",()=>{if(!m())return;if(n){if(o.phase!=="afterDraw")return;L({type:"unoPass"});return}const R=od(o,0);if(!R.ok){i.toast(R.reason);return}v(),_()}),r("#uno-call").addEventListener("click",()=>{n&&L({type:"unoCall"})}),r("#uno-catch").addEventListener("click",()=>{n&&L({type:"unoCatch"})}),r("#uno-accept").addEventListener("click",()=>{n&&L({type:"unoAcceptFour"})}),r("#uno-challenge").addEventListener("click",()=>{n&&L({type:"unoChallenge"})}),r("#new-game").addEventListener("click",()=>{if(n){L({type:"unoLeave"}),i.go("games");return}clearTimeout(l),l=null,o=rd(a),c=null,r("#colour").hidden=!0,v(),i.toast("New round. You start.")}),n){u=So({trainer:e,onOpen(){d=!0,p="",F()},onMessage:O,onClose(){d=!1,p="The game server connection closed. Trying to reconnect…",h&&v()}});const R=setInterval(()=>{!h||!d||f?.started&&o.online.seat>=0||F()},2500);this.destroy=()=>{h=!1,clearTimeout(l),clearInterval(R),l=null,L({type:"unoLeave"}),u?.close(),u=null}}else this.destroy=()=>{h=!1,clearTimeout(l),l=null};v(),cS().then(()=>{h&&v()})}}}const bs=100,Qf=[[1,38],[4,14],[9,31],[21,42],[28,84],[36,44],[51,67],[71,91],[80,100]],ep=[[16,6],[47,26],[49,11],[56,53],[62,19],[64,60],[87,24],[93,73],[95,75],[98,78]];function uo(i){const e=Math.floor((i-1)/10),t=(i-1)%10;return{x:(e%2===0?9-t:t)*2-9,z:9-e*2}}const md=Object.fromEntries(Qf),gd=Object.fromEntries(ep);function fS(i){return md[i]?{square:md[i],kind:"ladder"}:gd[i]?{square:gd[i],kind:"snake"}:null}const pS=6;function mS(){return 1+Math.floor(Math.random()*pS)}function vd(i){return{names:i.slice(),positions:i.map(()=>1),turn:0,dice:null,over:null,log:["Everyone starts on square 1. Roll the dice to move."]}}function gS(i,e,t=mS()){if(i.over)return{ok:!1,reason:"The game is over."};if(i.turn!==e)return{ok:!1,reason:"It is not your turn."};const n=i.names[e],s=i.positions[e],r=s+t>=bs,a=r?bs:s+t;i.dice=t,i.positions[e]=a,i.log.unshift(r?`${n} rolls ${t} and reaches the top square!`:`${n} rolls ${t} and moves to square ${a}.`);let o=null;if(!r){const l=fS(a);l&&(o=l.square,i.positions[e]=l.square,i.log.unshift(l.kind==="ladder"?`${n} climbs a ladder to square ${l.square}.`:`${n} slides down a snake to square ${l.square}.`))}return i.positions[e]===bs?(i.over={winner:e},i.log.unshift(`${n} wins the race!`),{ok:!0,die:t,from:s,landing:a,jump:o,to:bs,over:i.over}):(i.turn=(e+1)%i.names.length,{ok:!0,die:t,from:s,landing:a,jump:o,to:i.positions[e]})}const vS=8.8,_d=[5214010,8018476,4156223,9062954,7043637,3099199,10127930,5913178,3824250,6973994];function _S(i){const e=new vt,t=new st({color:i,roughness:.55}),n=new st({color:new qe(i).multiplyScalar(.72),roughness:.62}),s=new et(new Lt(.24,14,12),t);s.scale.set(1.05,.72,1.5),s.position.set(0,.17,.05);const r=new et(new Lt(.18,12,10),n);r.scale.set(.92,.42,1.32),r.position.set(0,.09,.14),e.add(s,r);const a=new st({color:15986652,roughness:.35}),o=new st({color:1315860,roughness:.3});for(const u of[-1,1]){const d=new et(new Lt(.06,10,8),a);d.position.set(u*.17,.25,.15);const f=new et(new Lt(.03,8,6),o);f.position.set(u*.2,.255,.2),e.add(d,f)}const l=new vt,c=new st({color:13711954,roughness:.5}),h=new et(new Et(.012,.018,.2,6),c);h.rotation.x=Math.PI/2,h.position.z=.1,l.add(h);for(const u of[-1,1]){const d=new et(new Et(.009,.012,.12,6),c);d.rotation.set(Math.PI/2,0,u*.4),d.position.set(u*.035,0,.24),l.add(d)}return l.position.set(0,.1,.2),e.add(l),e.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),e.scale.setScalar(1.3),{group:e,tongue:l}}function yS(){const i=document.createElement("canvas");i.width=i.height=1200;const e=i.getContext("2d"),t=(r,a,o)=>{e.save(),e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.clip(),e.fillStyle="#f7f4ec",e.fillRect(r-o,a-o,o*2,o*2),e.fillStyle="#e6473b",e.fillRect(r-o,a-o,o*2,o),e.fillStyle="#1f2733",e.fillRect(r-o,a-o*.2,o*2,o*.4),e.restore(),e.beginPath(),e.arc(r,a,o*.46,0,Math.PI*2),e.fillStyle="#1f2733",e.fill(),e.beginPath(),e.arc(r,a,o*.3,0,Math.PI*2),e.fillStyle="#f7f4ec",e.fill(),e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.lineWidth=Math.max(2,o*.16),e.strokeStyle="#1f2733",e.stroke()},n=["#26313f","#1f3742","#2d2a42","#3a3327"];e.textBaseline="middle";for(let r=1;r<=100;r++){const a=uo(r),o=(a.x+10)*60-60,l=(a.z+10)*60-60,c=Math.floor((r-1)/10),h=(r-1)%10,u=n[(c+h)%2+c%2*2];e.fillStyle=u,e.fillRect(o,l,120,120),e.fillStyle="#8fa2bb3d",e.fillRect(o+5,l+5,110,110),e.fillStyle=u,e.fillRect(o+8,l+8,104,104);const d=e.createLinearGradient(o,l,o,l+120);d.addColorStop(0,"#ffffff1f"),d.addColorStop(1,"#05070d59"),e.fillStyle=d,e.fillRect(o+8,l+8,104,104),t(o+92,l+94,17),e.fillStyle="#ece2cd",e.beginPath(),e.roundRect?e.roundRect(o+14,l+14,r>9?68:52,46,12):e.rect(o+14,l+14,r>9?68:52,46),e.fill(),e.fillStyle="#1b2333",e.font="bold 30px system-ui, sans-serif",e.fillText(String(r),o+23,l+38),(r===1||r===100)&&(e.fillStyle=r===100?"#ff8b79":"#7ee6a6",e.font="bold 15px system-ui, sans-serif",e.fillText(r===100?"FINISH":"START",o+16,l+74)),e.strokeStyle="#0b1220",e.lineWidth=4,e.strokeRect(o+2,l+2,116,116)}const s=new mo(i);return s.colorSpace=Tt,s.anisotropy=8,s}function xS(){const i=document.createElement("canvas");i.width=i.height=1024;const e=i.getContext("2d");e.fillStyle="#c9c4b6",e.fillRect(0,0,1024,1024),e.fillStyle="#a92e26",e.fillRect(0,0,1024,512),e.fillStyle="#1f2733",e.fillRect(0,480,1024,64),e.beginPath(),e.arc(512,512,492,0,Math.PI*2),e.lineWidth=30,e.strokeStyle="#1f2733",e.stroke();const t=new mo(i);t.colorSpace=Tt,t.anisotropy=8;const n=new st({color:2041651,roughness:.9});return new et(new Et(13.5,13.9,.4,64),[n,new st({map:t,roughness:.85}),n])}const Er=[{id:25,name:"Pikachu"},{id:133,name:"Eevee"},{id:54,name:"Psyduck"},{id:151,name:"Mew"}],Hc=new Mt(1,1,1);function bS(i,e,t,n,s,r,a,o){const l=new et(Hc,o);return l.position.set(e,t,n),l.scale.set(s,r,a),i.add(l),l}function SS(){const i=new vt;i.name="Six-sided board die";const e=1.65,t=e/2,n=new st({color:16773327,roughness:.6});bS(i,0,0,0,e,e,e,n);const s={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]},r=new Lt(.105,10,8),a=new st({color:4795688,roughness:.6});for(const[o,l,c]of[[1,"y",1],[6,"y",-1],[3,"z",1],[4,"z",-1],[2,"x",1],[5,"x",-1]])for(const[h,u]of s[o]){const d=new et(r,a),f=c*(t+.005);l==="y"&&(d.position.set(h*.43,f,u*.43),d.scale.y=.22),l==="z"&&(d.position.set(h*.43,u*.43,f),d.scale.z=.22),l==="x"&&(d.position.set(f,u*.43,h*.43),d.scale.x=.22),i.add(d)}return i.rotation.y=.2,i}function MS(i){return i===6?{x:Math.PI,y:0,z:0}:i===3?{x:-Math.PI/2,y:0,z:0}:i===4?{x:Math.PI/2,y:0,z:0}:i===2?{x:0,y:0,z:Math.PI/2}:i===5?{x:0,y:0,z:-Math.PI/2}:{x:0,y:0,z:0}}function ES(){const i=new qr;i.background=new qe(1712688);const e=new vt;i.add(e),i.add(new Yr(16777215,10860705,2.1));const t=new Ei(16773334,2.2);t.position.set(10,40,15),t.target.position.set(0,8,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:80}),t.shadow.normalBias=.03,i.add(t,t.target);const n=yS(),s=new st({color:1778224,roughness:.6}),r=new st({color:2831428,roughness:.9}),a=new st({map:n,roughness:.82}),o=new et(new Mt(21,1.1,21),[s,s,r,s,s,s]);o.position.set(0,7.65,0),e.add(o);for(let x=1;x<=100;x++){const b=uo(x),E=new Mt(1.94,.3,1.94),M=E.attributes.uv;for(let v=8;v<12;v++)M.setXY(v,(b.x-1+M.getX(v)*2+10)/20,(1-b.z+M.getY(v)*2+8)/20);const w=new et(E,[r,r,a,r,r,r]);w.position.set(b.x,8.35,b.z),w.castShadow=w.receiveShadow=!0,e.add(w)}const l=xS();l.position.set(0,6.78,0),l.receiveShadow=!0,e.add(l);const c=[2831168,3884631,2304565].map(x=>new st({color:x,roughness:1})),h=new Mt(.5,.55,.5);for(let x=0;x<42;x++)for(const b of[-1,1])for(const E of["x","z"]){const M=new et(h,c[x%3]);M.position.set(E==="x"?-10.25+x*.5:b*10.5,8.13,E==="z"?-10.25+x*.5:b*10.5),M.castShadow=M.receiveShadow=!0,e.add(M)}const u=x=>{const b=uo(x);return new z(b.x,vS,b.z)},d=new Lt(1,10,8),f=new St,p=[],y=[];for(const[x,[b,E]]of ep.entries()){const M=u(b),w=u(E),v=M.clone().lerp(w,.5),_=_d[x%_d.length];v.x+=x%2?1.5:-1.5;const A=new vf([M,v,w]),P=Math.max(16,Math.ceil(A.getLength()/.1)),L=new nu(d,new st({color:new qe(_).multiplyScalar(.84),roughness:.6}),P+1),F=[];for(let B=0;B<=P;B++){const R=B/P,G=.21*(1-.58*R),Q=A.getTangent(R);F.push({t:R,thickness:G,point:A.getPoint(R),side:new z(-Q.z,0,Q.x).normalize()}),f.position.copy(F[B].point),f.scale.set(G*1.2,G,G*1.2),f.updateMatrix(),L.setMatrixAt(B,f.matrix)}L.castShadow=L.receiveShadow=!0,e.add(L),p.push({body:L,rings:F,phase:x*.9});const{group:D,tongue:O}=_S(_);D.position.set(M.x,8.5,M.z),D.rotation.y=Math.atan2(w.x-M.x,w.z-M.z),e.add(D),y.push({tongue:O,phase:x*.8})}const g=new st({color:8080171}),m=new st({color:16765046});for(const[x,b]of Qf){const E=u(x),M=u(b),w=M.clone().sub(E),v=w.length(),_=new vt;_.position.copy(E.clone().lerp(M,.5)),_.position.y=9.12,_.rotation.y=Math.atan2(w.x,w.z);for(const P of[-1,1]){const L=new et(Hc,g);L.scale.set(.1,.1,v),L.position.x=P*.36,_.add(L)}const A=Math.ceil(v/.65);for(let P=0;P<=A;P++){const L=new et(Hc,m);L.scale.set(.8,.08,.1),L.position.z=-v/2+P/A*v,_.add(L)}e.add(_)}const S=SS();return S.position.set(-8,9.4,11.7),e.add(S),{scene:i,models:e,animate:(x=0)=>{for(const{tongue:b,phase:E}of y)b.position.z=.2+Math.max(0,Math.sin(x*3.2+E))*.1;for(const{body:b,rings:E,phase:M}of p){for(let w=0;w<E.length;w++){const v=E[w],_=Math.sin(v.t*7-x*2.1+M);f.position.copy(v.point).addScaledVector(v.side,_*(.08+.3*v.t)),f.position.y+=Math.cos(v.t*7-x*2.1+M)*.02,f.scale.set(v.thickness*1.2,v.thickness,v.thickness*1.2),f.updateMatrix(),b.setMatrixAt(w,f.matrix)}b.instanceMatrix.needsUpdate=!0}},die:S}}const Ga=new z(0,8,0),yd=[[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]];function Tl(i,e){const t=uo(e),[n,s]=yd[i%yd.length];return new z(t.x+n,8.51,t.z+s)}function wS(i,e){const t=new vt,n=new et(new Et(.62,.72,.16,24),new st({color:2373708,roughness:.55}));n.position.y=.08,n.castShadow=n.receiveShadow=!0;const s=new et(new ks(.64,.06,8,28),new st({color:e,roughness:.35,metalness:.3}));s.rotation.x=Math.PI/2,s.position.y=.17;const r=new Pf().load(i,void 0,void 0,()=>{});r.colorSpace=Tt,r.magFilter=Jt;const a=new Jm(new cf({map:r,transparent:!0,depthWrite:!1}));return a.scale.set(2,2,1),a.center.set(.5,.16),a.position.y=1.05,t.add(n,s,a),t.userData={sprite:a,texture:r,queue:[],walking:!1,onIdle:null,guard:null,seat:0},t}function TS(i){let e;try{e=new Kr({antialias:!0})}catch{return i.innerHTML='<p class="sl-fallback">This browser cannot draw the 3D table. Use a newer browser to play.</p>',null}e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.shadowMap.type=Fd,e.toneMapping=Wr;const t=document.createElement("div");t.className="sl-canvas",t.append(e.domElement),i.append(t);const{scene:n,animate:s,die:r}=ES(),a=new Ht(42,1,.1,300);let o=.09,l=.88;const c=29;let h=c,u=null,d=!1;const f=[],p={spin:0,tilt:null,bounce:0};t.addEventListener("pointerdown",w=>{u={x:w.clientX,y:w.clientY},t.setPointerCapture(w.pointerId)}),t.addEventListener("pointermove",w=>{u&&(o-=(w.clientX-u.x)*.006,l=Math.max(.25,Math.min(1.35,l+(w.clientY-u.y)*.005)),u={x:w.clientX,y:w.clientY})});const y=()=>{u=null};t.addEventListener("pointerup",y),t.addEventListener("pointercancel",y),t.addEventListener("wheel",w=>{w.preventDefault(),h=Math.max(17,Math.min(55,h*Math.exp(w.deltaY*.001)))},{passive:!1});function g(){const w=t.clientWidth||320,v=t.clientHeight||320;e.domElement.width!==Math.round(w*e.getPixelRatio())&&e.setSize(w,v,!1),a.aspect=w/v,a.updateProjectionMatrix()}function m(){const w=Math.cos(l);a.position.set(Ga.x+h*w*Math.sin(o),Ga.y+h*Math.sin(l),Ga.z+h*w*Math.cos(o)),a.lookAt(Ga)}function S(w){clearTimeout(w.userData.guard),w.userData.walking=!1;const v=w.userData.onIdle;w.userData.onIdle=null,v?.()}function T(w){const v=w.userData.queue.shift();if(!v){S(w);return}w.userData.move={from:w.position.clone(),to:Tl(w.userData.seat,v.square),t:0,duration:v.duration,arc:v.arc}}function x(w,v){const _=w.userData.move;if(!_)return;_.t+=v;const A=Math.min(1,_.t/_.duration);w.position.lerpVectors(_.from,_.to,A),w.position.y+=Math.sin(A*Math.PI)*_.arc,A>=1&&(w.position.copy(_.to),w.userData.move=null,T(w))}let b=performance.now();function E(w){if(d)return;if(!t.isConnected){M.dispose();return}const v=Math.min(.05,(w-b)/1e3);b=w,g(),m(),s(w/1e3);for(const _ of f){const A=1+Math.sin(w/420+_.userData.seat)*.03;_.userData.sprite.scale.set(2*A,2*A,1),x(_,v)}p.spin>0?(p.spin-=v,r.rotation.x+=v*13,r.rotation.y+=v*8,r.rotation.z+=v*5,p.spin<=0&&p.tilt&&r.rotation.set(p.tilt.x,.2,p.tilt.z)):p.bounce>0&&(p.bounce=Math.max(0,p.bounce-v),r.position.y=9.4+Math.sin(p.bounce*12)*p.bounce*.7),e.render(n,a),E.id=requestAnimationFrame(E)}const M={setPieces(w){for(const v of f)v.userData.texture.dispose(),v.removeFromParent();f.length=0,w.forEach((v,_)=>{const A=wS(v.url,v.accent);A.userData.seat=_,f.push(A),n.add(A)})},placePiece(w,v){const _=f[w];_&&(_.userData.queue.length=0,_.userData.move=null,_.userData.walking=!1,_.position.copy(Tl(w,v)))},walk(w,v,_){const A=f[w];if(!A||!v.length){_?.();return}A.userData.queue.push(...v),A.userData.onIdle=_||null,clearTimeout(A.userData.guard);const P=v.reduce((L,F)=>L+F.duration,0);A.userData.guard=setTimeout(()=>{const L=v[v.length-1];A.userData.queue.length=0,A.userData.move=null,A.position.copy(Tl(w,L.square)),S(A)},(P+.4)*1e3),A.userData.walking||(A.userData.walking=!0,T(A))},rollDie(w){p.spin=.75,p.tilt=MS(w),p.bounce=.4},zoom(w){h=w==="in"?Math.max(17,h/1.15):w==="out"?Math.min(55,h*1.15):c,o=w==="fit"?.09:o,l=w==="fit"?.88:l},dispose(){if(!d){d=!0,cancelAnimationFrame(E.id);for(const w of f)w.userData.texture.dispose();e.dispose(),e.forceContextLoss(),t.remove()}}};return g(),m(),E.id=requestAnimationFrame(E),M}const AS=["Blue","Leaf","Ace"],CS=[7,1,4],RS=["Squirtle","Bulbasaur","Charmander"],Al=[16763653,3886282,4173396,14687019],tp="jesse-snakes-piece-v1";function xd(){try{const i=Number(localStorage.getItem(tp));if(Er.some(e=>e.id===i))return i}catch{}return Er[0].id}function PS(i){const e=i.active(),t=$n(),n=t?.gameId==="snakes"&&t.mode==="online";return{html:`
      ${si("play")}
      <header class="screen-head">
        <span class="kicker">${Be.ladder} Pokémon Snakes and Ladders</span>
        <h1>Ladder island table</h1>
        <p class="lead">${e?n?`${i.esc(e.name)}, you join the online Snakes and Ladders table. Race the other trainer to square 100. Ladders carry you up. Snakes pull you down.`:`${i.esc(e.name)}, roll the dice and race three rivals to square 100. Ladders carry you up. Snakes pull you down. Drag the table to look around it.`:"Create a trainer before you roll the dice."}</p>
      </header>
      ${e?`
      <div class="sl-layout">
        <section class="panel sl-board-panel">
          <div class="sl-bar">
            <button class="btn primary" type="button" id="roll">${Be.dice} Roll the dice</button>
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
              ${Er.map(s=>`<option value="${s.id}">${s.name}</option>`).join("")}
            </select>
          </label>
          <div id="seats"></div>
          <h3>Table talk</h3>
          <div class="sl-log" id="log"></div>
          <button class="btn primary wide" type="button" id="new-game" style="margin-top:14px">${n?"Leave table":`${Be.refresh} New game`}</button>
          <button class="btn ghost wide" type="button" data-route="games" style="margin-top:10px">${Be.dice} Choose another game</button>
        </aside>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=O=>s.querySelector(O);let a=n?[e.name,"Online trainer"]:[e.name,...AS],o=n?[xd(),Er[1].id]:[xd(),...CS],l=vd(a),c=null,h=!1,u=!0,d=null,f=!1,p=null,y="",g=0,m=[],S=null,T=0;const x=TS(r("#sl-host")),b=O=>Er.find(B=>B.id===o[O])?.name||RS[O-1]||"Pokémon";function E(){x&&(x.setPieces(o.map((O,B)=>({url:zc(O),accent:Al[B%Al.length]}))),l.positions.forEach((O,B)=>x.placePiece(B,Math.max(1,O))))}const M=()=>n?Number.isInteger(p?.seat)?p.seat:-1:0,w=()=>n?!!(p?.started&&M()>=0&&p.turn===M()&&!h):l.turn===0&&!l.over&&!h;function v(){return n?f?p?p.result?p.result:M()<0?y||"Looking for the Snakes table…":p.started?p.turn===M()?"Your turn. Tap Roll the dice.":`${a[1-M()]||"The other trainer"} is rolling…`:"Waiting for a second trainer to join the table…":y||"Looking for the Snakes table…":"Connecting to the game server…":l.over?`${a[l.over.winner]} wins the race!`:h?`${a[l.turn]} ${l.dice?"moves":"waits"}…`:l.turn===0?"Your turn":`${a[l.turn]} is rolling…`}function _(){const O=n?Array.isArray(p?.board?.positions)?p.board.positions:[1,1]:l.positions,B=n?p?.started?p.turn:-1:l.turn,R=n?S:l.dice;r("#die").textContent=R??"–",r("#seats").innerHTML=a.map((Q,N)=>{if(n&&N>1)return"";const K=O[N]??0;return`
          <div class="sl-seat${B===N&&!(n?p?.result:l.over)?" is-turn":""}" style="--seat:#${Al[N].toString(16).padStart(6,"0")}">
            <span class="sl-avatar"><img src="${zc(o[N])}" alt="" width="96" height="96" /></span>
            <span class="sl-seat-name">${i.esc(Q)}${n&&N===M()?" (you)":""}<small>${i.esc(b(N))} token</small></span>
            <span class="sl-square${K>=bs?" is-done":""}">${K>=bs?"100 ✓":Math.max(1,K)}</span>
          </div>`}).join("");const G=r("#turn");G.textContent=v(),G.classList.toggle("is-over",n?!!p?.result:!!l.over),r("#log").innerHTML=(n?m:l.log).slice(0,10).map(Q=>`<p>${i.esc(Q)}</p>`).join(""),r("#roll").disabled=!w(),r("#new-game").textContent=n?p?.result?"Play again":"Leave table":"New game",r("#hint").textContent=n?p?.result?"Tap Play again for a rematch.":w()?"Tap the button to roll.":"":l.over?"Start a new game to play again.":w()?"Tap the button to roll.":`Wait for ${a[l.turn]}.`}function A(O){const B=[];for(let R=O.from+1;R<=O.landing;R++)B.push({square:R,duration:.16,arc:.6});return O.jump&&B.push({square:O.jump,duration:.9,arc:2}),B}function P(O){if(l.over)return;const B=gS(l,O);if(!B.ok)return;h=!0,x?.rollDie(B.die),_();const R=()=>{if(h=!1,!!u){if(_(),l.over){i.toast(O===0?"You win the race!":`${a[O]} wins the race.`);return}l.turn!==0&&(c=setTimeout(()=>P(l.turn),380))}};x?x.walk(O,A(B),R):R()}function L(O){return!d||!f?!1:d.send(O)}function F(O){if(u){if(O.type==="arcadeState"&&O.game==="snakes"){const B=Array.isArray(O.players)?O.players:[],R=Number.isInteger(O.seat)?O.seat:-1;if(R<0){if(p=O,O.locked||O.started){y="A Snakes table is already in play. Waiting for it to close…",_();return}B.length&&Date.now()-g>900?(g=Date.now(),L({type:"arcadeJoin",game:"snakes"})):!B.length&&Date.now()-g>900&&(g=Date.now(),L({type:"arcadeCreate",game:"snakes"})),y="Looking for the Snakes table…",_();return}p=O,y="";const G=O.board||{},Q=Array.isArray(G.positions)?G.positions:[1,1],N=B[R],K=B[1-R];a=[R===0?N?.name||e.name:K?.name||"Online trainer",R===0?K?.name||"Online trainer":N?.name||e.name],l={names:a,positions:Q.map(Le=>Math.max(1,Le)),turn:Number.isInteger(O.turn)?O.turn:0,dice:G.move?.roll??S,over:O.result?{winner:null,text:O.result}:null,log:m},O.log&&m[0]!==O.log&&m.unshift(String(O.log)),O.result&&m[0]!==String(O.result)&&m.unshift(String(O.result)),l.log=m;const de=G.move;if(de&&de.id!==T){T=de.id,S=de.roll,x?.rollDie(de.roll);const Le=[];for(let Ne=Math.max(0,de.from)+1;Ne<=de.landing;Ne++)Le.push({square:Math.max(1,Ne),duration:.16,arc:.6});de.to!==de.landing&&Le.push({square:Math.max(1,de.to),duration:.9,arc:2}),Le.length&&x?(h=!0,x.walk(de.seat,Le,()=>{h=!1,u&&(E(),_())})):E()}else E();_();return}if(O.type==="arcadeError"&&(!O.game||O.game==="snakes")){const B=O.error||"The server refused that action.";/already open/i.test(B)?Date.now()-g>900&&(g=Date.now(),L({type:"arcadeJoin",game:"snakes"})):/No open/i.test(B)?(y="A Snakes table is already in play. Waiting for it to close…",Date.now()-g>900&&(g=Date.now(),L({type:"arcadeCreate",game:"snakes"})),_()):(y=B,i.toast(B),_())}}}r("#roll").addEventListener("click",()=>{if(w()){if(n){L({type:"arcadeAction",game:"snakes",action:"roll"});return}P(0)}}),r("#piece").value=String(o[0]),r("#piece").addEventListener("change",O=>{o[0]=Number(O.target.value);try{localStorage.setItem(tp,String(o[0]))}catch{}E(),_()});const D=O=>()=>x?.zoom(O);if(r("#zoom-in").addEventListener("click",D("in")),r("#zoom-out").addEventListener("click",D("out")),r("#zoom-fit").addEventListener("click",D("fit")),r("#new-game").addEventListener("click",()=>{if(n){if(p?.result){L({type:"arcadeRematch",game:"snakes"});return}L({type:"arcadeLeave",game:"snakes"}),i.go("games");return}clearTimeout(c),c=null,h=!1,l=vd(a),l.positions.forEach((O,B)=>x?.placePiece(B,O)),E(),_(),i.toast("New race. You start.")}),n){r(".sl-pick").hidden=!0,d=So({trainer:e,onOpen(){f=!0,y="",L({type:"arcadePresence",game:"snakes"})},onMessage:F,onClose(){f=!1,y="The game server connection closed. Trying to reconnect…",u&&_()}});const O=setInterval(()=>{!u||!f||p?.started&&M()>=0||L({type:"arcadePresence",game:"snakes"})},2500);this.destroy=()=>{u=!1,clearTimeout(c),clearInterval(O),c=null,p&&M()>=0&&L({type:"arcadeLeave",game:"snakes"}),d?.close(),d=null,x?.dispose()}}else this.destroy=()=>{u=!1,clearTimeout(c),c=null,x?.dispose()};E(),_()}}}const fu=["Launch Wharf","Moss Lane","Seafarer Chest","Pine Lane","Port Duty","Cloud Ferry","Coral Road","Tide Cache","Driftwood Way","Glass Beach","Storm Shelter","Starfall Street","Wind Utility","Aurora Walk","Crystal Court","Moon Rail","Moon Market","Seafarer Chest","Frostpine Road","Willow Gardens","Calm Anchorage","Ember Boulevard","Tide Cache","Sunstone Way","Dragon Gate","Star Rail","Veyxia Plaza","Kingdom Avenue","Water Utility","Jesse Tower","Weather Detour","Crown Heights","Cloud Nine","Seafarer Chest","Moonlit Marina","Azure Rail","Tide Cache","Aurora Crown","Harbor Tax","Summit Estate"],LS=[["brown",["Moss Lane","Pine Lane"],[60,60],[[2,10,30,90,160,250],[4,20,60,180,320,450]],50],["light-blue",["Coral Road","Driftwood Way","Glass Beach"],[100,100,120],[[6,30,90,270,400,550],[6,30,90,270,400,550],[8,40,100,300,450,600]],50],["pink",["Starfall Street","Aurora Walk","Crystal Court"],[140,140,160],[[10,50,150,450,625,750],[10,50,150,450,625,750],[12,60,180,500,700,900]],100],["orange",["Moon Market","Frostpine Road","Willow Gardens"],[180,180,200],[[14,70,200,550,750,950],[14,70,200,550,750,950],[16,80,220,600,800,1e3]],100],["red",["Ember Boulevard","Sunstone Way","Dragon Gate"],[220,220,240],[[18,90,250,700,875,1050],[18,90,250,700,875,1050],[20,100,300,750,925,1100]],150],["yellow",["Veyxia Plaza","Kingdom Avenue","Jesse Tower"],[260,260,280],[[22,110,330,800,975,1150],[22,110,330,800,975,1150],[24,120,360,850,1025,1200]],150],["green",["Crown Heights","Cloud Nine","Moonlit Marina"],[300,300,320],[[26,130,390,900,1100,1275],[26,130,390,900,1100,1275],[28,150,450,1e3,1200,1400]],200],["blue",["Aurora Crown","Summit Estate"],[350,400],[[35,175,500,1100,1300,1500],[50,200,600,1400,1700,2e3]],200]],np=[];for(const[i,e,t,n,s]of LS)for(let r=0;r<e.length;r++)np.push({name:e[r],kind:"street",group:i,cost:t[r],rent:n[r][0],rents:n[r],houseCost:s});const Fn=[...np,...[["Cloud Ferry",5],["Moon Rail",15],["Star Rail",25],["Azure Rail",35]].map(([i,e])=>({name:i,space:e,kind:"railroad",cost:200,rent:25})),...[["Wind Utility",12],["Water Utility",28]].map(([i,e])=>({name:i,space:e,kind:"utility",cost:150,rent:0}))].map(i=>({...i,space:i.space??fu.indexOf(i.name)})).sort((i,e)=>i.space-e.space),Pt=new Map(Fn.map(i=>[i.space,i])),IS=[{text:"A dragon taxi brings you to Launch Wharf. Collect 200 credits.",move:0},{text:"Ride the sky rail to Moon Rail. Collect 200 credits if you pass Launch Wharf.",nearest:"railroad"},{text:"The cloud ferry takes you to Cloud Ferry. Collect 200 credits if you pass Launch Wharf.",nearest:"railroad"},{text:"Fly to Jesse Tower. Collect 200 credits if you pass Launch Wharf.",move:29},{text:"A favourable wind carries you back three spaces.",back:3},{text:"The harbour patrol escorts you to Storm Shelter. Do not collect 200 credits.",jail:!0},{text:"Repair your airship sails. Pay 25 credits per house and 100 per hotel.",repair:{house:25,hotel:100}},{text:"Collect 50 credits from the travel fund.",gain:50},{text:"The observatory prize pays you 150 credits.",gain:150},{text:"Pay 15 credits for a navigation chart.",pay:15},{text:"Your sky courier licence gets you out of Storm Shelter free.",getOut:!0},{text:"Advance to Aurora Crown. Collect 200 credits if you pass Launch Wharf.",move:37},{text:"Advance to the nearest utility. Rent is ten times the dice total.",nearest:"utility",utilityMultiplier:10},{text:"A ferry fare brings you to the nearest rail. Pay twice its usual rent if owned.",nearest:"railroad",rentMultiplier:2},{text:"Pay 50 credits for harbour improvements.",pay:50},{text:"Collect 100 credits from every other player.",collectEach:100}],NS=[{text:"A home island grant gives you 200 credits.",gain:200},{text:"Your property levy is due. Pay 50 credits.",pay:50},{text:"Advance to Launch Wharf and collect 200 credits.",move:0},{text:"A dragon courier brings you out of Storm Shelter free.",getOut:!0},{text:"The harbour patrol escorts you to Storm Shelter. Do not collect 200 credits.",jail:!0},{text:"Collect 50 credits from every other player.",collectEach:50},{text:"A supply contract pays 100 credits.",gain:100},{text:"Pay 100 credits in island fees.",pay:100},{text:"The island festival awards you 20 credits.",gain:20},{text:"Pay 10 credits for a trail permit.",pay:10},{text:"A building rebate pays you 25 credits.",gain:25},{text:"Pay 40 credits per house and 115 per hotel for repairs.",repair:{house:40,hotel:115}},{text:"The community chest pays you 100 credits.",gain:100},{text:"A bank correction gives you 200 credits.",gain:200},{text:"Pay 50 credits to the island clinic.",pay:50},{text:"Collect 10 credits from every other player.",collectEach:10}],bd=i=>{const e=[...i];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Sd=()=>1+Math.floor(Math.random()*6),ip=i=>i.bankrupt.map((e,t)=>e?-1:t).filter(e=>e>=0);function DS(i){const e=Math.max(2,Math.min(8,i));return{positions:Array(e).fill(0),cash:Array(e).fill(1500),owners:Array(40).fill(-1),houses:Array(40).fill(0),mortgages:Array(40).fill(!1),bankrupt:Array(e).fill(!1),jailed:Array(e).fill(!1),jailTurns:Array(e).fill(0),jailCards:Array(e).fill(0),doubles:Array(e).fill(0),getOutCards:Array(e).fill(0),pending:null,phase:"roll",auction:null,debt:null,dice:[0,0],lastRoll:null,move:null,moveCounter:0,rounds:0,housesAvailable:32,hotelsAvailable:12,chance:bd(IS),chest:bd(NS),turnExtra:!1}}function US(i,e,t=i.dice[0]+i.dice[1],n=1){const s=Pt.get(e),r=i.owners[e];if(!s||r<0||i.mortgages[e])return 0;if(s.kind==="railroad")return[0,25,50,100,200][i.owners.filter((c,h)=>c===r&&!i.mortgages[h]&&Pt.get(h)?.kind==="railroad").length]*n;if(s.kind==="utility"){const c=i.owners.filter((h,u)=>h===r&&Pt.get(u)?.kind==="utility"&&!i.mortgages[u]).length;return t*(c===2?10:4)*n}const a=i.houses[e],o=Fn.filter(c=>c.group===s.group),l=o.every(c=>i.owners[c.space]===r&&!i.mortgages[c.space]);return a===0?s.rent*(l&&o.every(c=>i.houses[c.space]===0)?2:1)*n:s.rents[Math.min(5,a)]*n}function Eo(i){const e=i.board,t=ip(e);if(t.length<=1){i.result=`${i.players[t[0]??i.turn]?.name||"The bank"} wins Harbour City!`,i.started=!1;return}let n=i.turn;do n=(n+1)%e.positions.length;while(e.bankrupt[n]);i.turn=n,e.phase="roll",e.pending=null,e.auction=null,e.debt=null,e.turnExtra=!1,e.doubles[n]=0,i.log=`${i.players[n].name}’s turn · roll both dice.`}function wr(i,e,t,n,s=1,r=(t+n*s+40)%40){const a=i.move?.seat===e?i.move:null,o=a?.path?.length?[...a.path]:[t];o.at(-1)!==t&&o.push(t);for(let c=1;c<=n;c++)o.push((t+c*s+40)%40);const l=a?.id||(i.moveCounter||0)+1;i.moveCounter=l,i.move={id:l,seat:e,from:o[0],steps:o.length-1,direction:s,path:o,landing:r,final:r}}function pu(i,e,t){const n=i.board,s=n.positions[e],r=(10-s+40)%40;n.positions[e]=10,wr(n,e,s,r,1,10),n.jailed[e]=!0,n.jailTurns[e]=0,n.doubles[e]=0,n.turnExtra=!1,n.phase="roll",n.pending=null,n.auction=null,i.log=`${i.players[e].name} ${t} and goes to Storm Shelter.`,Eo(i)}function Tr(i,e,t){i.board.cash[e]+=t}function Vs(i,e,t,n){const s=i.board;return s.cash[e]>=n?(s.cash[e]-=n,t>=0&&Tr(i,t,n),!0):(s.debt={seat:e,creditor:t,amount:n,returnSeat:i.turn,returnExtra:s.turnExtra,log:`${i.players[e].name} owes ${n} credits.`},s.phase="debt",i.log=s.debt.log,!1)}function sp(i,e,t,n){const s=i.board;for(let r=n;r<s.cash.length;r++)if(r!==e&&!s.bankrupt[r]&&!Vs(i,r,e,t))return s.debt.resume={type:"collectEach",actor:e,amount:t,next:r+1},!1;return!0}function Cl(i,e){const t=i.board;if(t.debt=null,t.phase="roll",e.resume?.type==="moveAfterJailFee"){i.turn=e.resume.seat,t.bankrupt[i.turn]?Eo(i):Za(i,i.turn,e.resume.steps,!1);return}if(e.resume?.type==="collectEach"){if(!sp(i,e.resume.actor,e.resume.amount,e.resume.next))return;i.turn=e.resume.actor,Cs(i,i.turn,e.returnExtra);return}i.turn=e.returnSeat,Cs(i,i.turn,e.returnExtra)}function Md(i,e,t){const n=i.board,s=t==="chance"?n.chance:n.chest,r=s.shift();if(s.push(r),i.log=`${t==="chance"?"Tide Cache":"Seafarer Chest"} · ${r.text}`,r.gain&&Tr(i,e,r.gain),r.pay&&Vs(i,e,-1,r.pay),!(r.collectEach&&!sp(i,e,r.collectEach,0))){if(r.getOut&&n.getOutCards[e]++,r.repair){const a=n.houses.reduce((o,l,c)=>o+(n.owners[c]===e?l===5?r.repair.hotel:r.repair.house*l:0),0);a&&Vs(i,e,-1,a)}if(r.jail){pu(i,e,"is sent");return}if(r.move!==void 0){const a=n.positions[e],o=r.move,l=(o-a+40)%40;o<a&&Tr(i,e,200),n.positions[e]=o,wr(n,e,a,l,1,o),Ja(i,e,o,r.rentMultiplier||1,r.utilityMultiplier||1)}if(r.nearest){let a=r.nearest==="railroad"?[5,15,25,35].find(c=>c>n.positions[e])??5:[12,28].find(c=>c>n.positions[e])??12;a<n.positions[e]&&Tr(i,e,200);const o=n.positions[e],l=(a-o+40)%40;n.positions[e]=a,wr(n,e,o,l,1,a),Ja(i,e,a,r.rentMultiplier||1,r.utilityMultiplier||1)}if(r.back){const a=n.positions[e],o=Math.min(40,Math.max(0,Math.trunc(r.back))),l=(a-o+40)%40;n.positions[e]=l,wr(n,e,a,o,-1,l),Ja(i,e,l)}}}function Ja(i,e,t,n=1,s=1){const r=i.board,a=Pt.get(t);if(a){const o=r.owners[t];if(o<0)r.pending={type:"purchase",seat:e,space:t},r.phase="purchase",i.log+=` ${a.name} is unowned · buy it or start an auction.`;else if(o!==e){const l=a.kind==="utility"&&s>1?(r.dice[0]+r.dice[1])*s:US(r,t,r.dice[0]+r.dice[1],n);l&&Vs(i,e,o,l),i.log+=` ${i.players[e].name} owes ${l} credits rent to ${i.players[o].name}.`}}else t===4||t===38?(r.pending={type:"tax",seat:e,amount:t===4?200:100},r.phase="tax",i.log+=` ${fu[t]} · choose your tax payment.`):t===2||t===17||t===33?Md(i,e,"chest"):t===7||t===22||t===36?Md(i,e,"chance"):t===30&&pu(i,e,"is sent")}function Cs(i,e,t){const n=i.board;n.phase==="debt"||n.phase==="purchase"||n.phase==="auction"||n.phase==="trade"||n.phase==="tax"||(t&&!n.jailed[e]&&!n.bankrupt[e]?(n.phase="roll",n.turnExtra=!0,i.log+=" Doubles · roll again."):Eo(i))}function Za(i,e,t,n=!1){const s=i.board,r=s.positions[e],a=(r+t)%40;a<r&&Tr(i,e,200),s.positions[e]=a,wr(s,e,r,t,1,a),s.lastRoll=[...s.dice],i.log=`${i.players[e].name} rolled ${s.dice.join(" + ")} and walked to ${fu[a]}.`,s.turnExtra=n,Ja(i,e,a),i.turn===e&&s.phase==="roll"&&Cs(i,e,n)}function OS(i,e,t,n={}){const s=i.board,r=i.players[e];if(!r||s.bankrupt[e]||s.phase==="auction"&&s.auction?.current!==e||s.phase==="debt"&&s.debt?.seat!==e||!["auction","debt","trade"].includes(s.phase)&&i.turn!==e)return!1;if(t==="roll"&&s.phase==="roll"){s.move=null,s.dice=[Sd(),Sd()];const a=s.dice[0]+s.dice[1],o=s.dice[0]===s.dice[1];if(s.jailed[e]){if(o)s.jailed[e]=!1,s.jailTurns[e]=0,i.log=`${r.name} rolled doubles and left Storm Shelter.`,Za(i,e,a,!1);else if(s.jailTurns[e]++,s.jailTurns[e]>=3){if(s.jailed[e]=!1,s.jailTurns[e]=0,!Vs(i,e,-1,50))return s.debt.resume={type:"moveAfterJailFee",seat:e,steps:a},!0;i.log=`${r.name} paid 50 credits and left Storm Shelter.`,Za(i,e,a,!1)}else i.log=`${r.name} did not roll doubles · ${3-s.jailTurns[e]} try${s.jailTurns[e]===2?"":"s"} left.`;return!0}return o?s.doubles[e]++:s.doubles[e]=0,s.doubles[e]>=3?(pu(i,e,"rolled three doubles"),!0):(Za(i,e,a,o),!0)}if(t==="payBail"&&s.phase==="roll"&&s.jailed[e])return s.cash[e]<50?!1:(s.cash[e]-=50,s.jailed[e]=!1,s.jailTurns[e]=0,i.log=`${r.name} paid 50 credits to leave Storm Shelter.`,s.phase="roll",!0);if(t==="useGetOut"&&s.phase==="roll"&&s.jailed[e]&&s.getOutCards[e])return s.getOutCards[e]--,s.jailed[e]=!1,s.jailTurns[e]=0,i.log=`${r.name} used a sky courier card and left Storm Shelter.`,!0;if(s.phase==="purchase"&&s.pending?.seat===e&&t==="buy"){const a=s.pending.space,o=Pt.get(a);return!o||s.cash[e]<o.cost?!1:(s.cash[e]-=o.cost,s.owners[a]=e,i.log=`${r.name} bought ${o.name} for ${o.cost} credits.`,s.pending=null,s.phase="roll",Cs(i,e,s.turnExtra),!0)}if(s.phase==="tax"&&s.pending?.seat===e&&(t==="taxFixed"||t==="taxPercent")){const a=t==="taxFixed"?s.pending.amount:Math.max(0,Math.floor(s.cash[e]+s.owners.reduce((o,l,c)=>o+(l===e&&Pt.get(c)?.cost||0),0)+s.houses.reduce((o,l,c)=>o+(s.owners[c]===e?l*(Pt.get(c)?.houseCost||0):0),0))*.1);return s.pending=null,s.phase="roll",Vs(i,e,-1,a)&&(i.log=`${r.name} paid ${a} credits in island tax.`,Cs(i,e,s.turnExtra)),!0}if(s.phase==="purchase"&&s.pending?.seat===e&&(t==="auction"||t==="skip")){const a=s.pending.space;return s.pending=null,s.auction={space:a,current:e,bidders:ip(s),passed:[],highBid:0,highSeat:-1,turnSeat:e},s.phase="auction",i.log=`Auction open · bid for ${Pt.get(a).name}.`,!0}if(s.phase==="auction"&&s.auction?.current===e){const a=s.auction;if(t==="bid"){const l=Number(n.amount);if(!Number.isSafeInteger(l)||l<a.highBid+1||l>s.cash[e])return!1;a.highBid=l,a.highSeat=e,i.log=`${r.name} bid ${l} credits.`}else if(t==="auctionPass")a.passed.push(e),i.log=`${r.name} passed on the auction.`;else return!1;const o=a.bidders.filter(l=>!a.passed.includes(l));if(!o.length||o.length===1&&a.highSeat===o[0]){a.highSeat>=0&&(s.cash[a.highSeat]-=a.highBid,s.owners[a.space]=a.highSeat,i.log+=` ${i.players[a.highSeat].name} won ${Pt.get(a.space).name} for ${a.highBid}.`);const l=a.turnSeat,c=s.turnExtra;s.auction=null,s.phase="roll",i.turn=l,Cs(i,l,c)}else{let l=(e+1)%s.cash.length;for(;!o.includes(l);)l=(l+1)%s.cash.length;a.current=l}return!0}if(s.phase==="debt"&&s.debt?.seat===e){const a=s.debt;if(t==="mortgage"){const o=Number(n.space),l=Pt.get(o);return!l||s.owners[o]!==e||s.mortgages[o]||l.kind==="street"&&Fn.some(c=>c.group===l.group&&s.houses[c.space])?!1:(s.mortgages[o]=!0,s.cash[e]+=Math.floor(l.cost/2),i.log=`${r.name} mortgaged ${l.name}.`,s.cash[e]>=a.amount&&(s.cash[e]-=a.amount,a.creditor>=0&&(s.cash[a.creditor]+=a.amount),Cl(i,a)),!0)}if(t==="sellHouse"){const o=Number(n.space),l=Pt.get(o);if(!l||l.kind!=="street"||s.owners[o]!==e||s.houses[o]<=0)return!1;const c=Fn.filter(u=>u.group===l.group),h=Math.max(...c.map(u=>s.houses[u.space]));return s.houses[o]<h?!1:(s.houses[o]===5?(s.houses[o]=4,s.hotelsAvailable++,s.housesAvailable-=4):(s.houses[o]--,s.housesAvailable++),s.cash[e]+=Math.floor(l.houseCost/2),i.log=`${r.name} sold a building on ${l.name}.`,s.cash[e]>=a.amount&&(s.cash[e]-=a.amount,a.creditor>=0&&(s.cash[a.creditor]+=a.amount),Cl(i,a)),!0)}if(t==="bankrupt"){s.bankrupt[e]=!0,s.cash[e]=0;for(let o=0;o<40;o++)if(s.owners[o]===e){const l=Pt.get(o),c=s.houses[o];c&&l?.kind==="street"&&(s.cash[a.creditor>=0?a.creditor:e]+=Math.floor(l.houseCost*(c===5?1:c)/2),c===5?(s.hotelsAvailable++,s.housesAvailable+=4):s.housesAvailable+=c,s.houses[o]=0),a.creditor>=0?s.owners[o]=a.creditor:(s.owners[o]=-1,s.mortgages[o]=!1)}return s.cash[e]=0,i.log=`${r.name} went bankrupt.`,Cl(i,a),!0}}if(t==="mortgage"&&i.turn===e){const a=Number(n.space),o=Pt.get(a);return!o||s.owners[a]!==e||s.mortgages[a]||o.kind==="street"&&Fn.some(l=>l.group===o.group&&s.houses[l.space])?!1:(s.mortgages[a]=!0,s.cash[e]+=Math.floor(o.cost/2),i.log=`${r.name} mortgaged ${o.name}.`,!0)}if(t==="unmortgage"&&i.turn===e){const a=Number(n.space),o=Pt.get(a),l=o?Math.ceil(o.cost*.55):0;return!o||s.owners[a]!==e||!s.mortgages[a]||s.cash[e]<l?!1:(s.mortgages[a]=!1,s.cash[e]-=l,i.log=`${r.name} unmortgaged ${o.name} for ${l} credits.`,!0)}if(t==="build"&&i.turn===e){const a=Number(n.space),o=Pt.get(a);if(!o||o.kind!=="street"||s.owners[a]!==e||s.mortgages[a]||s.cash[e]<o.houseCost)return!1;const l=Fn.filter(d=>d.group===o.group);if(!l.every(d=>s.owners[d.space]===e&&!s.mortgages[d.space]))return!1;const c=l.map(d=>s.houses[d.space]),h=Math.min(...c),u=s.houses[a];return u>h||u>=5||u===4&&c.some(d=>d<4)||u===4&&!s.hotelsAvailable||u<4&&!s.housesAvailable?!1:(u===4?(s.housesAvailable+=4,s.hotelsAvailable--):s.housesAvailable--,s.houses[a]++,s.cash[e]-=o.houseCost,i.log=`${r.name} built ${s.houses[a]===5?"a hotel":"a house"} on ${o.name}.`,!0)}if(t==="tradeOffer"&&i.turn===e){const a=Number(n.target),o=n.offer||{},l=n.want||{};if(!Number.isInteger(a)||a===e||a<0||a>=s.cash.length||s.bankrupt[a])return!1;const c=(h,u)=>Number.isInteger(h.cash||0)&&(h.cash||0)>=0&&(h.cash||0)<=s.cash[u]&&Array.isArray(h.spaces||[])&&(h.spaces||[]).every(d=>Number.isInteger(d)&&s.owners[d]===u&&!s.houses[d]);return!c(o,e)||!c(l,a)?!1:(s.pending={type:"trade",from:e,to:a,offer:{cash:o.cash||0,spaces:o.spaces||[]},want:{cash:l.cash||0,spaces:l.spaces||[]}},s.phase="trade",i.log=`${r.name} offered a trade to ${i.players[a].name}.`,!0)}if(t==="tradeRespond"&&s.phase==="trade"&&s.pending?.to===e){const a=s.pending,o=a.from;if(n.accept){s.cash[o]+=a.want.cash-a.offer.cash,s.cash[e]+=a.offer.cash-a.want.cash;for(const l of a.offer.spaces)s.owners[l]=e;for(const l of a.want.spaces)s.owners[l]=o;i.log=`${r.name} accepted the trade.`}else i.log=`${r.name} declined the trade.`;return s.pending=null,s.phase="roll",!0}return t==="endTurn"&&i.turn===e&&s.phase==="roll"&&!s.turnExtra?(Eo(i),!0):!1}const kS="you",FS="bot",Ed=()=>1+Math.floor(Math.random()*6);function BS(i="You"){let e=null,t=null;const n=new Set;function s(){return e?{type:"arcadeState",game:"monopoly",started:e.started,players:e.players.map((u,d)=>({id:u.id,name:u.name,seat:d})),seat:0,turn:e.turn,result:e.result||null,log:e.log||"",phase:e.phase||"",board:e.board||null,properties:Fn}:null}function r(){const u=s();for(const d of n)d(u)}function a(){clearTimeout(t),t=null,e={game:"monopoly",players:[{id:kS,name:i},{id:FS,name:"Island Bot"}],started:!0,turn:0,result:null,log:"",phase:"play"};const u=DS(2);e.board=u;let d=[0,1];const f=[[0,0],[0,0]];for(;d.length>1;){const p=d.map(()=>[Ed(),Ed()]);p.forEach((g,m)=>{f[d[m]]=g});const y=Math.max(...p.map(g=>g[0]+g[1]));d=d.filter((g,m)=>p[m][0]+p[m][1]===y)}e.turn=d[0],u.openingRolls=f,e.log=`${e.players[e.turn].name} rolled highest and goes first.`}function o(){const u=e.board;return u.phase==="auction"?u.auction?.current:u.phase==="debt"?u.debt?.seat:e.turn}function l(){if(!e?.started)return;const u=e.board;if(o()===1){if(u.phase==="trade"&&u.pending?.to===1){h(1,"tradeRespond",{accept:!1});return}if(u.phase==="purchase"){const f=Pt.get(u.pending?.space)?.cost||0;h(1,u.cash[1]>=f+100?"buy":"auction",{})}else if(u.phase==="auction"){const f=Pt.get(u.auction?.space)?.cost||0,p=Math.min(u.cash[1],f*1.25);u.auction.highBid+1<=p?h(1,"bid",{amount:u.auction.highBid+1}):h(1,"auctionPass",{})}else if(u.phase==="tax"){const f=u.cash[1]+u.owners.reduce((p,y,g)=>p+(y===1&&Pt.get(g)?.cost||0),0)+u.houses.reduce((p,y,g)=>p+(u.owners[g]===1?y*(Pt.get(g)?.houseCost||0):0),0);h(1,Math.floor(f*.1)<u.pending.amount?"taxPercent":"taxFixed",{})}else if(u.phase==="debt"){const f=u.owners.findIndex((p,y)=>{const g=Pt.get(y);return p===1&&!u.mortgages[y]&&!u.houses[y]&&(!g||g.kind!=="street"||!Fn.some(m=>m.group===g.group&&u.houses[m.space]))});if(f>=0)h(1,"mortgage",{space:f});else{const p=u.owners.findIndex((y,g)=>{const m=Pt.get(g);return y===1&&m?.kind==="street"&&u.houses[g]>0&&u.houses[g]===Math.max(...Fn.filter(S=>S.group===m.group).map(S=>u.houses[S.space]))});p>=0?h(1,"sellHouse",{space:p}):h(1,"bankrupt",{})}}else u.jailed[1]&&u.cash[1]>100?h(1,"payBail",{}):h(1,"roll",{})}}function c(){if(clearTimeout(t),t=null,!e?.started)return;const u=e.board;(u.phase==="trade"?u.pending?.to:o())===1&&(t=setTimeout(()=>{t=null,l()},650))}function h(u,d,f={}){return!e?.started||!OS(e,u,d,f)?!1:(r(),c(),!0)}return{get state(){return s()},subscribe(u){return n.add(u),()=>n.delete(u)},start(){a(),r(),c()},action(u,d){return e?h(0,u,d):!1},rematch(){e?.result&&(a(),r(),c())},stop(){clearTimeout(t),t=null,e=null,n.clear()}}}const zS=4e3,HS=3;function GS(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.href}function VS(i){const e=i.active(),t=$n(),n=t?.gameId==="monopoly"?t.mode:"solo";return e?{html:`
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
            <button class="btn small primary" type="button" data-route="games">${Be.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage mp-stage">
          <section class="mp-panel" id="mp-panel">
            <div class="mp-panel-inner">
              <span class="mp-kicker">${Be.dice} Monopoly · Harbour City</span>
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
    `,mount(s){const r=N=>s.querySelector(N),a=r("#mp-frame");let o=null,l=!1,c=!0,h=0,u=null,d=null,f=null,p=null,y=null,g=!1,m="",S=!0;function T(N){return o?.readyState!==WebSocket.OPEN?!1:(o.send(JSON.stringify(N)),!0)}function x(){T({type:"identify",token:fo(),name:e.name,appearance:to(e.look),level:e.level||1}),T({type:"arcadePresence",game:"monopoly"})}function b(){return p==="solo"?y?.state||null:p==="online"&&f?.board?f:null}function E(){const N=b();!g||!N||!a?.contentWindow||a.contentWindow.postMessage({type:"harbour-city-state",state:{...N,properties:Fn}},location.origin)}function M(){f?.seat>=0&&T({type:"arcadeLeave",game:"monopoly"}),y?.stop(),p="solo",m="",y=BS(e.name),y.subscribe(()=>{!S||p!=="solo"||(y?.state?.board&&E(),P())}),y.start(),P()}function w(){p==="solo"?(y?.stop(),y=null,p=null):p==="online"?(f?.seat>=0&&T({type:"arcadeLeave",game:"monopoly"}),p=null,f=null,T({type:"arcadePresence",game:"monopoly"})):f?.seat>=0&&(T({type:"arcadeLeave",game:"monopoly"}),f=null,T({type:"arcadePresence",game:"monopoly"})),m="",P()}function v(N,K={}){if(p==="solo"){y?.action(N,K),P();return}p==="online"&&T({type:"arcadeAction",game:"monopoly",action:N,...K})}function _(){if(p==="solo"){y?.rematch(),P();return}p==="online"&&T({type:"arcadeRematch",game:"monopoly"})}function A(){const N=f,K=Array.isArray(N?.players)?N.players:[],de=Number.isInteger(N?.seat)&&N.seat>=0,Le=!!N?.locked,Ne=K.length>0&&!N?.started&&!N?.result,ne=r("#mp-status");ne.textContent=l?de?"You are at the Harbour City table.":Le?"A table is in play. Join after this round.":Ne?"A table is open in Harbour City.":"Game server connected. No open table.":"Game server offline. Solo play still works.",r("#mp-msg").textContent=m||N?.message||"";const he=r("#mp-list");he.innerHTML=K.length?`<p class="sub" style="margin:0;font-size:12px">${Le||N?.started?"Table in play":"Waiting for players"}</p>`+K.map((xe,fe)=>`<div class="mp-seat${fe===N.seat?" is-you":""}"><span>${fe===0?"👑 Host":`Seat ${fe+1}`}</span><b>${i.esc(xe.name)}${fe===N.seat?" (you)":""}</b></div>`).join(""):"";const Pe=r("#mp-actions");Pe.replaceChildren();const Ae=(xe,fe,{className:ze="ghost",disabled:k=!1}={})=>{const ie=document.createElement("button");ie.type="button",ie.className=`btn ${ze}`,ie.textContent=xe,ie.disabled=k,ie.addEventListener("click",fe),Pe.append(ie)};if(de&&Ne){if(N.seat===0)Ae(`Start game · ${K.length}/8 players`,()=>{m="",T({type:"arcadeStart",game:"monopoly"})},{className:"primary",disabled:K.length<2});else{const xe=document.createElement("p");xe.className="sub",xe.style.cssText="margin:0;font-size:13px;color:var(--muted)",xe.textContent="Waiting for the host to start the game.",Pe.append(xe)}Ae("Leave table",w);return}Ae("Play solo vs Island Bot",M,{className:n==="solo"?"primary":"blue"}),Ae("Host multiplayer table",()=>{m="",T({type:"arcadeCreate",game:"monopoly",ai:!1})||(m="The game server is offline. Try again in a moment."),P()},{className:"primary",disabled:!l||Le||Ne}),Ae(Ne?`Join table · ${K.length}/8 seats`:"Join open table",()=>{m="",T({type:"arcadeJoin",game:"monopoly"})||(m="The game server is offline. Try again in a moment."),P()},{className:"blue",disabled:!l||Le||!Ne||K.length>=8})}function P(){if(!S)return;const N=b(),K=!!(N?.board&&(N.started||N.result));r("#mp-panel").hidden=K,a.hidden=!K,r("#mp-leave").hidden=!K;const de=r("#mp-chip"),Le=r("#mp-chip-note");K?(de.textContent=N.result?"Game over":`${N.players.length} players`,Le.textContent=p==="solo"?"Solo vs Bot":"Online table"):Number.isInteger(f?.seat)&&f.seat>=0?(de.textContent=`${f.players.length}/8 players`,Le.textContent="Table open"):(de.textContent="Table",Le.textContent=l?"Ready":"Offline"),K?E():A()}let L=0;function F(N){if(!(n!=="online"||p==="solo")&&!(!N||!Array.isArray(N.players))){if(N.seat>=0){N.seat===0&&!N.started&&!N.result&&N.players.length>=2&&T({type:"arcadeStart",game:"monopoly"});return}N.started||N.locked||Date.now()-L<900||(L=Date.now(),N.players.length?T({type:"arcadeJoin",game:"monopoly"}):T({type:"arcadeCreate",game:"monopoly",ai:!1}))}}function D(N){let K;try{K=JSON.parse(N.data)}catch{return}if(!(!K||typeof K!="object")){if(K.type==="arcadeState"&&K.game==="monopoly"){f=K,m="",p==="online"&&!(K.started||K.result)&&(p=null),p!=="solo"&&K.seat>=0&&(K.started||K.result)&&(p="online"),F(K),P();return}K.type==="arcadeError"&&(!K.game||K.game==="monopoly")&&(m=K.error||"The server refused that action.",P())}}function O(){clearTimeout(u),!(!S||!c||h>=HS)&&(h+=1,u=setTimeout(()=>{S&&c&&B()},6e3))}function B(){if(!S||!c||o&&(o.readyState===WebSocket.OPEN||o.readyState===WebSocket.CONNECTING))return;try{o=new WebSocket(GS())}catch{l=!1,P(),O();return}const N=o;d=setTimeout(()=>{N.readyState!==WebSocket.OPEN&&N.close()},zS),N.addEventListener("open",()=>{clearTimeout(d),S&&(l=!0,h=0,x(),P())}),N.addEventListener("message",D),N.addEventListener("close",K=>{if(clearTimeout(d),o===N){if(o=null,l=!1,K.code===4403){S=!1,c=!1,_i();return}S&&(P(),O())}}),N.addEventListener("error",()=>{})}function R(N){if(N.origin!==location.origin||N.source!==a?.contentWindow)return;const K=N.data;K?.type==="harbour-city-ready"?(g=!0,E()):K?.type==="harbour-city-action"?v(K.action,K.data||{}):K?.type==="harbour-city-rematch"&&_()}window.addEventListener("message",R),a.addEventListener("load",()=>{g=!0,E()}),r("#mp-leave").addEventListener("click",w);function G(){S&&l&&p!=="solo"&&T({type:"arcadePresence",game:"monopoly"})}const Q=setInterval(G,3e3);window.addEventListener("focus",G),P(),B(),this.destroy=()=>{S=!1,c=!1,clearTimeout(u),clearTimeout(d),clearInterval(Q),window.removeEventListener("focus",G),window.removeEventListener("message",R),f?.seat>=0&&T({type:"arcadeLeave",game:"monopoly"}),y?.stop(),y=null,o&&(o.onclose=null,o.close(),o=null)}}}:{html:`
        <section class="panel">
          <div class="empty-state">
            <p style="margin:0 0 12px">Create a trainer before you play Monopoly.</p>
            <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
          </div>
        </section>`,mount(){}}}function WS(i){const e=i.active(),t=$n(),n=t?.gameId==="yugioh"&&t.mode==="online";return{html:`
      ${si("play")}
      <header class="screen-head">
        <span class="kicker">${Be.duel} Yu-Gi-Oh!</span>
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
              <button class="btn small primary" type="button" data-route="games">${Be.dice} Games</button>
            </div>
          </div>
          <div id="ygo-table"></div>
        </section>
      </div>`:`<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
        </div>`}
    `,mount(s){if(!e)return;const r=v=>s.querySelector(v),a=r("#ygo-status"),o=r("#ygo-table");let l=!0,c=null,h=!1,u=null,d="",f=0,p=0;function y(v){return!c||!h?!1:c.send(v)}function g(){!l||!h||u?.started&&u?.seat>=0&&!u?.result||Date.now()-p<700||(p=Date.now(),y({type:"arcadePresence",game:"duel"}))}function m(v){!v||!Array.isArray(v.players)||v.seat>=0||v.started||v.locked||Date.now()-f<900||(f=Date.now(),v.players.length?y({type:"arcadeJoin",game:"duel"}):y({type:"arcadeCreate",game:"duel"}))}function S(v,_={}){const{actions:A="",mine:P=!1}=_,L=v.image||(v.id?`/api/cards/images/${v.id}.jpg`:"");return`
          <article class="ygo-card${v.attacked?" is-spent":""}${P?" is-mine":""}">
            <div class="ygo-card-art">
              ${L?`<img src="${i.esc(L)}" alt="${i.esc(v.name||"Card")}" loading="lazy" decoding="async" />`:""}
            </div>
            <b class="ygo-card-name">${i.esc(v.name||"Card")}</b>
            <span class="ygo-card-stats"><span>ATK ${i.esc(v.atk??"?")}</span><span>DEF ${i.esc(v.def??"?")}</span></span>
            ${A}
          </article>`}function T(v,_){const A=Array.isArray(v)?v:[],P=Math.max(5,A.length);let L="";for(let F=0;F<P;F++){const D=A[F];if(!D){L+=`<div class="ygo-slot" aria-hidden="true"><span>MONSTER</span><small>${F+1}</small></div>`;continue}let O="";const B=u.turn===u.seat;if(_&&B&&!D.attacked){const G=Array.isArray(u.opponentField)?u.opponentField:[];G.length?O=`<div class="ygo-card-actions">${G.map((Q,N)=>`<button type="button" class="btn small red" data-ygo="attack" data-index="${F}" data-target="${N}">Hit ${N+1}</button>`).join("")}</div>`:O=`<div class="ygo-card-actions"><button type="button" class="btn small red" data-ygo="attack" data-index="${F}">Direct attack</button></div>`}L+=S(D,{actions:O,mine:_})}return`<div class="ygo-field">${L}</div>`}function x(v,_,A){const P=u.players?.[v]?.name||(A?e.name:"Rival"),L=u.lp?.[v]??8e3,F=u.deckCounts?.[v]??0,D=u.turn===v&&u.started&&!u.result;return`
          <section class="ygo-side${A?" is-you":" is-rival"}${D?" is-active":""}">
            <header class="ygo-side-head">
              <span class="ygo-duelist">${A?"◈":"◆"} ${i.esc(P)}${A?" (you)":""}</span>
              <span class="ygo-deck">Deck ${i.esc(F)}</span>
            </header>
            <div class="ygo-lp">
              <span class="ygo-lp-label">LIFE POINTS</span>
              <b class="ygo-lp-value">${i.esc(L)}</b>
            </div>
            <div class="ygo-lp-track"><i style="width:${Math.max(0,Math.min(100,L/8e3*100))}%"></i></div>
            ${T(_,A)}
          </section>`}function b(){if(!l)return;const v=u;let _;if(d?_=d:h?v?v.phase==="loading"?_="Shuffling the decks from the card database…":v.result?_=v.result:v.started?v.seat<0?_="Watching this duel. Wait for the table to open.":v.turn===v.seat?_=v.log||"Your turn. Summon a monster, attack, or end your turn.":_=`Opponent is thinking…${v.log?` ${v.log}`:""}`:_=v.locked?"A duel is in play. Waiting for it to finish…":"Waiting for a second duelist to join the table…":_="Looking for the Yu-Gi-Oh! duel table…":_="Connecting to the game server…",a.textContent=_,!v){o.innerHTML='<div class="ygo-waiting"><span class="ball small spin" aria-hidden="true"></span><p>Opening the duel table…</p></div>';return}if(v.result){o.innerHTML=`
            <div class="ygo-result">
              <h2>${i.esc(v.result)}</h2>
              <p class="sub">${v.seat>=0?"Start a rematch, or leave the table.":"Wait for the table to open for a new duel."}</p>
              <div class="ygo-result-actions">
                ${v.seat>=0?'<button class="btn primary" type="button" data-ygo="rematch">Play again</button>':""}
                <button class="btn ghost" type="button" data-ygo="leave">Back to Games</button>
              </div>
            </div>`;return}if(!v.started||v.seat<0||v.phase==="loading"&&!Array.isArray(v.hand)){const B=(v.players||[]).map(R=>R.name||"Duelist");o.innerHTML=`
            <div class="ygo-waiting">
              <span class="ball small spin" aria-hidden="true"></span>
              <p>${v.locked?"A duel is already in play. You join when it ends.":"Waiting for another trainer to join the duel table…"}</p>
              ${B.length?`<p class="sub">At the table: ${i.esc(B.join(", "))}</p>`:""}
            </div>`;return}const A=v.seat,P=1-A,L=v.turn===A&&!v.result,F=Array.isArray(v.field)?v.field:[],D=Array.isArray(v.hand)?v.hand:[],O=L&&D.length>0&&F.length<5&&!v.summoned;o.innerHTML=`
          <div class="ygo-arena">
            ${x(P,v.opponentField||[],!1)}
            <div class="ygo-vs">VS</div>
            ${x(A,F,!0)}
            <div class="ygo-hand-wrap">
              <h3 class="ygo-hand-title">YOUR HAND · ${D.length} CARD${D.length===1?"":"S"}</h3>
              <div class="ygo-hand">
                ${D.length?D.map((B,R)=>S(B,{mine:!0,actions:`<button type="button" class="btn small primary ygo-summon" data-ygo="summon" data-index="${R}"${O?"":" disabled"}>Normal summon</button>`})).join(""):'<p class="sub">No cards in hand.</p>'}
              </div>
            </div>
            <div class="ygo-controls">
              <button class="btn ${L?"primary":"ghost"}" type="button" id="ygo-end"${L?"":" disabled"}>${L?"End turn":"Waiting for rival…"}</button>
              <button class="btn ghost" type="button" data-ygo="leave">Leave table</button>
            </div>
            <p class="ygo-hint">Starter duel rules: normal summon one monster per turn, then attack. Card artwork and stats come from YGOPRODeck; complex card effects are not simulated.</p>
          </div>`}function E(v){if(l){if(v.type==="arcadeState"&&v.game==="duel"){u=v,d="",m(v),b();return}if(v.type==="arcadeError"&&(!v.game||v.game==="duel")){const _=v.error||"The server refused that action.";if(/already open|No open seats/i.test(_)){d="",f=0,Date.now()-p>900&&(p=Date.now(),/No open seats/i.test(_)&&y({type:"arcadePresence",game:"duel"}));return}d=_,i.toast(_),b()}}}function M(){u?.seat>=0&&y({type:"arcadeLeave",game:"duel"}),i.go("games")}o.addEventListener("click",v=>{const _=v.target.closest("button[data-ygo]");if(!_||_.disabled)return;const A=_.dataset.ygo;if(A==="leave"){M();return}if(A==="rematch"){y({type:"arcadeRematch",game:"duel"});return}if(A==="summon"){y({type:"arcadeAction",game:"duel",action:"summon",index:Number(_.dataset.index)});return}if(A==="attack"){const P=Number(_.dataset.index),L=_.dataset.target;y({type:"arcadeAction",game:"duel",action:"attack",index:P,...L===void 0?{}:{target:Number(L)}})}}),o.addEventListener("click",v=>{const _=v.target.closest("#ygo-end");!_||_.disabled||y({type:"arcadeAction",game:"duel",action:"end"})}),r("#ygo-leave").addEventListener("click",M),c=So({trainer:e,onOpen(){h=!0,d="",g(),b()},onMessage:E,onClose(v){if(h=!1,v==="blocked"){l=!1;return}d="The game server connection closed. Trying to reconnect…",l&&b()}});const w=setInterval(g,2500);this.destroy=()=>{l=!1,clearInterval(w),u?.seat>=0&&y({type:"arcadeLeave",game:"duel"}),c?.close(),c=null},b()}}}const Ar=2*Math.PI*220,Qa=10,$S=["Oval","Peanut","Triangle","Cloverleaf","Star","Serpent","Diamond"],XS=["mountain","ice","desert","space"],vi=XS.flatMap((i,e)=>$S.map((t,n)=>({id:`${i}-${n}`,name:`${i[0].toUpperCase()+i.slice(1)} ${t}`,theme:i,shape:n,tunnels:n%2===1||n===6,grip:i==="ice"?.38:1,gravity:i==="space"?9:22,road:i==="ice"?11987706:i==="desert"?12094293:i==="space"?3355732:4411483,sky:i==="space"?395550:i==="desert"?15779731:i==="ice"?12181232:9557997,ground:i==="space"?527128:i==="desert"?13081186:i==="ice"?10406876:4165466}))),Qn=i=>vi.find(e=>e.id===i)||vi[0],zi=[{id:"comet",name:"Comet GT",body:"coupe",description:"GT3-style endurance racer",color:2546139,speed:60,boost:80,acceleration:.65,steering:22},{id:"viper",name:"Viper Sprint",body:"supercar",description:"Low, wide GT prototype racer",color:16734542,speed:65,boost:86,acceleration:.56,steering:18},{id:"ridge",name:"Ridge Rally",body:"rally",description:"Group A-style turbo rally car",color:16764492,speed:56,boost:75,acceleration:.8,steering:27},{id:"thunder",name:"Thunder GT",body:"muscle",description:"Mustang-style V8 Trans-Am racer",color:8874479,speed:62,boost:82,acceleration:.85,steering:20}],rp=i=>zi.find(e=>e.id===i)||zi[0];function An(i,e=0,t=vi[0]){const n=i/Ar*Math.PI*2,s=t.shape,r=c=>220+(s===0?0:Math.sin(c*(s===1?2:s===2?3:s===3?4:s===4?5:s===5?6:4))*(s===6?18:24)),a=c=>Math.sin(c)*r(c)*(s===0?1.25:1),o=c=>Math.cos(c)*r(c)*(s===0?.8:1),l=Math.atan2(a(n+.001)-a(n-.001),o(n+.001)-o(n-.001));return{x:a(n)-Math.cos(l)*e,z:o(n)+Math.sin(l)*e,y:90+Math.sin(n*3)*(t.theme==="mountain"?16:3),yaw:l}}function qS(i){return Math.max(1,Math.min(Qa,Math.floor(Math.max(0,i)/Ar)+1))}const jS={comet:"/models/racing/cars/gt-race-car.glb",viper:"/models/racing/cars/drift-sedan.glb",ridge:"/models/racing/cars/group-b-rally-car.glb",thunder:"/models/racing/cars/drag-racing-muscle-car.glb"},Di=300;function YS(i){const e=new vt,t=i.color,n=new et(new Mt(1.9,.75,4.2),new st({color:t,roughness:.45,metalness:.2}));n.position.y=.65;const s=new et(new Mt(1.55,.55,1.9),new st({color:1845043,roughness:.25,metalness:.4}));s.position.set(0,1.2,-.15);const r=new Et(.42,.42,.32,14),a=new st({color:1119e3,roughness:.85});for(const[o,l]of[[-1,1.35],[1,1.35],[-1,-1.35],[1,-1.35]]){const c=new et(r,a);c.rotation.z=Math.PI/2,c.position.set(o,.42,l),e.add(c)}return e.add(n,s),e}function KS(i,e=4.7){const t=i.clone(!0);t.updateMatrixWorld(!0);const s=new ln().setFromObject(t).getSize(new z),r=Math.max(s.x,s.y,s.z)||1,a=e/r;t.scale.setScalar(a),t.updateMatrixWorld(!0);const o=new ln().setFromObject(t),l=o.getCenter(new z);return t.position.x-=l.x,t.position.z-=l.z,t.position.y-=o.min.y,t.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),t}function JS(i){let e;try{e=new Kr({antialias:!0})}catch{return i.innerHTML='<p class="race-fallback">This browser cannot draw the 3D race. Use a newer browser to play.</p>',null}e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.toneMapping=Wr;const t=document.createElement("div");t.className="race-canvas",t.append(e.domElement),i.append(t);const n=new qr,s=new Ht(66,16/9,.1,4e3);n.add(new Yr(15333119,4872762,1.25));const r=new Ei(16773590,2.2);r.position.set(180,260,-120),n.add(r);const a=new vt;n.add(a);let o=null,l=null;const c=Array.from({length:8},()=>{const b=new vt;return b.visible=!1,n.add(b),{group:b,key:null,model:null}}),h=new Map;let u=!1;function d(){if(u)return;u=!0;const b=new hu;for(const E of zi){const M=jS[E.id];M&&b.loadAsync(M).then(w=>{h.set(E.id,w.scene);for(const v of c)(v.key===`model:${E.id}`||v.model?.userData.carId===E.id)&&(v.key=null,v.model?.parent?.remove(v.model),v.model=null)}).catch(()=>{})}}function f(b){a.clear(),l&&(n.remove(l),l.geometry.dispose(),l.material.dispose(),l=null),o=b,n.background=new qe(b.sky),n.fog=new eu(b.sky,320,1250);const E=[],M=[],w=[];for(let B=0;B<=Di;B++){const R=B/Di*Ar,G=An(R,-15,b),Q=An(R,15,b);E.push(G.x,G.y+.06,G.z,Q.x,Q.y+.06,Q.z);const N=B/Di*60;if(M.push(0,N,1,N),B<Di){const K=B*2;w.push(K,K+2,K+1,K+1,K+2,K+3)}}const v=new Dt;v.setAttribute("position",new yt(E,3)),v.setAttribute("uv",new yt(M,2)),v.setIndex(w),v.computeVertexNormals();const _=new et(v,new st({color:b.road,roughness:.9,side:an}));_.receiveShadow=!0,a.add(_);for(const B of[-14,14]){const R=[],G=[];for(let K=0;K<=Di;K++){const de=K/Di*Ar,Le=An(de,B-.35,b),Ne=An(de,B+.35,b);if(R.push(Le.x,Le.y+.1,Le.z,Ne.x,Ne.y+.1,Ne.z),K<Di){const ne=K*2;G.push(ne,ne+2,ne+1,ne+1,ne+2,ne+3)}}const Q=new Dt;Q.setAttribute("position",new yt(R,3)),Q.setIndex(G),Q.computeVertexNormals();const N=new et(Q,new bn({color:15262930,side:an}));a.add(N)}l=new et(new Os(8e3,8e3),new st({color:b.ground,roughness:1})),l.rotation.x=-Math.PI/2,l.position.y=68,l.receiveShadow=!0,n.add(l);const A=new On(2.4,8,5),P=new st({color:b.theme==="space"?5070783:3111493,roughness:.85}),L=new nu(A,P,56),F=new St;for(let B=0;B<56;B++){const R=B/56*Ar,G=B%2?25:-25,Q=An(R,G,b);F.position.set(Q.x,Q.y+4,Q.z),F.rotation.set(0,Q.yaw,0),F.updateMatrix(),L.setMatrixAt(B,F.matrix)}L.instanceMatrix.needsUpdate=!0,a.add(L),An(0,0,b);const D=new Os(30,2.4),O=new bn({color:16777215,side:an});for(let B=0;B<10;B++){const R=new et(D,B%2?O:new bn({color:1118481,side:an}));R.scale.x=.2;const G=An(0,-13.5+B*3,b);R.position.set(G.x,G.y+.12,G.z),R.rotation.x=-Math.PI/2,R.rotation.z=-G.yaw,a.add(R)}d()}function p(b){c.forEach((E,M)=>{const w=b?.[M];if(!w){E.group.visible=!1;return}const v=rp(w.car),_=h.has(v.id),A=_?`model:${v.id}`:`fallback:${v.id}`;if(E.key!==A)if(E.key=A,E.group.clear(),_){const P=KS(h.get(v.id));P.userData.carId=v.id,E.model=P,E.group.add(P)}else{const P=YS(v);P.userData.carId=v.id,E.model=P,E.group.add(P)}E.group.visible=!0})}function y(b,E,M){const w=o||Qn();for(let v=0;v<c.length;v++){const _=c[v],A=b?.[v];if(!A){_.group.visible=!1;continue}const P=An(A.distance||0,A.offset||0,w),L=Math.max(0,A.height||0),F=Math.max(0,.09*(1-((A.offset||0)/15)**2));_.group.position.lerp(new z(P.x,P.y+L+(L>.05?0:F),P.z),M?1:1-Math.exp(-E*22)),_.group.rotation.set(0,P.yaw-(A.side||0)*.025+(A.spinTime>0?A.spinTime*Math.PI*10:0),A.roll||0),_.group.visible=!(A.falling>0)&&!(A.protection>0&&Math.floor(performance.now()/100)%2)}}function g(){const b=Math.max(1,i.clientWidth),E=Math.max(1,i.clientHeight);e.setSize(b,E,!1),s.aspect=b/E,s.updateProjectionMatrix()}const m=typeof ResizeObserver=="function"?new ResizeObserver(g):null;m?.observe(i),window.addEventListener("resize",g),g();const S=new z,T=new z;let x=!1;return{setTrack(b){const E=Qn(b);o&&o.id===E.id||(f(E),x=!1)},setCars(b){p(b)},update(b,E,M,w){const v=o||Qn();if(!w||!E?.length){e.render(n,s);return}y(E,b,!x);const _=Math.min(Math.max(b,0),.1),A=E[M]||E[0],P=An(A.distance||0,A.offset||0,v),L=An((A.distance||0)-24,(A.offset||0)*.5,v),F=An((A.distance||0)+18,(A.offset||0)*.6,v);S.set(L.x,L.y+12+Math.max(0,A.height||0)*.4,L.z),T.set(F.x,P.y+3+Math.max(0,A.height||0)*.4,F.z),x?s.position.lerp(S,1-Math.exp(-_*8)):(s.position.copy(S),x=!0),s.lookAt(T),e.render(n,s)},dispose(){m?.disconnect(),window.removeEventListener("resize",g),a.traverse(b=>{if(b.geometry?.dispose(),b.material)for(const E of Array.isArray(b.material)?b.material:[b.material])E.dispose()}),l?.geometry.dispose(),l?.material.dispose(),e.dispose(),t.remove()}}}const wd="jesse-racing-car-v1",Td="jesse-racing-track-v1",Ad="jesse-racing-intent-v1",ZS=6e3,QS=3;function eM(){const i=new URL("/multiplayer",location.href);return i.protocol=location.protocol==="https:"?"wss:":"ws:",i.searchParams.set("mode","racing"),i.href}function Cd(i,e,t,n=s=>s){try{const s=localStorage.getItem(i);if(t.some(r=>n(r)===s))return s}catch{}return e}function tM(){try{const i=sessionStorage.getItem(Ad)||"";if(sessionStorage.removeItem(Ad),i==="host")return"host";if(i.startsWith("join:"))return i}catch{}return"auto"}function nM(i){const e=i.active(),t=$n(),n=t?.gameId==="racing"&&t.mode==="online";let s=Cd(wd,zi[0].id,zi),r=Cd(Td,vi[0].id,vi);const a=tM();return{html:`
      ${si("play")}
      <header class="screen-head">
        <span class="kicker">${Be.car} Racing</span>
        <h1>Race Island</h1>
        <p class="lead">${e?n?`${i.esc(e.name)}, you enter the online race. Choose a car and a track. Race the other trainer over ${Qa} laps.`:`${i.esc(e.name)}, choose a car and a track. The race opens for two online racers. Host a race, or join a trainer who is waiting.`:"Create a trainer before you race."}</p>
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
            <span class="hz-chip hz-world"><b id="race-bar-track">${i.esc(Qn(r).name)}</b><small>Track</small></span>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="race-leave" hidden>Leave race</button>
            <button class="btn small primary" type="button" data-route="games">${Be.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage race-stage">
          <section class="race-garage" id="race-garage">
            <span class="kicker">${Be.car} Race Island garage</span>
            <h2>Choose your car and track</h2>
            <p class="race-status" id="race-status" role="status">Ready. Pick a car, then host or join a race.</p>
            <div class="race-cars" id="race-cars">
              ${zi.map(o=>`
                <button type="button" class="race-car-pick" data-car="${o.id}" aria-pressed="${o.id===s}">
                  <span class="race-car-swatch" style="background:#${o.color.toString(16).padStart(6,"0")}"></span>
                  <b>${i.esc(o.name)}</b>
                  <small>${i.esc(o.description)}</small>
                  <small>${Math.round(o.speed*3.6)} km/h · Boost ${Math.round(o.boost*3.6)}</small>
                </button>`).join("")}
            </div>
            <label class="race-track-pick">
              <span>Track · ${vi.length} layouts and themes</span>
              <select id="race-track">
                ${vi.map(o=>`<option value="${o.id}"${o.id===r?" selected":""}>${i.esc(o.name)}${o.tunnels?" · Tunnels":""}</option>`).join("")}
              </select>
            </label>
            <div class="race-garage-actions">
              <button class="btn primary" type="button" id="race-go">${a.startsWith("join:")?`Join race ${i.esc(a.slice(5).toUpperCase())}`:"Host or join race"}</button>
              <button class="btn ghost" type="button" data-route="games">Back to Games</button>
            </div>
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
          <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
        </div>`}
    `,mount(o){if(!e)return;const l=X=>o.querySelector(X),c=l("#race-garage"),h=l("#race-status"),u=l("#race-wait"),d=l("#race-go"),f=l("#race-host"),p=l("#race-hud"),y=l("#race-result"),g=l("#race-leave"),m=l("#race-track"),S=l("#race-bar-track"),T=l("#race-hud-track"),x=l("#race-hud-pos"),b=l("#race-countdown"),E=l("#race-hud-lap"),M=l("#race-hud-speed"),w=l("#race-hud-boost"),v=l("#race-touch");let _=!0,A=null,P=!1,L=!1,F=0,D=null,O=null,B=null,R=!1,G=a,Q=!1,N=null,K=-1,de=null,Le=null,Ne=!1,ne=null,he=0,Pe=0,Ae=null;const xe=new Set;function fe(X){return!A||A.readyState!==WebSocket.OPEN?!1:(A.send(JSON.stringify(X)),!0)}function ze(X){h&&(h.textContent=X)}function k(X){c.hidden=!X,f.hidden=X,p.hidden=X,X&&(y.hidden=!0),g.hidden=X}function ie(X){if(zi.some(Me=>Me.id===X)){s=X;try{localStorage.setItem(wd,s)}catch{}o.querySelectorAll(".race-car-pick").forEach(Me=>{Me.setAttribute("aria-pressed",String(Me.dataset.car===s))})}}function oe(X){if(vi.some(Me=>Me.id===X)){r=X;try{localStorage.setItem(Td,r)}catch{}S.textContent=Qn(r).name,T.textContent=Qn(r).name,f&&!f.hidden&&ne?.setTrack(r)}}function le(){ne||!f||(ne=JS(f),ne&&ne.setTrack(r))}function ce(){Q=!1,fe({type:"raceHost",track:r,car:s,name:e.name}),ze("Opening a new race…")}function Se(X){Q=!1,fe({type:"raceJoin",code:String(X||"").toUpperCase(),car:s,name:e.name}),ze(`Joining race ${String(X||"").toUpperCase()}…`)}function ge(){Q=!0,fe({type:"raceList"}),ze("Looking for an open race…")}function we(){if(!P||!B){R=!0;return}R=!1,G.startsWith("join:")?Se(G.slice(5)):G==="host"?ce():ge(),G="auto"}function Ke(){if(!_||!L||A&&(A.readyState===WebSocket.OPEN||A.readyState===WebSocket.CONNECTING))return;clearTimeout(O);let X;try{X=new WebSocket(eM())}catch{ze("The race server address is not valid.");return}A=X,O=setTimeout(()=>{X.readyState!==WebSocket.OPEN&&X.close()},ZS),X.addEventListener("open",()=>{clearTimeout(O),A===X&&(P=!0,F=0,B=null,R&&we())}),X.addEventListener("message",Me=>{if(A!==X)return;let H;try{H=JSON.parse(Me.data)}catch{return}H&&typeof H=="object"&&Je(H)}),X.addEventListener("close",Me=>{if(clearTimeout(O),A===X){if(A=null,P=!1,B=null,clearTimeout(de),de=null,Me.code===4403){_=!1,L=!1,_i();return}!_||!L||(N=null,k(!0),ze("The race server connection closed. Trying to reconnect…"),F<QS?(F+=1,D=setTimeout(Ke,5e3)):(ze("The race server is offline. Press Host or join race to try again."),R=!1,d.disabled=!1))}}),X.addEventListener("error",()=>{})}function Je(X){if(X.type==="raceWelcome"){B=X.id,R&&we();return}if(X.type==="raceList"){if(!Q||N)return;const Me=Array.isArray(X.rooms)?X.rooms:[];Me.length?Se(Me[0].code):ce();return}if(X.type==="raceError"){const Me=X.error||"The server refused that action.";if(/Join a race first|Leave your current race first/i.test(Me))return;N?u.textContent=Me:(ze(Me),Q=!1,R=!1,d.disabled=!1);return}if(X.type==="raceClosed"){if(Ne)return;clearTimeout(de),de=null,Le=null,N=null,Q=!1,k(!0),u.hidden=!0,d.hidden=!1,ze(String(X.message||"The race closed.").replace(/\s*Talk to the host bot to race again\.?$/i,""));return}X.type==="raceState"&&U(X)}function U(X){N=X;const Me=Array.isArray(X.players)?X.players:[];if(K=Me.findIndex(H=>H.id===B),X.track&&X.track!==r&&oe(X.track),X.phase==="waiting"){k(!0),u.hidden=!1,d.hidden=!0;const H=Me.map(ye=>ye.name||"Racer").join(" + ")||"You";u.innerHTML=`
            <p><b>Join code: <span class="race-code">${i.esc(X.code||"")}</span></b></p>
            <p class="sub">${i.esc(H)} · ${Me.length}/2 racers · ${i.esc(Qn(X.track).name)}</p>
            <p class="sub">${Me.length<2?"Share this code with a friend, or wait for a trainer in the Games lobby to join.":"Both racers are ready. The race starts now…"}</p>`,ze(Me.length<2?"Waiting for a second racer to join…":"Both racers are ready!"),g.hidden=!1,Me.length===2&&Me[0]?.id===B&&Le!==X.code&&(Le=X.code,clearTimeout(de),de=setTimeout(()=>{de=null,_&&N?.phase==="waiting"&&N.code===X.code&&fe({type:"raceStart"})},900));return}clearTimeout(de),de=null,le(),ne?.setTrack(X.track||r),ne?.setCars(X.cars||[]),k(!1),g.hidden=!1,T.textContent=Qn(X.track||r).name,C(X),X.phase==="finished"?(p.hidden=!0,$(X,Me)):y.hidden=!0}function C(X){const Me=Array.isArray(X.cars)?X.cars:[],H=K>=0?Me[K]:Me[0],ye=Array.isArray(X.players)?X.players:[];if(X.phase==="countdown"?b.textContent=`Starting in ${Math.max(1,Math.ceil(X.countdown||0))}…`:b.textContent="",!H){x.textContent="",E.textContent="",M.textContent="";return}const Re=1+Me.filter((Ve,be)=>be<ye.length&&be!==K&&(Ve.distance||0)>(H.distance||0)).length;x.textContent=`${Re} / ${Math.max(2,ye.length)}`,E.textContent=`Lap ${qS(H.distance||0)} / ${Qa}`,M.textContent=`${Math.round((H.speed||0)*3.6)} km/h`,w.value=Math.round(H.boostEnergy??100)}function $(X,Me){const H=X.winner||null,ye=!!(H&&H.seat===K);l("#race-result-title").textContent=H?ye?`🏆 You win the ${Qa}-lap race!`:`🏁 ${H.name||"The other racer"} wins`:"Race finished";const Re=K>=0?X.cars?.[K]?.car:null;l("#race-result-text").textContent=H?`${Qn(X.track).name} · ${rp(Re).name}${Me.length>1?` · ${Me.length} racers`:""}`:"The race is over.",y.hidden=!1,p.hidden=!0}function Z(){return{left:xe.has("ArrowLeft")||xe.has("KeyA"),right:xe.has("ArrowRight")||xe.has("KeyD"),brake:xe.has("ArrowDown")||xe.has("KeyS"),boost:xe.has("ShiftLeft")||xe.has("ShiftRight"),fire:xe.has("KeyF"),spin:xe.has("Space"),reset:xe.has("KeyR")}}function pe(){!_||!P||N?.phase!=="racing"||fe({type:"raceInput",...Z()})}function J(){L=!1,N&&fe({type:"raceLeave"}),i.go("games")}function De(){Ne=!0,xe.clear(),fe({type:"raceLeave"}),N=null,K=-1,y.hidden=!0,k(!0),d.hidden=!0,ze("Opening a new race…"),setTimeout(()=>{Ne=!1,Q=!1,G="auto",_&&P&&B?ge():_&&(R=!0,Ke())},350)}o.querySelectorAll(".race-car-pick").forEach(X=>{X.addEventListener("click",()=>ie(X.dataset.car))}),m.addEventListener("change",()=>oe(m.value)),d.addEventListener("click",()=>{d.disabled=!0,F=0,L=!0,R=!0,ze("Connecting to the race server…"),P&&B?we():Ke()}),g.addEventListener("click",J),l("#race-again").addEventListener("click",De);const Te=new Set(["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space","KeyF","KeyW","KeyA","KeyS","KeyD","KeyR","ShiftLeft","ShiftRight"]),Ge=X=>{f.hidden||y.hidden===!1||Te.has(X.code)&&(X.preventDefault(),xe.add(X.code))},q=X=>{xe.delete(X.code)},V=()=>xe.clear();window.addEventListener("keydown",Ge),window.addEventListener("keyup",q),window.addEventListener("blur",V);const ue=X=>{const Me=X.target.closest("button[data-key]");Me&&(X.preventDefault(),Me.setPointerCapture?.(X.pointerId),xe.add(Me.dataset.key))},Ce=X=>{const Me=X.target.closest("button[data-key]");Me&&xe.delete(Me.dataset.key)};v.addEventListener("pointerdown",ue),v.addEventListener("pointerup",Ce),v.addEventListener("pointercancel",Ce),v.addEventListener("lostpointercapture",Ce);const Fe=X=>{if(!_)return;he=requestAnimationFrame(Fe);const Me=Math.min(.1,(X-Pe)/1e3||0);Pe=X,N&&(N.phase==="countdown"||N.phase==="racing"||N.phase==="finished")&&ne&&!f.hidden&&ne.update(Me,N.cars||[],K>=0?K:0,!0)};he=requestAnimationFrame(Fe),Ae=setInterval(pe,50),this.destroy=()=>{_=!1,L=!1,clearTimeout(D),clearTimeout(O),clearTimeout(de),clearInterval(Ae),cancelAnimationFrame(he),window.removeEventListener("keydown",Ge),window.removeEventListener("keyup",q),window.removeEventListener("blur",V),v.removeEventListener("pointerdown",ue),v.removeEventListener("pointerup",Ce),v.removeEventListener("pointercancel",Ce),v.removeEventListener("lostpointercapture",Ce),N&&fe({type:"raceLeave"}),A?.close(),A=null,ne?.dispose(),ne=null},ie(s),oe(r)}}}const iM="jesse-games-solo-v1";function sM(i){const e=i.active();let t=null;try{t=JSON.parse(localStorage.getItem(iM)||"null")}catch{t=null}const n=$n(),s=n?.gameId==="horizon"?n.mode:null,r=e?.name||t?.name||"Tracker",a=t&&Object.hasOwn(Hi,t.mode)?t.mode:null,o=s||(a?"solo":null),l=a?Hi[a]:null,c=typeof t?.worldName=="string"&&t.worldName.trim()?t.worldName.trim():"Horizon islands",h=new URLSearchParams({name:r,v:"14"});a&&h.set("mode",a),o&&h.set("play",o),o==="solo"&&h.set("mp","off"),h.set("world",c);const u=`/horizon/index.html?${h.toString()}`;return{html:`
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
            ${o?`<span class="hz-chip hz-world"><b>${i.esc(jb[o])}</b><small>Mode</small></span>`:l?`<span class="hz-chip hz-world"><b>${i.esc(l.label)}</b><small>Mode</small></span>`:""}
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="hz-reload">${Be.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${Be.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="hz-loading"><span class="ball small spin" aria-hidden="true"></span> Boarding the Brave Olivine…</p>
          <iframe id="hz-frame" class="hz-frame" src="${i.esc(u)}" title="Pokémon Horizon" allow="gamepad; fullscreen; autoplay" allowfullscreen></iframe>
        </div>
      </div>
    `,mount(d){const f=d.querySelector("#hz-frame"),p=d.querySelector("#hz-loading");if(!f)return;const y=g=>{if(g.origin!==location.origin||g.data?.type!=="jesse-horizon-character")return;const m=String(g.data.id||"");if(!m)return;i.setActiveTrainer(m),i.syncChrome();const S=i.active(),T=d.querySelector(".hz-chip b");S&&T&&(T.textContent=S.name),i.toast(`${S?.name||"Character"} is now your character.`)};window.addEventListener("message",y),this.destroy=()=>window.removeEventListener("message",y),f.addEventListener("load",()=>p?.classList.add("is-hidden")),d.querySelector("#hz-reload")?.addEventListener("click",()=>{p?.classList.remove("is-hidden"),f.src=`${u}&restart=${Date.now()}`,i.toast("Horizon view restarted.")})}}}const rM="jesse-games-solo-v1";function aM(i){const e=i.active();if(!e)return{html:`
        <section class="panel">
          <div class="empty-state">
            <p style="margin:0 0 12px">Create a trainer before you enter JesseWorld.</p>
            <button class="btn primary" type="button" data-route="create">${Be.plus} Create a trainer</button>
          </div>
        </section>`,mount(){}};let t=null;try{t=JSON.parse(localStorage.getItem(rM)||"null")}catch{t=null}const n=Kb(),s=n?.shared!==!1,r=e.name,a=t&&Object.hasOwn(Hi,t.mode)?t.mode:"adventure",o=Hi[a].label,l=typeof n?.roomName=="string"&&n.roomName.trim()?n.roomName.trim():"Shared world",c=s?l:typeof t?.worldName=="string"&&t.worldName.trim()?t.worldName.trim():"Monster Island",h=new URLSearchParams({lobby:"1",id:e.id,name:r,look:JSON.stringify(e.look),creative:a==="creative"?"1":"0",shared:s?"1":"0",world:c,v:"3"});s&&n?.roomId&&h.set("room",String(n.roomId));const u=`/world/index.html?${h.toString()}`;let d=null;return{html:`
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
            <button class="btn small ghost" type="button" id="jw-reload">${Be.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${Be.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="jw-loading"><span class="ball small spin" aria-hidden="true"></span> ${s?"Joining the shared world…":"Opening your world…"}</p>
          <iframe id="jw-frame" class="hz-frame" src="${i.esc(u)}" title="JesseWorld" allow="gamepad; fullscreen; autoplay" allowfullscreen></iframe>
        </div>
      </div>
    `,mount(f){d=f.querySelector("#jw-frame");const p=f.querySelector("#jw-loading");d&&(d.addEventListener("load",()=>p?.classList.add("is-hidden")),f.querySelector("#jw-reload")?.addEventListener("click",()=>{p?.classList.remove("is-hidden"),d.src=`${u}&restart=${Date.now()}`,i.toast("JesseWorld view restarted.")}))},destroy(){try{d?.contentDocument?.getElementById("save")?.click()}catch{}d=null}}}function oM(i){return{html:`
      <section class="panel access-denied">
        <span class="kicker">${Be.close} Access restricted</span>
        <h1>Access restricted</h1>
        <p class="lead">This game is not available from your network. Contact the administrator.</p>
        <div class="step-nav" style="justify-content:center">
          <button class="btn primary" type="button" id="retry">${Be.refresh} Try again</button>
        </div>
      </section>`,mount(e){e.querySelector("#retry").addEventListener("click",()=>location.replace("/"))}}}const ap={home:_p,create:Xb,games:n1,solo:i1,online:s1,chess:nS,uno:dS,snakes:PS,monopoly:VS,yugioh:WS,racing:nM,horizon:sM,jesseworld:aM,"access-denied":oM},Rd=[{route:"home",label:"Lobby",icon:"home"},{route:"games",label:"Games",icon:"dice"},{route:"create",label:"Trainer",icon:"trainer"},{route:"solo",label:"Solo",icon:"solo"},{route:"online",label:"Online",icon:"online"}],lM=document.querySelector("#app"),Rl=document.querySelector("#toast");lM.innerHTML=`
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
`;const Pl=document.querySelector("#view"),cM=document.querySelector(".nav"),uM=document.querySelector(".dock"),Pd=document.querySelector(".player-chip");function mr(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}let Ld=null;function op(i){Rl.textContent=i,Rl.classList.add("show"),clearTimeout(Ld),Ld=setTimeout(()=>Rl.classList.remove("show"),3600)}let Cr="home",eo=null,Id=0,Ll=!1;const lp={icons:Be,esc:mr,toast:op,go(i){location.hash===`#/${i}`?ho():location.hash=`#/${i}`},refresh:()=>ho(),syncChrome:()=>cp(),active:()=>Od(),trainers:()=>pp(),saveTrainer:gp,removeTrainer:vp,setActiveTrainer:mp};function hM(){const i=(location.hash.replace(/^#\/?/,"")||"home").split("?")[0];return ap[i]?i:"home"}function cp(){const i=Od();cM.innerHTML=Rd.map(e=>`<button type="button" data-route="${e.route}"${e.route===Cr?' aria-current="page"':""}>${mr(e.label)}</button>`).join(""),uM.innerHTML=Rd.map(e=>`<button type="button" data-route="${e.route}"${e.route===Cr?' aria-current="page"':""}>${Be[e.icon]}<span>${mr(e.label)}</span></button>`).join(""),Pd.innerHTML=i?`<span class="avatar-dot" aria-hidden="true">${mr(Wi(i.name))}</span><span class="chip-name">${mr(i.name)}</span>`:'<span class="avatar-dot" aria-hidden="true">+</span><span class="chip-name">New trainer</span>',Pd.setAttribute("aria-label",i?`Current trainer ${i.name}. Open character creation.`:"Create a trainer")}async function ho(){const i=++Id,e=hM();if(await Fl(),i!==Id)return;Cr=e,gu()?Ll||(Ll=!0,op("Could not load JesseWorld players: "+gu())):Ll=!1,document.body.dataset.screen=Cr,eo?.destroy?.(),eo=null,Pl.innerHTML="";const t=ap[Cr](lp);Pl.innerHTML=t.html,eo=t,t.mount?.(Pl),cp(),window.scrollTo(0,0)}document.addEventListener("click",i=>{const e=i.target.closest("[data-route]");e&&lp.go(e.dataset.route)});window.addEventListener("hashchange",ho);window.addEventListener("beforeunload",()=>eo?.destroy?.());location.pathname.replace(/\/+$/,"")==="/access-denied"&&history.replaceState(null,"","/#/access-denied");location.hash||(location.hash="#/home");ho();
