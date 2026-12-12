(() => {
  if (window.__ib2) return;
  window.__ib2 = true;

  const I = {
    paper:'<path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h8"/>',
    grid:'<path d="M4 4h16v16H4zM9 4v16M15 4v16M4 9h16M4 15h16"/>',
    plain:'<rect x="4" y="4" width="16" height="16" rx="2"/>',
    off:'<circle cx="12" cy="12" r="8"/><path d="M6 18L18 6"/>', dot:'<circle cx="12" cy="12" r="5" fill="currentColor"/>',
    ring:'<circle cx="12" cy="12" r="8" stroke-width="3"/>', spotlight:'<path fill="currentColor" fill-rule="evenodd" d="M3 3h18v18H3zM12 7a5 5 0 100 10 5 5 0 000-10z"/>',
    select:'<path d="M5 6V4h12v2M11 4v10M8 14h6"/><path d="M4 19h16" stroke="#eab308" stroke-width="4"/>',
    shapes:'<path d="M4 4h9v9H4z"/><circle cx="15" cy="15" r="5"/>', more:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
    rotate:'<path d="M4 4h16v5H4zM4 12h5v8H4zM13 20h3a4 4 0 004-4v-3"/>', style:'<circle cx="12" cy="12" r="8" fill="currentColor"/>',
    move:'<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
    fade:'<circle cx="12" cy="12" r="9" stroke-dasharray="3 4"/><path d="M12 7v5l3 2"/>',
    sessions:'<path d="M3 6h6l2 3h10v11H3z"/>',
    cursor:'<path d="M5 3l14 8-6 2-3 6z"/>', pen:'<path d="M4 20l4-1L20 7l-3-3L5 16z"/>',
    marker:'<path d="M9 14l-3 3h5l1-1M9 14l8-10 4 3-9 9zM4 21h16"/>', line:'<path d="M5 19L19 5"/>',
    arrow:'<path d="M5 19L19 5M10 5h9v9"/>', rect:'<path d="M4 6h16v12H4z"/>',
    ellipse:'<ellipse cx="12" cy="12" rx="9" ry="7"/>',
    wavy:'<path d="M2 13c1.5-5 3.5-5 5 0s3.5 5 5 0 2-3 6-3M16 6l4 4-4 4"/>', curve:'<path d="M4 19C5 10 10 6 19 6M15 3l4 3-4 3"/>', text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    number:'<circle cx="12" cy="12" r="9"/><path d="M10 9l2-2v10"/>',
    eraser:'<path d="M8 20l-5-5L14 4l7 7-9 9zM8 10l7 7M12 20h9"/>',
    pointer:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/>', laser:'<path d="M3 21l9-9M16 3v3M21 8h-3M20 4l-2 2"/><circle cx="14" cy="10" r="2"/>',
    undo:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 016 6"/>', redo:'<path d="M15 7l5 5-5 5M20 12H10a6 6 0 00-6 6"/>',
    reset:'<path d="M5 12a7 7 0 107-7H7M10 2L7 5l3 3"/>', clear:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    board:'<path d="M3 4h18v12H3zM8 21l4-5 4 5"/>', prev:'<path d="M15 5l-7 7 7 7"/>', next:'<path d="M9 5l7 7-7 7"/>',
    png:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>', min:'<path d="M5 18h14"/>', close:'<path d="M6 6l12 12M18 6L6 18"/>'
  };
  const PAPER_MODES = ["ruled", "grid", "plain"];
  const PAPER_LABELS = { ruled: "Ruled paper", grid: "Graph paper", plain: "Plain board" };
  const NAMES = {paper:"Board page style: Ruled / Graph / Plain (U)",move:"Move a mark; Delete key removes it (V)",fade:"Fading ink (F)",sessions:"Sessions",cursor:"Use page (C)",pen:"Pen (P)",marker:"Highlighter (H)",line:"Line (I)",arrow:"Arrow (A)",wavy:"Wavy arrow, like a ray (4)",curve:"Curved arrow; drag the way it should bend (5)",rect:"Box (R)",ellipse:"Circle (O)",text:"Text note (S)",number:"Number marker (N)",select:"Text highlighter (T)",shapes:"Shapes",style:"Color and size",more:"More",rotate:"Horizontal / vertical",eraser:"Eraser (E)",pointer:"Pointer style",off:"No pointer",dot:"Dot",ring:"Ring",spotlight:"Spotlight",laser:"Laser (L)",undo:"Undo (Z)",redo:"Redo (Y)",reset:"Restart numbers at 1",clear:"Clear all",eye:"Hide / show marks (X)",board:"Whiteboard (W)",prev:"Previous board page",next:"Next / new board page",png:"Save screenshot as PNG",min:"Minimize (M)",close:"Close"};
  for (const [k,v] of Object.entries({off:"0",dot:"1",ring:"2",spotlight:"3",reset:"J",clear:"K",png:"G",sessions:"B",rotate:"D",prev:",",next:".",style:"Q color, [ ] size",close:"Alt+Shift+A"})) NAMES[k]+=` (${v})`;
  const SHAPES = ["line","arrow","wavy","curve","rect","ellipse"];
  const TOOLS = ["cursor","pen","marker",...SHAPES,"text","number","select","move","eraser"];
  const unit = (a,b) => { const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1; return [(b[0]-a[0])/d,(b[1]-a[1])/d]; };
  const waveHead = size => 14+size*1.6;
  function wavePts(a,b,size) {
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]), [ux,uy]=unit(a,b), amp=4+size*1.2, n=Math.max(2,Math.round(len/(10+size*2.5))), steps=Math.max(24,Math.ceil(len/3)), calm=Math.min(len*.4,waveHead(size)*1.6);
    return Array.from({length:steps+1},(_,i)=>{ const t=i/steps, w=amp*Math.sin(Math.PI*n*t)*Math.min(1,(1-t)*len/calm); return [a[0]+(b[0]-a[0])*t-uy*w,a[1]+(b[1]-a[1])*t+ux*w]; });
  }
  const bez = (a,k,b,n=32) => Array.from({length:n+1},(_,i)=>{ const t=i/n, u=1-t; return [u*u*a[0]+2*u*t*k[0]+t*t*b[0],u*u*a[1]+2*u*t*k[1]+t*t*b[1]]; });
  function bend(a,b,path) {
    const dx=b[0]-a[0], dy=b[1]-a[1], len=Math.hypot(dx,dy)||1, nx=-dy/len, ny=dx/len;
    let best=0;
    for (const v of path) { const d=(v[0]-a[0])*nx+(v[1]-a[1])*ny; if (Math.abs(d)>Math.abs(best)) best=d; }
    if (Math.abs(best)<Math.max(6,len*.08)) best=len*.18;
    return [(a[0]+b[0])/2+nx*best*2,(a[1]+b[1])/2+ny*best*2];
  }
  const svg = k => `<svg viewBox="0 0 24 24">${I[k]}</svg>`;
  const key = "ib2:" + location.href.split("#")[0];
  const blank = () => ({items:[], undo:[], redo:[], g:0});

  const NOTE_FONT = '"IBNoteHand","IBNoteBangla","Bradley Hand","Comic Sans MS","Segoe Script","Chalkboard SE","Caveat","Noto Sans Bengali","Kalpurush","Siyam Rupali",cursive,sans-serif';
  const noteFont = size => `${Math.max(32, size * 6)}px ${NOTE_FONT}`;

  let host, bar, bubble, cv, fx, c, f, info;
  let paperMode="ruled", vertical=false, shape=null, hl="#facc15", fly=null, tool="cursor", pointer="off", laser=false, color="#ef4444", size=4;
  let web=blank(), boards=[blank()], bi=0, board=false, hidden=false;
  let fading=false, temps=[], picked=null, grab=null, box=null, panel=null, cur=null, erasing=null, mouse=null, trail=[], pos={x:60,y:14}, raf=0;
  const page = () => board ? boards[bi] : web;
  const off = () => board ? {x:0,y:0} : {x:scrollX,y:scrollY};
  const pt = e => [e.clientX+off().x, e.clientY+off().y];

  function paperIcon() {
    return paperMode === "grid" ? svg("grid") : paperMode === "plain" ? svg("plain") : svg("paper");
  }

  async function open() {
    host = document.createElement("div");
    host.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none";
    const s = host.attachShadow({mode:"open"});
    const handUrl = chrome.runtime.getURL("fonts/Caveat-VariableFont_wght.ttf");
    const banglaUrl = chrome.runtime.getURL("fonts/Galada-Regular.ttf");
    const fontFaceCss = `
      @font-face{font-family:"IBNoteHand";src:url("${handUrl}");font-weight:100 900;font-style:normal}
      @font-face{font-family:"IBNoteBangla";src:url("${banglaUrl}");font-weight:400;font-style:normal}
    `;
    s.innerHTML = `<style>
      ${fontFaceCss}
      canvas{position:fixed;inset:0;width:100vw;height:100vh}
      #fx{pointer-events:none}
      #bar,#bubble,.fly{position:fixed;box-sizing:border-box;pointer-events:auto;background:#fffffff2;color:#27272a;border:1px solid #0000001a;box-shadow:0 8px 30px #0000002e;backdrop-filter:blur(12px)}
      #bar,.fly{display:flex;align-items:center;gap:2px;padding:5px;border-radius:14px}
      #bar{max-width:98vw;max-height:98vh;overflow:auto;scrollbar-width:none;cursor:grab;touch-action:none}
      #bar.v{flex-direction:column}
      button{all:unset;flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;cursor:pointer}
      button:hover{background:#0000000f} button.on{background:#18181b;color:#fff} button:focus-visible{outline:2px solid #6366f1}
      svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
      hr{flex:none;border:0;margin:3px;background:#0000001f;width:1px;height:20px} .v hr{width:20px;height:1px}
      #grip{flex:none;padding:2px 4px;color:#a1a1aa;font:14px system-ui;user-select:none}
      #info{color:#71717a;font:11px system-ui;padding:0 4px;white-space:nowrap}
      input[type=color]{width:28px;height:28px;border:0;padding:0;background:none} input[type=range]{width:90px;accent-color:#18181b}
      .sw{width:20px;height:20px;border-radius:50%;margin:0 2px;border:1px solid #0002;box-sizing:border-box}
      #pointer button{display:flex;gap:6px;width:auto;padding:0 8px;font:12px system-ui} .float{position:fixed;box-sizing:border-box;pointer-events:auto}
      input.float{background:transparent;border:0;outline:none;box-shadow:none;padding:0;min-width:12px;width:auto;font-family:${NOTE_FONT}!important;animation:ibBlink 1s step-end infinite}
      @keyframes ibBlink{50%{caret-color:transparent}}
      div.float{top:50%;left:50%;transform:translate(-50%,-50%);width:min(420px,92vw);max-height:70vh;overflow:auto;background:#fff;color:#27272a;padding:14px;border-radius:14px;border:1px solid #0000001a;box-shadow:0 12px 40px #0004;font:13px system-ui}
      div.float button{display:inline-block;width:auto;height:auto;padding:6px 10px;background:#f4f4f5;margin:2px}
      .row{display:flex;align-items:center;margin-top:6px}.row span{flex:1;overflow-wrap:anywhere}
      #bubble{width:44px;height:44px;border-radius:50%} [hidden]{display:none!important}
    </style><canvas id="cv"></canvas><canvas id="fx"></canvas><div id="bar"><span id="grip" title="Drag to move">⠿</span></div><div class="fly" id="shapes" hidden></div><div class="fly" id="style" hidden></div><div class="fly" id="more" hidden></div><div class="fly" id="pointer" hidden></div><button id="bubble" hidden title="Restore InkBoard">${svg("pen")}</button>`;
    [cv,fx,bar,bubble] = ["cv","fx","bar","bubble"].map(i => s.getElementById(i));
    const add = (to,list) => { for (const k of list.split(" ")) {
      if (k==="|") { to.append(document.createElement("hr")); continue; }
      const b=document.createElement("button");
      b.dataset.k=k; b.title=NAMES[k]; b.ariaLabel=NAMES[k]; b.innerHTML=svg(k);
      b.onpointerdown=e=>e.preventDefault(); b.onclick=()=>act(k); to.append(b);
    }};
    add(bar,"cursor pen marker select shapes text number move eraser | pointer laser fade | style undo redo board prev next");
    bar.insertAdjacentHTML("beforeend",'<span id="info"></span>');
    add(bar,"| more min");
    add(s.getElementById("shapes"),SHAPES.join(" "));
    add(s.getElementById("pointer"),"off dot ring spotlight");
    for (const b of s.querySelectorAll("#pointer button")) b.append(NAMES[b.dataset.k]);
    add(s.getElementById("more"),"paper eye reset clear png sessions rotate close");
    const st=s.getElementById("style");
    const setColor = v => { if (tool==="select") hl=v; else color=v; ui(); };
    for (const v of ["#ef4444","#facc15","#22c55e","#3b82f6","#a855f7","#18181b"]) {
      const b=document.createElement("button"); b.className="sw"; b.style.background=v; b.ariaLabel="Color "+v;
      b.onpointerdown=e=>e.preventDefault(); b.onclick=()=>setColor(v); st.append(b);
    }
    st.insertAdjacentHTML("beforeend",`<input type="color" title="Custom color"><input type="range" min="2" max="18" value="${size}" title="Brush and pointer size">`);
    const [pick,range] = st.querySelectorAll("input");
    pick.oninput = () => setColor(pick.value); range.oninput = () => size=+range.value;
    info = s.getElementById("info");
    document.documentElement.append(host);
    for (const [family, url, opt] of [
      ["IBNoteHand", handUrl, {}],
      ["IBNoteBangla", banglaUrl, { weight: "400" }]
    ]) {
      try {
        const ff = new FontFace(family, `url("${url}")`, opt);
        await ff.load();
        document.fonts.add(ff);
      } catch {}
    }
    c=cv.getContext("2d"); f=fx.getContext("2d");
    drag(bar); drag(bubble, () => minimize(false));
    cv.onpointerdown=down; cv.onpointermove=move; cv.onpointerup=cv.onpointercancel=up;
    try {
      const d = await chrome.storage.local.get([key,"ib2:boards","ib2:pos","ib2:vertical","ib2:paper","ib2:ruled"]);
      if (PAPER_MODES.includes(d["ib2:paper"])) paperMode=d["ib2:paper"];
      else if (d["ib2:ruled"]===false) paperMode="plain";
      vertical=!!d["ib2:vertical"];
      if (d[key]) web={...blank(),...d[key]};
      if (d["ib2:boards"]) boards=d["ib2:boards"].map(p=>({...blank(),...p}));
      if (d["ib2:pos"]) pos=d["ib2:pos"];
    } catch {}
    if (!host) return;
    bi=Math.min(bi,boards.length-1); resize(); place(); ui(); loop();
  }
  function close() { cancelAnimationFrame(raf); host.remove(); host=null; box=panel=picked=null; temps=[]; }
  const toggle = () => host ? close() : open();

  function place() {
    for (const el of [bar,bubble]) {
      el.style.left=Math.max(0,Math.min(pos.x,innerWidth-(el.offsetWidth||44)))+"px";
      el.style.top=Math.max(0,Math.min(pos.y,innerHeight-(el.offsetHeight||44)))+"px";
    }
  }
  function drag(el, click) {
    el.onpointerdown = e => {
      if (el===bar && e.target.closest("button")) return;
      if (el===bar) flyout(null);
      const r=el.getBoundingClientRect(), dx=e.clientX-r.left, dy=e.clientY-r.top; let moved=false;
      el.setPointerCapture(e.pointerId);
      el.onpointermove = m => {
        if (Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)<4 && !moved) return;
        moved=true; pos={x:m.clientX-dx,y:m.clientY-dy}; place();
      };
      el.onpointerup = () => {
        el.onpointermove=el.onpointerup=null;
        if (moved) chrome.storage.local.set({"ib2:pos":pos}); else click?.();
      };
    };
    if (click) el.onkeydown = e => { if (e.key==="Enter") click(); };
  }
  function minimize(on) { flyout(null); bar.hidden=on; bubble.hidden=!on; if (on) ui(); place(); }

  function flyout(id) {
    fly=id;
    for (const el of host.shadowRoot.querySelectorAll(".fly")) el.hidden=el.id!==id;
    if (!id) return;
    const el=host.shadowRoot.getElementById(id), a=bar.querySelector(`[data-k="${id}"]`).getBoundingClientRect(), b=bar.getBoundingClientRect();
    let x=a.left, y=b.bottom+6;
    if (vertical) { x=b.right+6; y=a.top; if (x+el.offsetWidth>innerWidth) x=b.left-el.offsetWidth-6; }
    else if (y+el.offsetHeight>innerHeight) y=b.top-el.offsetHeight-6;
    el.style.left=Math.max(4,Math.min(x,innerWidth-el.offsetWidth-4))+"px";
    el.style.top=Math.max(4,Math.min(y,innerHeight-el.offsetHeight-4))+"px";
  }
  function ui() {
    bar.classList.toggle("v",vertical);
    const q=k=>host.shadowRoot.querySelector(`[data-k="${k}"]`);
    if (SHAPES.includes(tool)) shape=tool;
    q("shapes").innerHTML=svg(SHAPES.includes(tool) ? tool : "shapes");
    q("paper").innerHTML=paperIcon();
    q("paper").title=`Board page: ${PAPER_LABELS[paperMode]} (U to cycle)`;
    q("pointer").innerHTML=svg(pointer==="off"?"pointer":pointer);
    q("pointer").title="Pointer: "+NAMES[pointer];
    bubble.innerHTML=svg(laser?"laser":tool);
    q("style").style.color=tool==="select"?hl:color;
    for (const b of host.shadowRoot.querySelectorAll("button[data-k]")) {
      const k=b.dataset.k;
      b.classList.toggle("on", k===tool || k===pointer || (k==="shapes"&&SHAPES.includes(tool)) || (k==="pointer"&&pointer!=="off") || (k==="laser"&&laser) || (k==="board"&&board) || (k==="eye"&&hidden) || (k==="fade"&&fading) || (k==="paper"&&paperMode!=="plain"));
      if (k==="prev"||k==="next"||k==="paper") b.hidden=!board;
    }
    cv.style.pointerEvents = tool==="cursor"&&!board || tool==="select" ? "none" : "auto";
    cv.style.cursor = tool==="cursor" ? "default" : "crosshair";
    info.textContent = board ? `${bi+1}/${boards.length}` : "";
    draw(); place();
  }
  function save() {
    const strip = p => ({items:p.items,g:p.g});
    chrome.storage.local.set({[key]:strip(web),"ib2:boards":boards.map(strip)}).catch(()=>info.textContent="Not saved");
  }
  function commit(items) {
    const p=page(); p.undo.push(p.items); if (p.undo.length>60) p.undo.shift();
    p.items=items; p.redo=[]; draw(); save();
  }
  function act(k) {
    if (!host) return;
    box?.blur();
    if (["shapes","style","more","pointer"].includes(k)) return flyout(fly===k?null:k);
    flyout(null);
    if (k==="rotate") { vertical=!vertical; chrome.storage.local.set({"ib2:vertical":vertical}); }
    const p=page();
    picked=null;
    if (k==="fade") fading=!fading;
    else if (k==="sessions") return sessions(!panel);
    else if (TOOLS.includes(k)) { tool=k; hidden=false; if (k!=="cursor") laser=false; }
    else if (["off","dot","ring","spotlight"].includes(k)) pointer=k;
    else if (k==="laser") { laser=!laser; if (laser) tool="cursor"; }
    else if (k==="undo" && p.undo.length) { p.redo.push(p.items); p.items=p.undo.pop(); save(); }
    else if (k==="redo" && p.redo.length) { p.undo.push(p.items); p.items=p.redo.pop(); save(); }
    else if (k==="reset") { p.g++; save(); }
    else if (k==="clear" && p.items.length) commit([]);
    else if (k==="eye") hidden=!hidden;
    else if (k==="paper") {
      paperMode=PAPER_MODES[(PAPER_MODES.indexOf(paperMode)+1)%PAPER_MODES.length];
      chrome.storage.local.set({"ib2:paper":paperMode,"ib2:ruled":paperMode!=="plain"});
    }
    else if (k==="color") {
      const list=["#ef4444","#facc15","#22c55e","#3b82f6","#a855f7","#18181b"], next=v=>list[(list.indexOf(v)+1)%list.length];
      if (tool==="select") hl=next(hl); else color=next(color);
    }
    else if (k==="smaller"||k==="bigger") {
      size=Math.max(2,Math.min(18,size+(k==="bigger"?2:-2)));
      host.shadowRoot.querySelector("input[type=range]").value=size;
    }
    else if (k==="board") board=!board;
    else if (k==="prev") bi=Math.max(0,bi-1);
    else if (k==="next") { if (++bi===boards.length) boards.push(blank()); save(); }
    else if (k==="png") return shot();
    else if (k==="min") return minimize(!bar.hidden);
    else if (k==="close") return close();
    ui();
    if (k==="select") highlight();
  }

  function down(e) {
    flyout(null);
    if (e.button || tool==="cursor" || hidden) return;
    e.preventDefault();
    const p=pt(e);
    if (tool==="text") {
      typeAt(e,p);
      return;
    }
    if (tool==="number") {
      const g=page().g, n=1+Math.max(0,...page().items.filter(o=>o.t==="number"&&o.g===g).map(o=>o.n));
      commit([...page().items,{t:"number",p:[p],n,g,color,size}]);
      return;
    }
    cv.setPointerCapture(e.pointerId);
    if (tool==="move") {
      picked=[...page().items].reverse().find(o=>hit(o,p))||null;
      if (picked) { erasing=page().items; grab={p,o:picked}; }
      draw();
    }
    else if (tool==="eraser") { erasing=page().items; erase(p); }
    else {
      cur={t:tool,p:[p,p],color,size};
      if (tool==="curve") cur.path=[p];
      if (board && tool==="pen") Object.assign(cur,{note:true,p:[[...p,1],[...p,1]],ms:e.timeStamp});
    }
  }
  function move(e) {
    if (grab) {
      const q=pt(e), o={...grab.o,p:grab.o.p.map(v=>[v[0]+q[0]-grab.p[0],v[1]+q[1]-grab.p[1],...v.slice(2)])};
      page().items=erasing.map(i=>i===grab.o?o:i); picked=o; draw();
    }
    else if (erasing) erase(pt(e));
    else if (cur) {
      const a=cur.p[0]; let q=pt(e);
      const free=cur.t==="pen"||cur.t==="marker";
      if (e.shiftKey) {
        const dx=q[0]-a[0], dy=q[1]-a[1];
        if (cur.t==="rect"||cur.t==="ellipse") { const m=Math.max(Math.abs(dx),Math.abs(dy)); q=[a[0]+m*(Math.sign(dx)||1),a[1]+m*(Math.sign(dy)||1)]; }
        else { const g=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*Math.PI/4, d=Math.hypot(dx,dy); q=[a[0]+d*Math.cos(g),a[1]+d*Math.sin(g)]; }
        cur.p=[a,q];
      } else if (cur.note) ink(e); else if (free) cur.p.push(q); else cur.p=[a,q];
      if (cur.t==="curve") { cur.path.push(q); cur.p=[a,cur.p[1],bend(a,cur.p[1],cur.path)]; }
      draw();
    }
  }
  function ink(e) {
    const events=e.getCoalescedEvents?.();
    for (const m of events?.length ? events : [e]) {
      const [x,y,w]=cur.p[cur.p.length-1], q=pt(m);
      const nx=x+(q[0]-x)*.65, ny=y+(q[1]-y)*.65;
      const speed=Math.hypot(nx-x,ny-y)/Math.max(8,m.timeStamp-cur.ms);
      const want=m.pointerType==="pen" ? .35+m.pressure*1.3 : Math.max(.55,Math.min(1.35,1.35-speed*.5));
      cur.p.push([nx,ny,w*.7+want*.3]); cur.ms=m.timeStamp;
    }
  }
  function up() {
    if (erasing) {
      const after=page().items;
      if (after!==erasing) { page().items=erasing; commit(after); }
      erasing=grab=null;
    }
    if (cur) {
      const {path,...o}=cur; cur=null;
      if (SHAPES.includes(o.t) && Math.hypot(o.p[1][0]-o.p[0][0],o.p[1][1]-o.p[0][1])<4) return draw();
      if (fading) { temps.push({...o,at:performance.now(),pg:page()}); draw(); } else commit([...page().items,o]);
    }
  }

  function textW(o) {
    c.save();
    c.font = noteFont(o.size);
    const w = c.measureText(o.text).width;
    c.restore();
    return w;
  }

  function hit(o,q) {
    const r=size*2+6;
    const seg=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dy)};
    let [a,b]=o.p, pts=o.p;
    if (o.t==="number") return Math.hypot(q[0]-a[0],q[1]-a[1])<r+10+o.size;
    if (o.t==="text") { const h=Math.max(16,o.size*4); return q[0]>a[0]-r&&q[0]<a[0]+textW(o)+r&&q[1]>a[1]-h-r&&q[1]<a[1]+r; }
    if (o.t==="hl") {
      const minX=Math.min(a[0],b[0]), maxX=Math.max(a[0],b[0]), minY=Math.min(a[1],b[1]), maxY=Math.max(a[1],b[1]);
      return q[0]>minX-r&&q[0]<maxX+r&&q[1]>minY-r&&q[1]<maxY+r;
    }
    if (o.t==="rect") pts=[a,[b[0],a[1]],b,[a[0],b[1]],a];
    if (o.t==="wavy") pts=wavePts(a,b,o.size);
    if (o.t==="curve") pts=bez(a,o.p[2]||a,b);
    if (o.t==="ellipse") pts=Array.from({length:41},(_,i)=>[(a[0]+b[0])/2+(b[0]-a[0])/2*Math.cos(i*Math.PI/20),(a[1]+b[1])/2+(b[1]-a[1])/2*Math.sin(i*Math.PI/20)]);
    const w=r+(o.t==="marker"?o.size*2:o.size/2);
    return pts.some((v,i)=>i&&seg(pts[i-1],v)<w);
  }
  function erase(q) {
    const left=page().items.filter(o=>!hit(o,q));
    if (left.length!==page().items.length) { page().items=left; draw(); }
  }

  function typeAt(e, p) {
    box?.blur();
    const el = box = document.createElement("input"), target = page(), style = { color, size };
    const fontSize = Math.max(16, size * 4);
    el.className = "float";
    el.style.cssText = `left:${Math.max(8, Math.min(e.clientX, innerWidth - 40))}px;top:${Math.max(8, Math.min(e.clientY - fontSize * 0.7, innerHeight - fontSize - 12))}px;color:${color};caret-color:${color};font:${noteFont(size)};font-family:${NOTE_FONT};width:${Math.max(24, fontSize * 1.2)}px`;
    let done = false;
    const syncW = () => { el.style.width = Math.max(24, el.value.length * fontSize * 0.65 + fontSize * 0.7) + "px"; };
    const finish = keep => {
      if (done) return; done = true;
      const text = el.value.trim(); el.remove(); box = null;
      if (keep && text && target === page()) commit([...target.items, { t: "text", p: [p], text, ...style }]);
    };
    el.oninput = syncW;
    el.onblur = () => finish(true);
    el.onkeydown = k => { k.stopPropagation(); if (k.key === "Enter") finish(true); if (k.key === "Escape") finish(false); };
    el.onkeyup = el.onkeypress = k => k.stopPropagation();
    host.shadowRoot.append(el); el.focus();
  }
  async function sessions(show) {
    panel?.remove(); panel=null;
    if (!show) return;
    const el=panel=document.createElement("div"); el.className="float";
    host.shadowRoot.append(el);
    const list=(await chrome.storage.local.get("ib2:sessions"))["ib2:sessions"]||[];
    const store=async()=>{ try { await chrome.storage.local.set({"ib2:sessions":list}); } catch { alert("Could not save sessions"); } sessions(true); };
    const btn=(to,label,fn)=>{ const b=document.createElement("button"); b.textContent=label; b.onclick=fn; to.append(b); };
    const strip=x=>({items:x.items,g:x.g||0});
    btn(el,"Save current",()=>{
      const name=prompt("Session name:",new Date().toLocaleDateString());
      if (name) { list.push({name,url:key,web:strip(web),boards:boards.map(strip)}); store(); }
    });
    btn(el,"Import file",()=>{
      const i=document.createElement("input"); i.type="file"; i.accept=".json";
      i.onchange=async()=>{
        try {
          const d=JSON.parse(await i.files[0].text());
          const ok=x=>Array.isArray(x?.items)&&x.items.every(o=>Array.isArray(o.p));
          if (!ok(d.web)||!d.boards.length||!d.boards.every(ok)) throw 0;
          list.push(d); store();
        } catch { alert("That is not an InkBoard session file"); }
      };
      i.click();
    });
    btn(el,"Close",()=>sessions(false));
    list.forEach((x,n)=>{
      const row=document.createElement("div"), name=document.createElement("span");
      row.className="row"; name.textContent=x.name; row.append(name); el.append(row);
      btn(row,"Load",()=>{
        if (!confirm("Replace the current board pages and marks with this session?")) return;
        boards=x.boards.map(v=>({...blank(),...v})); bi=0;
        if (x.url===key) web={...blank(),...x.web};
        else alert("Board pages loaded. Page marks load only on their own page:\n"+x.url.slice(4));
        save(); sessions(false); ui();
      });
      btn(row,"Rename",()=>{ const v=prompt("New name:",x.name); if (v) { x.name=v; store(); } });
      btn(row,"Export",()=>{
        const a=document.createElement("a");
        a.href=URL.createObjectURL(new Blob([JSON.stringify(x)],{type:"application/json"}));
        a.download=`inkboard-${String(x.name).replace(/[\\/:*?"<>|]/g,"-")}.json`; a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),1000);
      });
      btn(row,"Delete",()=>{ if (confirm("Delete this session?")) { list.splice(n,1); store(); } });
    });
  }

  function drawBoardBg() {
    c.fillStyle="#fff";
    c.fillRect(0,0,innerWidth,innerHeight);
    if (paperMode === "ruled") {
      c.fillStyle="#cfe0f5";
      for (let y=72;y<innerHeight;y+=32) c.fillRect(0,y,innerWidth,1);
      c.fillStyle="#f5b5b5";
      c.fillRect(64,0,1,innerHeight);
    } else if (paperMode === "grid") {
      const step = 24;
      c.fillStyle="#e2e8f0";
      for (let x=step;x<innerWidth;x+=step) c.fillRect(x,0,1,innerHeight);
      for (let y=step;y<innerHeight;y+=step) c.fillRect(0,y,innerWidth,1);
      c.fillStyle="#cbd5e1";
      for (let x=step*5;x<innerWidth;x+=step*5) c.fillRect(x,0,1,innerHeight);
      for (let y=step*5;y<innerHeight;y+=step*5) c.fillRect(0,y,innerWidth,1);
    }
  }

  function resize() {
    if (!host) return;
    const d=devicePixelRatio||1;
    for (const [el,x] of [[cv,c],[fx,f]]) { el.width=innerWidth*d; el.height=innerHeight*d; x.setTransform(d,0,0,d,0,0); }
    draw(); place();
  }
  function draw() {
    if (!host) return;
    c.clearRect(0,0,innerWidth,innerHeight);
    if (board) drawBoardBg();
    if (hidden) return;
    c.save(); c.translate(-off().x,-off().y);
    const now=performance.now(), pg=page();
    for (const o of [...pg.items,...temps.filter(t=>t.pg===pg),...(cur?[cur]:[])]) {
      const [a,b]=o.p;
      c.save(); c.strokeStyle=c.fillStyle=o.color; c.lineWidth=o.size; c.lineCap=c.lineJoin="round";
      const fa=o.at?Math.max(0,Math.min(1,(4000-(now-o.at))/1000)):1;
      c.globalAlpha=fa; c.beginPath();
      if (o.t==="marker") { c.globalAlpha=fa*.3; c.lineWidth=o.size*4; }
      if (o.note) {
        c.arc(a[0],a[1],o.size*a[2]/2,0,7); c.fill();
        let from=a;
        for (let i=1;i<o.p.length;i++) {
          const v=o.p[i], end=i===o.p.length-1 ? v : [(v[0]+o.p[i+1][0])/2,(v[1]+o.p[i+1][1])/2];
          c.beginPath(); c.lineWidth=o.size*(v[2]??1); c.moveTo(from[0],from[1]); c.quadraticCurveTo(v[0],v[1],end[0],end[1]); c.stroke(); from=end;
        }
        c.beginPath();
      }
      else if (o.t==="pen"||o.t==="marker") { c.moveTo(...a); o.p.forEach(v=>c.lineTo(...v)); }
      if (o.t==="line"||o.t==="arrow") { c.moveTo(...a); c.lineTo(...b); }
      if (o.t==="wavy") wavePts(a,b,o.size).forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));
      if (o.t==="arrow"||o.t==="wavy") {
        const g=Math.atan2(b[1]-a[1],b[0]-a[0]), h=o.t==="wavy"?waveHead(o.size):12+o.size;
        for (const s of [-.5,.5]) { c.moveTo(...b); c.lineTo(b[0]-h*Math.cos(g+s),b[1]-h*Math.sin(g+s)); }
      }
      if (o.t==="curve") {
        const k=o.p[2]||[(a[0]+b[0])/2,(a[1]+b[1])/2], len=Math.hypot(b[0]-a[0],b[1]-a[1]);
        const h=Math.min(14+o.size*2.2,len*.45), [tx,ty]=unit(k,b), pts=bez(a,k,b,40);
        while (pts.length>1 && Math.hypot(pts[pts.length-1][0]-b[0],pts[pts.length-1][1]-b[1])<h*.8) pts.pop();
        pts.push([b[0]-tx*h*.8,b[1]-ty*h*.8]);
        for (let i=1;i<pts.length;i++) { c.beginPath(); c.lineWidth=o.size*(.5+.7*i/(pts.length-1)); c.moveTo(...pts[i-1]); c.lineTo(...pts[i]); c.stroke(); }
        const mx=b[0]-tx*h, my=b[1]-ty*h, w=h*.42;
        c.beginPath(); c.moveTo(...b); c.lineTo(mx-ty*w,my+tx*w); c.lineTo(mx+ty*w,my-tx*w); c.closePath(); c.fill();
        c.beginPath();
      }
      if (o.t==="rect") c.rect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
      if (o.t==="ellipse") c.ellipse((a[0]+b[0])/2,(a[1]+b[1])/2,Math.abs(b[0]-a[0])/2,Math.abs(b[1]-a[1])/2,0,0,7);
      if (o.t==="hl") { c.globalAlpha=.4; c.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]); }
      else if (o.t==="text") { c.font=noteFont(o.size); c.fillText(o.text,...a); }
      else if (o.t==="number") {
        const r=10+o.size; c.arc(...a,r,0,7); c.fill();
        c.lineWidth=2; c.strokeStyle="#fff"; c.stroke();
        c.fillStyle="#fff"; c.strokeStyle="#000"; c.lineWidth=3; c.font=`bold ${r}px Arial`; c.textAlign="center"; c.textBaseline="middle";
        c.strokeText(o.n,...a); c.fillText(o.n,...a);
      } else c.stroke();
      c.restore();
    }
    if (picked && pg.items.includes(picked)) {
      const x=picked.p.map(v=>v[0]), y=picked.p.map(v=>v[1]), m=14+picked.size;
      const w=picked.t==="text"?textW(picked):0;
      c.setLineDash([5,4]); c.strokeStyle="#2863e8"; c.lineWidth=1.5;
      c.strokeRect(Math.min(...x)-m,Math.min(...y)-m-(w?picked.size*3:0),Math.max(...x)-Math.min(...x)+w+2*m,Math.max(...y)-Math.min(...y)+2*m+(w?picked.size*3:0));
    }
    c.restore();
  }
  function loop() {
    f.clearRect(0,0,innerWidth,innerHeight);
    const now=performance.now(); trail=trail.filter(t=>now-t.at<700);
    if (temps.length) { temps=temps.filter(t=>now-t.at<4000); draw(); }
    if (mouse) {
      const {x,y}=mouse, r=8+size*1.5;
      f.save(); f.strokeStyle=f.fillStyle=color; f.lineCap="round";
      if (pointer==="spotlight") { f.fillStyle="#000a"; f.beginPath(); f.rect(0,0,innerWidth,innerHeight); f.arc(x,y,r*5,0,7); f.fill("evenodd"); }
      if (pointer==="dot") { f.globalAlpha=.3; f.beginPath(); f.arc(x,y,r,0,7); f.fill(); f.globalAlpha=1; f.beginPath(); f.arc(x,y,r/2.5,0,7); f.fill(); }
      if (pointer==="ring") { f.lineWidth=4; f.beginPath(); f.arc(x,y,r*1.4,0,7); f.stroke(); }
      if (laser) {
        f.strokeStyle=f.fillStyle="#ff1f3d"; f.shadowColor="#ff1f3d"; f.shadowBlur=12;
        trail.forEach((t,i)=>{ if (!i) return; f.globalAlpha=1-(now-t.at)/700; f.lineWidth=size; f.beginPath(); f.moveTo(trail[i-1].x,trail[i-1].y); f.lineTo(t.x,t.y); f.stroke(); });
        f.globalAlpha=1; f.beginPath(); f.arc(x,y,3+size/2,0,7); f.fill();
      }
      f.restore();
    }
    raf=requestAnimationFrame(loop);
  }
  async function shot() {
    flyout(null); bar.hidden=true; fx.hidden=true;
    await new Promise(r=>setTimeout(r,200));
    let url; try { url=await chrome.runtime.sendMessage({type:"IB_SHOT"}); } catch {}
    bar.hidden=false; fx.hidden=false;
    if (!url) return void (info.textContent="Screenshot failed");
    const a=document.createElement("a"); a.href=url; a.download=`inkboard-${Date.now()}.png`; a.click();
  }

  addEventListener("pointermove", e => {
    mouse={x:e.clientX,y:e.clientY};
    if (laser) trail.push({...mouse,at:performance.now()});
  }, true);
  let queued=0;
  addEventListener("scroll", () => { queued||=requestAnimationFrame(() => { queued=0; draw(); }); }, true);
  addEventListener("resize", resize);
  function highlight() {
    const sel=getSelection();
    if (!host || tool!=="select" || board || !sel.rangeCount || sel.isCollapsed) return;
    const range=sel.getRangeAt(0), root=range.commonAncestorContainer, nodes=[];
    if (root.nodeType===3) nodes.push(root);
    else { const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; while ((n=w.nextNode())) if (range.intersectsNode(n)) nodes.push(n); }
    const marks=[];
    for (const n of nodes) {
      if (!n.data.trim()) continue;
      const part=document.createRange(); part.selectNodeContents(n);
      if (n===range.startContainer) part.setStart(n,range.startOffset);
      if (n===range.endContainer) part.setEnd(n,range.endOffset);
      for (const r of part.getClientRects()) if (r.width>1) marks.push({t:"hl",p:[[r.left+scrollX,r.top+scrollY],[r.right+scrollX,r.bottom+scrollY]],color:hl,size});
    }
    if (!marks.length) return;
    hidden=false; commit([...web.items,...marks]); sel.removeAllRanges();
  }
  addEventListener("mouseup", () => setTimeout(highlight), true);
  addEventListener("keydown", e => {
    if (host && tool==="move" && picked && !box && (e.key==="Delete"||e.key==="Backspace")) {
      e.preventDefault(); e.stopPropagation();
      commit(page().items.filter(o=>o!==picked)); picked=null; draw(); return;
    }
    if (host && e.key==="Escape" && !box) {
      if (panel) { sessions(false); return; }
      if (fly) { flyout(null); return; }
    }
    const combo=e.altKey&&e.shiftKey;
    if (combo && e.code==="KeyA") { e.preventDefault(); toggle(); return; }
    if (!host || e.ctrlKey || e.metaKey || (e.altKey&&!combo) || e.repeat) return;
    const el=e.composedPath()[0];
    if (!combo && (e.shiftKey || el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    const k=e.code==="Escape" ? (tool!=="cursor"&&"cursor") : {KeyM:"min",KeyU:"paper",Digit0:"off",Digit1:"dot",Digit2:"ring",Digit3:"spotlight",Digit4:"wavy",Digit5:"curve",KeyQ:"color",BracketLeft:"smaller",BracketRight:"bigger",KeyJ:"reset",KeyK:"clear",KeyG:"png",KeyB:"sessions",KeyD:"rotate",Comma:"prev",Period:"next",KeyC:"cursor",KeyP:"pen",KeyH:"marker",KeyT:"select",KeyE:"eraser",KeyS:"text",KeyN:"number",KeyI:"line",KeyA:"arrow",KeyR:"rect",KeyO:"ellipse",KeyV:"move",KeyL:"laser",KeyF:"fade",KeyW:"board",KeyX:"eye",KeyZ:"undo",KeyY:"redo"}[e.code];
    if (!k || (!board && (k==="prev"||k==="next"))) return;
    e.preventDefault(); e.stopPropagation(); act(k);
  }, true);
  chrome.runtime.onMessage.addListener(m => { if (m.type==="IB_TOGGLE") toggle(); });
})();
