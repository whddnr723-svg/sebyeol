/* ---------- sound effects made in the browser (no files, ASCII only). sfx(name) plays one; each name has a short
   cooldown so a crowded battle does not turn into noise. Muting is remembered. Phones need one tap before sound starts.
   Sounds are layered (a filtered noise burst for the air, a tone for the body), jittered a little so repeats do not
   sound identical, and everything goes through a light room reverb and a compressor. ---------- */
const SFX=(()=>{let ac=null,master=null,muted=false;const last={};
  try{muted=localStorage.getItem('sebyeol-mute')==='1';}catch(e){}
  function ctx(){if(ac)return ac;const C=typeof window!=='undefined'&&(window.AudioContext||window.webkitAudioContext);if(!C)return null;
    ac=new C();const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(ac.destination);
    master=ac.createGain();master.gain.value=.55;master.connect(comp);
    const len=Math.floor(ac.sampleRate*1.1),ib=ac.createBuffer(2,len,ac.sampleRate);
    for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
    const cv=ac.createConvolver();cv.buffer=ib;const wet=ac.createGain();wet.gain.value=.2;master.connect(cv);cv.connect(wet);wet.connect(comp);
    loadSamples(ac);return ac;}
  /* recorded samples (sfx/<name>.wav, CC0 - see sfx/SOURCE.txt). They load in the background; until one is there,
     smp() returns false and the synthesized version of that sound plays instead */
  const SAMPLES=['swing1','swing2','swing3','blade1','blade2','blade3','magic','spell','bite1','bite2','bite3','wolf','howl','roar','giant','ogre','ogre2','shade','die1','die2','die3','coin','coins','equip','armor','clink','ring','ui'],BUF={};
  function loadSamples(a){if(typeof fetch!=='function')return;for(const n of SAMPLES)fetch('sfx/'+n+'.wav?v=1').then(r=>r.ok?r.arrayBuffer():null).then(b=>b&&a.decodeAudioData(b,d=>{BUF[n]=d;},()=>{})).catch(()=>{});}
  const smp=(a,t,names,vol,rate)=>{const n=Array.isArray(names)?names[Math.floor(Math.random()*names.length)]:names,b=BUF[n];if(!b)return false;
    const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.playbackRate.value=(rate||1)*(1+(Math.random()-.5)*.1);g.gain.value=vol;s.connect(g);g.connect(master);s.start(t);return true;};
  function wake(){const a=ctx();if(a&&a.state==='suspended')a.resume();}
  if(typeof document!=='undefined'&&document.addEventListener){document.addEventListener('pointerdown',wake,{passive:true});document.addEventListener('keydown',wake);}
  const j=(x,p)=>x*(1+(Math.random()-.5)*p);
  const tone=(a,t,f0,f1,dur,type,vol)=>{const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.02);};
  let nbuf=null;
  /* filtered noise: type = bandpass / lowpass / highpass, the filter sweeps f0 -> f1 over dur, attack atk seconds */
  const nz=(a,t,dur,type,f0,f1,q,vol,atk)=>{if(!nbuf){nbuf=a.createBuffer(1,a.sampleRate*.5,a.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
    const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=nbuf;s.loop=true;f.type=type;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;
    g.gain.setValueAtTime(atk?.0008:vol,t);if(atk)g.gain.linearRampToValueAtTime(vol,t+atk);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02);};
  const notes=(a,t,fs,step,dur,type,vol)=>fs.forEach((f,i)=>tone(a,t+i*step,f,0,dur,type,vol));
  const boom=(a,t,big)=>{nz(a,t,.4+.2*big,'lowpass',1400,120,.7,.5);tone(a,t,110-30*big,35,.35+.15*big,'sine',.3+.1*big);nz(a,t+.05,.25,'bandpass',3000,800,1,.12);};
  const SOUNDS={
    hit:(a,t)=>{if(Math.random()<.35)smp(a,t,'clink',.22);nz(a,t,.07,'bandpass',j(1300,.3),600,1.2,.3);tone(a,t,j(170,.2),60,.1,'sine',.2);},
    slash:(a,t)=>{if(smp(a,t,['swing1','swing2','swing3'],.5))return;nz(a,t,.14,'bandpass',1500,j(5200,.2),2.2,.22);tone(a,t+.02,2400,1500,.08,'triangle',.04);},
    bite:(a,t)=>{if(smp(a,t,['bite1','bite2','bite3'],.55))return;nz(a,t,.05,'bandpass',900,500,1,.3);nz(a,t+.06,.06,'bandpass',700,400,1,.28);tone(a,t,j(130,.2),80,.14,'sawtooth',.08);},
    shot:(a,t)=>{tone(a,t,j(300,.15),180,.12,'triangle',.14);nz(a,t,.1,'highpass',2500,6000,.8,.09);tone(a,t+.03,900,500,.06,'sine',.05);},
    magic:(a,t)=>{notes(a,t,[880,1175,1480],.045,.25,'sine',.07);tone(a,t,660,1320,.2,'sine',.05);},
    hex:(a,t)=>{tone(a,t,200,110,.3,'sawtooth',.05);tone(a,t,233,120,.3,'sine',.06);nz(a,t,.25,'lowpass',900,200,.8,.06);},
    boom:(a,t)=>boom(a,t,0),
    slam:(a,t)=>{smp(a,t,['ogre','ogre2'],.6,.8);boom(a,t,1);nz(a,t+.1,.3,'bandpass',500,150,1,.25);},
    whirl:(a,t)=>{if(smp(a,t,['blade1','blade2','blade3'],.6)){smp(a,t+.12,'swing1',.5,.8);smp(a,t+.24,'swing2',.4,.8);return;}nz(a,t,.35,'bandpass',600,3800,2,.26,.05);nz(a,t+.12,.28,'bandpass',3800,700,2,.2);tone(a,t,500,1700,.3,'triangle',.05);},
    maul:(a,t)=>{if(smp(a,t,'wolf',.7)){smp(a,t+.15,['bite1','bite3'],.6);return;}for(let i=0;i<3;i++)nz(a,t+i*.07,.06,'bandpass',j(800,.3),450,1,.28);tone(a,t,150,70,.32,'sawtooth',.1);},
    howl:(a,t)=>{if(smp(a,t,'howl',.7,.9))return;tone(a,t,300,640,.35,'sawtooth',.045);tone(a,t+.34,640,360,.5,'sawtooth',.04);tone(a,t,302,646,.35,'sine',.06);tone(a,t+.34,646,364,.5,'sine',.05);},
    thud:(a,t)=>{tone(a,t,90,40,.25,'sine',.35);nz(a,t,.15,'lowpass',900,200,.7,.35);},
    fire:(a,t)=>{nz(a,t,.5,'bandpass',400,1800,.8,.28,.08);nz(a,t+.05,.45,'lowpass',2500,400,.6,.2);tone(a,t,180,90,.4,'sawtooth',.04);},
    dive:(a,t)=>{smp(a,t+.26,'swing1',.6,.7);tone(a,t,1800,300,.3,'sawtooth',.06);nz(a,t,.3,'bandpass',3000,800,2,.12);nz(a,t+.28,.08,'bandpass',1500,500,1,.28);},
    ice:(a,t)=>{smp(a,t,'magic',.4,1.25);notes(a,t,[2093,1760,2637,2349],.04,.4,'sine',.06);nz(a,t+.05,.25,'highpass',5000,9000,.8,.12);},
    earth:(a,t)=>{smp(a,t,'giant',.5,.8);tone(a,t,70,30,.45,'sine',.4);nz(a,t,.35,'lowpass',700,100,.6,.4);nz(a,t+.1,.3,'bandpass',500,200,1,.2);},
    windy:(a,t)=>{nz(a,t,.6,'bandpass',500,2200,3,.22,.15);nz(a,t+.2,.5,'bandpass',2200,600,3,.18);},
    roar:(a,t)=>{if(smp(a,t,'roar',.75,.85))return;tone(a,t,90,60,.6,'sawtooth',.14);tone(a,t,135,85,.6,'sawtooth',.1);nz(a,t,.5,'lowpass',900,300,.8,.3);},
    heal:(a,t)=>{if(smp(a,t,'spell',.45,1.2))return;notes(a,t,[659,784,988,1319],.08,.45,'sine',.08);},
    pierce:(a,t)=>{smp(a,t,'swing2',.6,.7);tone(a,t,2400,500,.18,'sawtooth',.06);nz(a,t,.2,'highpass',3000,8000,.8,.14);tone(a,t+.15,110,60,.2,'sine',.15);},
    zap:(a,t)=>{nz(a,t,.25,'bandpass',4000,1200,3,.25);for(let i=0;i<5;i++)nz(a,t+i*.03,.03,'highpass',5000,3000,1,.18);tone(a,t,60,50,.2,'sawtooth',.06);},
    vanish:(a,t)=>{if(smp(a,t,'shade',.5))return;nz(a,t,.4,'bandpass',2000,300,1.5,.22,.1);tone(a,t,400,100,.35,'sine',.08);},
    holy:(a,t)=>{smp(a,t,'spell',.45);notes(a,t,[523,659,784,1047],.06,.6,'sine',.08);tone(a,t,262,262,.8,'triangle',.07);},
    meteor:(a,t)=>{tone(a,t,1400,200,.35,'sawtooth',.06);nz(a,t,.35,'bandpass',2500,400,1.2,.2);boom(a,t+.3,0);},
    equip:(a,t)=>{if(smp(a,t,['equip','armor'],.5))return;notes(a,t,[1175,1760],.05,.25,'triangle',.1);nz(a,t,.05,'highpass',6000,8000,1,.08);},
    die:(a,t)=>{if(smp(a,t,['die1','die2','die3'],.28))return;tone(a,t,400,90,.3,'sine',.12);nz(a,t,.15,'lowpass',1200,200,.8,.12);},
    buy:(a,t)=>{if(smp(a,t,'coin',.5))return;notes(a,t,[1319,1760],.05,.2,'triangle',.12);tone(a,t,2637,0,.1,'sine',.03);},
    merge:(a,t)=>{smp(a,t,'coins',.4);smp(a,t+.1,'ring',.3);notes(a,t,[784,988,1175,1568],.07,.18,'triangle',.13);},
    start:(a,t)=>{smp(a,t,'blade2',.5);tone(a,t,110,55,.25,'sine',.35);nz(a,t,.12,'bandpass',300,200,1,.2);tone(a,t+.18,110,55,.25,'sine',.3);},
    win:(a,t)=>{notes(a,t,[523,659,784,1047],.09,.3,'triangle',.13);},
    lose:(a,t)=>{notes(a,t,[392,330,262],.14,.35,'triangle',.12);},
    click:(a,t)=>{if(smp(a,t,'ui',.3))return;tone(a,t,1800,1200,.03,'square',.03);},
    tick:(a,t)=>{tone(a,t,1500,0,.05,'square',.04);}};
  /* which sound each skill makes when it is cast */
  const SKILL={sword:'whirl',hanbyeol:'whirl',paladin:'holy',wolf:'maul',wolfking:'howl',sling:'thud',ember:'fire',hawk:'dive',mage:'ice',rock:'earth',wind:'windy',bear:'roar',fox:'heal',archer:'pierce',
    mugyeol:'pierce',bolt:'zap',shade:'vanish',ninja:'vanish',panther:'slash',whelp:'fire',salam:'fire',elder:'fire',phoenix:'fire',stardrake:'meteor',wyvern:'slash',baeksan:'maul',mireu:'windy',gaon:'holy',duduri:'slam',geumbyeol:'holy'};
  const GAP={hit:.05,slash:.06,bite:.08,shot:.05,magic:.08,hex:.12,boom:.15,slam:.3,click:.04,tick:.3,die:.22};
  function play(name){if(muted||!SOUNDS[name])return;const a=ctx();if(!a||a.state!=='running')return;const t=a.currentTime;if(last[name]&&t-last[name]<(GAP[name]||.12))return;last[name]=t;
    try{SOUNDS[name](a,t);}catch(e){}}
  function setMuted(m){muted=m;try{localStorage.setItem('sebyeol-mute',m?'1':'0');}catch(e){}}
  return {play,setMuted,skill:id=>SKILL[id]||'magic',get muted(){return muted;}};})();
function sfx(n){SFX.play(n);}
