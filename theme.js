/* ---------- Joseon night theme (ASCII only): lacquered red-brown panels with thin gold edges, ink-black ground,
   dancheong teal / vermilion accents, a vermilion signboard for the fight button, yeopjeon coins.
   Loaded right after style.js and only overrides it; remove this file to get the old look back. ---------- */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
:root{
  --bg:#120d0c; --sky1:#1c1412; --sky2:#140e0d; --sky3:#1a1010;
  --panel:#2a1714; --panel2:#3a211b; --line:#6e4e26;
  --fg:#f3e9d2; --muted:#c2ad88; --gold:#e8b84a; --hp:#e2524a; --ok:#4fb39a;
  --lac1:#3c231d; --lac2:#22130f; --brass:#8a6a32; --verm:#c8432f; --teal:#2f8a7a;
  --display:'Gowun Batang','Jua','Noto Sans KR',serif;
}
body{background:#120d0c radial-gradient(120% 60% at 50% 0%,#2a1a16 0%,#120d0c 60%) fixed}
.title,.sheet h2,.tcard b,.card .nm,#ctl button,#goBtn,.pill b,#roundBox b,.stx b,#toast,.sheet summary{font-weight:700}

/* every button: a small lacquered board with a brass edge */
button{background:linear-gradient(180deg,var(--lac1),var(--lac2));border:1px solid var(--brass);color:var(--fg);
  box-shadow:inset 0 1px 0 rgba(255,226,160,.14),0 2px 0 #0d0706}
button:active{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,226,160,.1),0 1px 0 #0d0706}

/* status pills and the info strip */
.pill,#info{background:linear-gradient(180deg,rgba(60,35,29,.94),rgba(34,19,15,.94));border:1px solid var(--line);
  box-shadow:inset 0 0 0 1px rgba(232,184,74,.16),0 2px 6px rgba(0,0,0,.45)}
.bar{background:#160a08;box-shadow:inset 0 1px 2px rgba(0,0,0,.6)}
#hpFill{background:linear-gradient(90deg,#b8322a,#ef6a52)} #xpFill{background:linear-gradient(90deg,#24705f,#5cc7ad)}
#helpBtn,#muteBtn{background:linear-gradient(180deg,var(--lac1),var(--lac2));border-color:var(--brass)}

/* round track: teal done, gold now, vermilion boss marks */
#track i{background:#3a2a22} #track i.done{background:var(--teal)} #track i.cur{background:var(--gold)} #track i.boss{background:#8e2418}

/* yeopjeon: a round brass coin with a square hole */
.coin{width:14px;height:14px;border-radius:50%;
  background:linear-gradient(#22130f,#22130f) center/4px 4px no-repeat,radial-gradient(circle at 35% 30%,#f7dc8a,#d6a440 55%,#a87a26);
  box-shadow:inset 0 0 0 1.5px #7a5418}

/* synergy chips */
.chip{background:rgba(34,19,15,.82);border-color:#5a3f22;color:var(--muted)}
.chip .pips i{background:#4a3226}
.chip.on{background:linear-gradient(180deg,#4a2a20,#2e1913);border-color:var(--gold);color:var(--fg)}
.chip.on2{background:linear-gradient(180deg,#f2cf6a,#c08a2a);border-color:#f7dc8a;color:#2a1505}

/* shop cards: lacquer with a soft hanji glow behind the unit */
.card{background:linear-gradient(180deg,#3e241d,#20120e);box-shadow:inset 0 0 0 1px rgba(232,184,74,.12),0 3px 0 #0d0706}
.card .em{background:radial-gradient(closest-side,rgba(243,233,210,.22),rgba(243,233,210,0));border-radius:50%}
.card .nm{font-size:11.5px;letter-spacing:-.4px}
.card .co{background:radial-gradient(circle at 35% 30%,#f7dc8a,#d6a440 55%,#a87a26);color:#2a1505;box-shadow:0 0 0 2px #120d0c,inset 0 0 0 1px #7a5418}
.card.pair::after{background:var(--teal);color:#f3e9d2}
.card.leg{background:linear-gradient(180deg,#6b4318,#2a1610);box-shadow:0 0 10px rgba(232,184,74,.55)}

/* a dancheong band above the shop */
#shop{position:relative;padding-top:12px}
#shop::before{content:'';position:absolute;left:0;right:0;top:0;height:5px;border-radius:3px;
  background:repeating-linear-gradient(90deg,var(--teal) 0 14px,#e8b84a 14px 16px,var(--verm) 16px 22px,#e8b84a 22px 24px,#2f5fa0 24px 34px,#e8b84a 34px 36px)}

/* the fight button: a vermilion lacquered signboard framed in gold */
#goBtn{background:linear-gradient(180deg,#d4513a,#9a2a1c);border:2px solid var(--gold);color:#fff4d8;letter-spacing:4px;
  text-shadow:0 1px 0 #5a1208;box-shadow:inset 0 0 0 2px rgba(60,10,4,.35),inset 0 2px 0 rgba(255,220,180,.25),0 3px 0 #4a120a,0 0 14px rgba(232,120,60,.3)}
#ctl button i{color:var(--gold)}
#lockBtn.on{border-color:var(--gold);color:var(--gold);background:linear-gradient(180deg,#4a2a20,#2e1913)}
#sellZone{background:rgba(160,40,28,.94)}

/* windows: lacquer with a double gold frame like a lattice door */
.modal{background:rgba(10,6,5,.86)}
.sheet{background:linear-gradient(180deg,#2c1814,#1a0e0b);border:1px solid var(--brass);
  box-shadow:inset 0 0 0 4px #1a0e0b,inset 0 0 0 5px rgba(232,184,74,.35),0 12px 40px rgba(0,0,0,.6)}
.tcard{background:linear-gradient(180deg,#3a211b,#24130f);border-color:#6e4e26}
.tcard:hover,.tcard:focus-visible{border-color:var(--gold)}
.sheet .big{background:linear-gradient(180deg,#d4513a,#9a2a1c);border-color:var(--gold);color:#fff4d8}
.sheet details{border-color:#5a3f22}
#titleImg{background:#1a0e0b}
.sheet h2.title{background:linear-gradient(#fff3c4,#e8b84a);-webkit-background-clip:text;background-clip:text}
#diff .langBtn{background:rgba(26,14,11,.8)!important}

/* toasts and story boxes */
#toast{background:rgba(28,15,12,.94);border-color:var(--gold)}
#toast.top{top:13%;font-size:15px;padding:5px 14px;background:rgba(28,15,12,.8)}#toast.top small{font-size:11px;margin-top:2px}
.sbox{background:linear-gradient(180deg,#2c1814,#1a0e0b);border-color:var(--gold)}
#sceneFace{background:#2a1714;border-color:#5a3f22}
#scene.nar .stx p{color:#e6d9bd}
.tchip{background:rgba(34,19,15,.82)}
.it{background:linear-gradient(180deg,#3a211b,#24130f)}
`}));
/* compact top bar: lower pills, only the synergies you have, as small pills in a row */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
#top,#hud{gap:4px}#hudTop{gap:6px}#roundBox b{font-size:19px}#helpBtn,#muteBtn{width:28px;height:28px;font-size:14px}
#hudRow{gap:4px}.pill{padding:3px 8px;border-radius:8px;gap:5px}.pill b{font-size:15px}.pill.col{padding-block:2px;gap:2px}.pill.col .bar{height:4px}.pill .bar{height:6px}
#syn{display:flex;flex-wrap:wrap;gap:3px}.chip{flex:0 0 auto;flex-direction:row;align-items:center;padding:2px 8px;font-size:11px;gap:5px;border-radius:999px}
.chip .pips i{width:4px;height:4px}.chip.none{display:none}
#tacRow{gap:3px}.tchip{font-size:10px;padding:1px 7px}
@media (min-width:900px) and (min-height:480px){.chip{font-size:12px;padding:3px 9px}}
`}));
/* in battle the shop, hint and shop buttons fold away so the battlefield gets the room; only the speed button stays */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'/* during a fight the shop stays open (buy, reroll, level up; bought units wait on the bench); only the info line is hidden, keeping its place so the field does not move */#app.fighting #info{visibility:hidden!important;pointer-events:none!important}'}));
/* ---------- title screen: a blurred copy of the key art fills the screen, the whole picture sits on top uncropped,
   a big gold title with a red seal and a pulsing start button; after the tap, the story and difficulty appear ---------- */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
#diff{position:fixed;inset:0;padding:0;align-items:stretch;background:#0d0908;overflow:hidden}
#diff::after{content:'';position:absolute;inset:-30px;background:url(cover.jpg?v=1130k) 50% 30%/cover no-repeat;filter:blur(16px) brightness(.38) saturate(1.2);z-index:0}
#diff .sheet{position:relative;z-index:1;background:none;border:0;box-shadow:none;max-width:560px;width:100%;margin:0 auto;max-height:100%;overflow:auto;
  display:flex;flex-direction:column;align-items:stretch;justify-content:center;padding:max(14px,env(safe-area-inset-top,0px)) 18px max(20px,env(safe-area-inset-bottom,0px))}
#diff #titleImg{display:block;width:calc(100% + 36px);max-width:none;margin:0 -18px 6px;aspect-ratio:16/9;object-fit:contain;border-radius:0;background:none;
  -webkit-mask-image:linear-gradient(180deg,#000 80%,transparent);mask-image:linear-gradient(180deg,#000 80%,transparent);filter:drop-shadow(0 10px 24px rgba(0,0,0,.6))}
#diff .sheet h2.title{font-size:56px;line-height:1;margin:6px 0 4px;letter-spacing:6px;text-align:center;
  background:linear-gradient(180deg,#fff6d0 0%,#f2cf6a 45%,#b8862a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 2px 0 #3a1208) drop-shadow(0 0 14px rgba(0,0,0,.85))}
#diff .sheet h2.title small{display:block;width:max-content;margin:10px auto 0;padding:3px 12px 4px;font-size:15px;letter-spacing:5px;
  color:#fff2d8;-webkit-text-fill-color:#fff2d8;background:#b3261e;border:2px solid #e8b84a;border-radius:3px;box-shadow:0 2px 0 #4a120a}
#pressStart{display:none}
#diff.intro #pressStart{display:block;align-self:center;margin:26px auto 4px;padding:14px 38px;font-family:var(--display);font-weight:700;font-size:19px;letter-spacing:5px;
  background:linear-gradient(180deg,#d4513a,#9a2a1c);border:2px solid var(--gold);border-radius:6px;color:#fff4d8;text-shadow:0 1px 0 #5a1208;
  box-shadow:inset 0 2px 0 rgba(255,220,180,.25),0 3px 0 #4a120a,0 0 18px rgba(232,120,60,.45);animation:pressPulse 1.6s ease-in-out infinite}
@keyframes pressPulse{0%,100%{transform:scale(1);box-shadow:inset 0 2px 0 rgba(255,220,180,.25),0 3px 0 #4a120a,0 0 12px rgba(232,120,60,.35)}50%{transform:scale(1.04);box-shadow:inset 0 2px 0 rgba(255,220,180,.25),0 3px 0 #4a120a,0 0 26px rgba(232,150,60,.7)}}
@media (prefers-reduced-motion:reduce){#diff.intro #pressStart{animation:none}}
#diff.intro .sheet>p,#diff.intro .sheet>h2:not(.title),#diff.intro .tcard{display:none}
#diff .sheet>p{font-size:13px;line-height:1.65;color:#e6d9bd;text-align:center;margin:12px 0 4px;text-shadow:0 1px 3px #000}
#diff .sheet>h2:not(.title){font-size:15px;text-align:center;color:var(--gold);margin:12px 0 2px;letter-spacing:2px}
#diff .tcard{background:linear-gradient(180deg,rgba(60,35,29,.92),rgba(34,19,15,.92));padding:10px 14px;margin-top:7px}
#diff .tcard b{font-size:16px}
#diff:not(.intro) #titleImg{width:72%;margin:0 auto 2px}
#diff:not(.intro) .sheet h2.title{font-size:40px}
html[lang=en] #diff .sheet h2.title{font-size:38px;letter-spacing:1px}html[lang=en] #diff:not(.intro) .sheet h2.title{font-size:30px}
/* phones: the tall key art fills the screen; title and start button sit on its dark lower part */
@media (max-aspect-ratio:3/4){#diff.intro::after{background-image:url(cover_tall.jpg?v=1130o);background-position:50% 0;filter:none;inset:0}
  #diff.intro #titleImg{display:none}#diff.intro .sheet{justify-content:flex-end;padding-bottom:max(48px,env(safe-area-inset-bottom,0px))}
  #diff.intro::before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(13,9,8,0) 55%,rgba(13,9,8,.55) 75%,rgba(13,9,8,.85) 100%)}
  #diff:not(.intro)::after{background-image:url(cover_tall.jpg?v=1130o)}}
#diff .langBtn{position:fixed!important;top:max(12px,env(safe-area-inset-top,0px))!important;right:12px!important;z-index:3}
/* phone held sideways: the cover art fills the whole screen; title and start button sit on its darkened lower part */
@media (orientation:landscape) and (max-height:479px){
  #diff.intro::after{filter:none;inset:0;background-position:50% 35%;background-size:cover}
  #diff.intro::before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(13,9,8,0) 45%,rgba(13,9,8,.6) 72%,rgba(13,9,8,.88) 100%)}
  #diff.intro #titleImg{display:none}
  #diff.intro .sheet{justify-content:flex-end;padding-bottom:max(14px,env(safe-area-inset-bottom,0px))}
  #diff .sheet h2.title{font-size:34px;letter-spacing:4px;margin:2px 0}
  #diff .sheet h2.title small{margin-top:5px;font-size:12px}
  #diff.intro #pressStart{margin:10px auto 0;padding:9px 30px;font-size:16px}
  /* choosing the difficulty: the same art behind, dimmed; title on top, continue in one line, the three
     difficulties side by side - everything fits without scrolling */
  #diff:not(.intro)::after{filter:brightness(.42) saturate(1.1);inset:0;background-position:50% 35%;background-size:cover}
  #diff:not(.intro) #titleImg{display:none}
  #diff:not(.intro) .sheet{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:10px;align-content:center;max-width:760px;
    padding:max(10px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) 12px max(16px,env(safe-area-inset-left,0px))}
  #diff:not(.intro) .sheet>*{grid-column:1/-1}
  #diff:not(.intro) .sheet h2.title{font-size:30px;margin:0}
  #diff:not(.intro) .sheet>p{font-size:11.5px;line-height:1.5;margin:6px auto 2px;max-width:640px}
  #diff:not(.intro) .sheet>h2:not(.title){margin:8px 0 0;font-size:14px}
  #diff:not(.intro) #d_resume{flex-direction:row;align-items:center;justify-content:center;gap:12px;padding:8px 12px;margin-top:8px;border-color:var(--gold)}
  #diff:not(.intro) #d_resume b{font-size:16px}
  #diff:not(.intro) #d_resume span{font-size:12px}
  #diff:not(.intro) #d_normal,#diff:not(.intro) #d_hard,#diff:not(.intro) #d_hell{grid-column:auto;align-items:center;text-align:center;padding:12px 10px;margin-top:8px;min-height:92px;justify-content:center}
  #diff:not(.intro) #d_normal b,#diff:not(.intro) #d_hard b,#diff:not(.intro) #d_hell b{font-size:20px}
  #diff:not(.intro) #d_normal span,#diff:not(.intro) #d_hard span,#diff:not(.intro) #d_hell span{font-size:12px;line-height:1.45}
}
/* compact top bar (phones held upright): round, HP, gold, level and the buttons share one slim line, the round track
   is a thin strip under it, and the combination chips are small - so the top of the field stays visible in a fight */
@media (orientation:portrait),(max-width:899px) and (min-height:480px){
  #hud{flex-direction:row;flex-wrap:wrap;align-items:center;gap:3px 5px}
  #hudTop{display:contents}
  #roundBox{order:1}#roundBox b{font-size:18px}#roundBox small{font-size:9px}#roundBox span{font-size:11px}
  #hudRow{order:6;flex:0 0 100%;min-width:0;display:flex;gap:4px}
  #muteBtn{order:3;margin-left:auto}#helpBtn{order:4}#exitBtn{order:5}
  body #muteBtn,body #helpBtn,body #exitBtn{width:26px;height:26px;font-size:13px}
  #track{order:7;flex:0 0 100%;height:5px}#track i{height:3px}#track i.boss{height:5px}
  .pill{padding:2px 7px;border-radius:999px;background:rgba(20,13,9,.62);gap:4px;flex:none;min-width:0}
  .pill b{font-size:14px}.pill small{font-size:10px}
  #sHp{flex:0 1 150px;min-width:80px}#sHp .bar{height:4px;min-width:30px}.heart{font-size:12px}
  #sLv{flex-direction:row;align-items:center;gap:4px;padding-block:2px}#sLv .r{gap:4px;align-items:center}#sLv .bar{width:26px;height:3px}
  .coin{width:11px;height:11px}
  #top #syn{display:flex;flex-wrap:wrap;gap:3px}
  #top #syn .chip{flex-direction:row;gap:4px;padding:1px 7px 2px;font-size:10.5px;border-radius:999px;min-height:0;line-height:1.3}
  #top #syn .chip .pips i{width:4px;height:4px}
  #top .tchip{font-size:10px;padding:1px 7px}
}
`}));
