/* ---------- attack poses: how a body moves during one attack (k: 0 -> 1) ---------- */
function atkPose(o,R,cs){
  const mt=o.mvPose||o.mot,k=Math.min(1,Math.max(0,1-o.atkT/.3)),s=Math.sin(k*Math.PI),dx=o.adx||0,dy=o.ady||0,f=o.face||1;
  /* wind back, snap forward, settle */
  const st=k<.3?-k/.3:k<.5?-1+(k-.3)/.2*2:1-(k-.5)/.5;
  switch(mt){
  case 'blink':{const fa=k<.25?1-k/.25*.9:k<.35?.1+(k-.25)/.1*.9:k<.8?1:1-(k-.8)/.2*.6,at=k<.25?0:k<.8?1:Math.max(0,1-(k-.8)/.2*1.5);
    return [dx*at*cs*.85,dy*at*cs*.85,f*(k>.35&&k<.6?.12:0),1,1,k>=.8?Math.max(.4,fa):fa];}
  case 'leap':{const crouch=k<.25?k/.25:0,air=k>=.25&&k<.75?Math.sin((k-.25)/.5*Math.PI):0,e=k<.25?0:k<.75?(k-.25)/.5:1-(k-.75)/.25;
    return [dx*e*cs*.45,dy*e*cs*.45-air*R*1.1,f*(air*.25-crouch*.08),1+crouch*.12-air*.05,1-crouch*.18+air*.08];}
  case 'lunge':{const e=k<.3?-k/.3*.2:k<.5?-.2+(k-.3)/.2*1.2:1-Math.pow((k-.5)/.5,2);return [dx*Math.max(0,e)*cs*.3,dy*Math.max(0,e)*cs*.3,0,1+Math.max(0,e)*.35,1-Math.max(0,e)*.15];}
  case 'thrust':{const e=k<.3?-k/.3*.35:k<.5?-.35+(k-.3)/.2*1.35:1-Math.pow((k-.5)/.5,2);return [dx*e*cs*.32,dy*e*cs*.32,f*e*.06,1+Math.max(0,e)*.04,1-Math.max(0,e)*.03];}
  case 'slash':{const e=k<.3?-k/.3*.4:k<.45?-.4+(k-.3)/.15*1.4:1-Math.pow((k-.45)/.55,2);const imp=k>.38&&k<.6?Math.sin((k-.38)/.22*Math.PI):0;
    return [dx*e*cs*.2,dy*e*cs*.2,f*e*.1,1+imp*.06,1-imp*.05];}
  case 'maul':{if((o.n||0)%2){const e=k<.3?-k/.3*.3:k<.45?-.3+(k-.3)/.15*1.3:1-Math.pow((k-.45)/.55,2);return [dx*e*cs*.36,dy*e*cs*.36-Math.max(0,e)*R*.15,f*e*.16,1+Math.max(0,e)*.08,1-Math.max(0,e)*.06];}
    const e=k<.35?-k/.35*.25:k<.5?-.25+(k-.35)/.15*1.25:1-Math.pow((k-.5)/.5,2);return [dx*e*cs*.18,dy*e*cs*.18,f*e*.1,1,1];}
  case 'punch':{const e=k<.35?-k/.35*.3:k<.5?-.3+(k-.35)/.15*1.3:1-Math.pow((k-.5)/.5,2);return [dx*e*cs*.22,dy*e*cs*.22,f*e*.08,1+Math.max(0,e)*.05,1-Math.max(0,e)*.04];}
  case 'pounce':return [dx*st*cs*.34,dy*st*cs*.34-s*R*.45,f*st*.22,1+s*.1,1-s*.06];
  case 'swoop':return [dx*s*cs*.4,dy*s*cs*.4-s*R*.3,f*s*.4,1,1];
  case 'shoot':return [-dx*Math.max(0,st)*cs*.12,-dy*Math.max(0,st)*cs*.12,-f*Math.max(0,-st)*.16,1-Math.max(0,-st)*.06,1];
  case 'cast':{/* gather the magic (rise, lean back), release it (push forward, lean into it), settle */
    const g=k<.35?k/.35:k<.6?1-(k-.35)/.25:0,rel=k<.35?0:k<.6?Math.sin((k-.35)/.25*Math.PI/2):Math.max(0,1-(k-.6)/.4);
    return [dx*rel*cs*.16,dy*rel*cs*.16-g*R*.14-rel*R*.05,f*(-g*.07+rel*.1),1+g*.06-rel*.04,1+g*.05+rel*.04];}
  case 'smash':{const up=k<.45?k/.45:0,dn=k>=.45?1-(k-.45)/.55:0;return [dx*dn*cs*.2,dy*dn*cs*.2-up*R*.7,f*up*-.25,1+dn*.18,1-dn*.22];}
  default:return [dx*s*cs*.3,dy*s*cs*.3,0,1,1];}
}

/* ---------- status marks drawn on a unit. Each uses a small frame of the painted effect sheets (additive light);
   the code-drawn mark below it is only a fallback while that sheet is still loading ---------- */
function drawStatus(cx,cs,x,y,R,o,t){
  const now=performance.now()/1000,fl=k=>Math.floor(now*k)%2,fade=u=>Math.min(1,(u-t)/.3);
  /* stun: golden sparks crackling over the head */
  if(o.stun>t){if(fxSheet('b')){drawFxCell(cx,'b',4,4,fl(6)?3:1,1,x,y-R*1.5,R*1.5,0,1);drawFxCell(cx,'b',4,4,fl(5)?1:3,3,x,y-R*1.45,R*1.5,0,.8);}
    else for(let i=0;i<3;i++){const a=now*5+i*2.1,sx=x+Math.cos(a)*R*.6,sy=y-R*1.2+Math.sin(a)*R*.16;
    cx.beginPath();for(let j=0;j<8;j++){const r=j%2?cs*.035:cs*.085,b=j*Math.PI/4+now*3;cx.lineTo(sx+Math.cos(b)*r,sy+Math.sin(b)*r);}
    cx.closePath();cx.fillStyle='#ffe566';cx.fill();cx.strokeStyle='#1b1730';cx.lineWidth=1;cx.stroke();}}
  /* poison: green wisps rising from the body */
  if(o.poisonU>t){if(fxSheet('a')){const q=(now*.9)%1;drawFxCell(cx,'a',4,4,fl(4)?3:1,3,x,y-R*(.45+q*.3),R*1.9,0,fade(o.poisonU)*(1-q*.4));}
    else{cx.fillStyle='#7be36a';for(let i=0;i<3;i++){const q=(now*1.2+i*.33)%1;cx.globalAlpha=1-q;cx.beginPath();cx.arc(x+(i-1)*R*.4,y-R*.3-q*R*.9,cs*.04*(1+q),0,7);cx.fill();}cx.globalAlpha=1;}}
  /* armour broken: blue shards bursting over the head */
  if(o.vulnU>t){if(fxSheet('e'))drawFxCell(cx,'e',4,4,fl(4)?1:3,3,x,y-R*1.5,R*1.4,0,.95*fade(o.vulnU));
    else{const vy=y-R*1.5,s=cs*.1;cx.strokeStyle='#9fe3ff';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-s,vy-s);cx.lineTo(x+s,vy-s);cx.lineTo(x+s,vy+s*.3);cx.lineTo(x,vy+s*1.2);cx.lineTo(x-s,vy+s*.3);cx.closePath();cx.stroke();}}
  /* bleeding: red claw marks with drips on the body */
  if(o.bleedU>t){if(fxSheet('g'))drawFxCell(cx,'g',4,4,fl(3)?3:1,1,x,y-R*.45,R*1.7,0,fade(o.bleedU));
    else{cx.fillStyle='#ff4d6a';for(let i=0;i<3;i++){const q=(now*1.6+i*.33)%1;cx.globalAlpha=1-q;cx.beginPath();cx.arc(x+(i-1)*R*.35,y-R*.2+q*R*.9,cs*.035,0,7);cx.fill();}cx.globalAlpha=1;}}
  /* curse (weakened): a purple cloud hanging over the head */
  if(o.weakU>t){if(fxSheet('e'))drawFxCell(cx,'e',4,4,fl(3)?3:1,2,x,y-R*1.55,R*1.6,0,fade(o.weakU));
    else{const ey=y-R*1.5,s=cs*.11;cx.fillStyle='#b05cff';cx.beginPath();cx.ellipse(x,ey,s*1.4,s*.8,0,0,7);cx.fill();}}
  /* slowed: frost spreading on the ground at the feet, a snowflake glint on the body */
  if(o.slowU>t){if(fxSheet('b')){const f=fade(o.slowU);drawFxCell(cx,'b',4,4,3,0,x,y+R*.7,R*2.3,0,.9*f);drawFxCell(cx,'b',4,4,1,0,x+R*.35,y-R*.55,R*1.2,now*.6,.9*f);}
    else{cx.beginPath();cx.ellipse(x,y+R*.8,R*.85,R*.3,0,0,7);cx.strokeStyle='#9fe3ff';cx.lineWidth=2;cx.setLineDash([4,4]);cx.lineDashOffset=-now*20;cx.stroke();cx.setLineDash([]);}}
  /* burning: painted flames (fx_d bottom row - the small fire licks the body, the fire ring glows at the feet);
     the code-drawn flame is only a fallback while the sheet loads */
  if(o.burnU>t){const left=o.burnU-t,fa=Math.min(1,left/.4);
    if(fxSheet('d')){drawFxCell(cx,'d',4,4,1,3,x,y+R*.55,R*2.1,0,.55*fa);
      for(let i=0;i<2;i++){const k=1+.12*Math.sin(now*11+i*2.3);drawFxCell(cx,'d',4,4,0,3,x+(i?.32:-.3)*R,y-R*(.15+i*.35),R*(2.6-i*.5)*k,i?.25:-.15,.95*fa);}}
    else for(let i=0;i<2;i++){const fx=x+(i?.3:-.3)*R,fy=y-R*.2,h=R*(.5+.2*Math.sin(now*12+i*2));cx.beginPath();cx.moveTo(fx-R*.14,fy);cx.quadraticCurveTo(fx,fy-h,fx+R*.14,fy);cx.closePath();cx.fillStyle=i?'#ffd24a':'#ff7a2f';cx.fill();}}
  /* frenzy: a red fire aura around the feet */
  if(o.frenzy>t&&fxSheet('g'))drawFxCell(cx,'g',4,4,fl(5)?3:1,2,x,y+R*.25,R*2.3,0,.75*fade(o.frenzy));
  else if(o.frenzy>t)for(const k of [-1,1])for(let i=0;i<2;i++){const yy=y-((now*2.5+i*.5)%1)*R*1.2+R*.5;cx.beginPath();cx.moveTo(x+k*R*(.9+i*.15),yy);cx.lineTo(x+k*R*(.9+i*.15),yy-R*.3);cx.strokeStyle='#ff7d6b';cx.lineWidth=2;cx.stroke();}
}

/* ---------- burning ground ---------- */
/* bt = the battle clock (B.t); the caller passes it because the battle state is not visible from this file */
function drawZone(cx,cs,z,front,bt){
  const now=performance.now()/1000,x=z.x*cs,y=z.y*cs,r=z.r*cs;
  if(bt==null)bt=z.until-1.5;if(z.from>bt)return;
  /* painted sea of fire (fx_d row 4): flares up when the fireball lands, flickers between two frames for the whole
     time and dies down at the end. Drawn twice: on the ground with a scorched patch, and again faintly in front of the units */
  if(fxSheet('d')){const life=z.until-bt,age=bt-(z.from||z.until-3),fi=age<.12?0:age<.3?1:life<.4?3:1+Math.floor(now*7)%2,fd=Math.min(1,age/.15)*Math.min(1,life/.4);
    if(fd>0){cx.save();if(z.c==='#3d8bff')cx.filter='hue-rotate(190deg) saturate(1.2)';
      if(!front){cx.globalAlpha=.45*fd;cx.fillStyle='#120600';cx.beginPath();cx.ellipse(x,y+cs*.1,r*1.05,r*.6,0,0,7);cx.fill();drawFxCell(cx,'d',4,4,fi,3,x,y-r*.15,r*3.3,0,fd);}
      else drawFxCell(cx,'d',4,4,fi===1?2:fi===2?1:fi,3,x,y+r*.25,r*3.3,0,fd*.3);
      cx.restore();}return;}
  if(front)return;
  const g=cx.createRadialGradient(x,y,r*.1,x,y,r);g.addColorStop(0,z.c);g.addColorStop(1,'rgba(0,0,0,0)');
  cx.globalAlpha=.4+.1*Math.sin(now*9);cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
  cx.globalAlpha=.9;
  for(let i=0;i<14;i++){const a=i*2.4+1,d=r*(.25+.7*((i*37%10)/10)),fx=x+Math.cos(a)*d,fy=y+Math.sin(a)*d*.8,h=cs*(.2+.12*Math.sin(now*8+i*1.9)),w=cs*.08;
    cx.beginPath();cx.moveTo(fx-w,fy);cx.quadraticCurveTo(fx-w*.4,fy-h*.5,fx,fy-h);cx.quadraticCurveTo(fx+w*.4,fy-h*.5,fx+w,fy);cx.closePath();cx.fillStyle=i%3?z.c:'#ffe9a8';cx.fill();}
  cx.globalAlpha=1;
}

/* ---------- painted effect sheets (fx_a / fx_b: 4x4 frames, fx_c: 4x2 projectiles) on a black background, drawn with
   additive blending so the black disappears and only the light is left; each is loaded when first needed and
   while one is missing the effects below are drawn in code ---------- */
const FXIMG={},FXREQ={};
function fxSheet(n){if(!FXREQ[n]&&typeof Image!=='undefined'){FXREQ[n]=1;const im=new Image();im.onload=()=>{FXIMG[n]=im;};im.src='fx_'+n+'.jpg?v=1221b';}return FXIMG[n];}
function drawFxCell(cx,sheet,cols,rows,col,row,x,y,size,rot,alpha,shift){const im=fxSheet(sheet);if(!im)return false;const cw=im.width/cols,ch=im.height/rows;
  cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=alpha;cx.translate(x,y);if(rot)cx.rotate(rot);if(shift)cx.translate(shift,0);cx.drawImage(im,col*cw,row*ch,cw,ch,-size/2,-size/2,size,size);cx.restore();return true;}
/* which painted row a coloured element uses: [sheet, row] */
const FXROW={'#ff7a2f':['a',2],'#9ff0e0':['b',2],'#ffe14a':['b',1],'#b8c4ff':['b',0],'#ffb347':['a',2]};
/* ---------- one effect. f.t = time left, f.T = total, p = progress 0..1 ---------- */
function drawFx(cx,cs,W,f){
  const T=f.T||f.t||1,p=Math.min(1,Math.max(0,1-f.t/T)),fade=Math.min(1,f.t/T*2.5),PI=Math.PI,OL='#1b1730',c=f.c||'#fff',x=f.x*cs,y=f.y*cs;
  const L=(a,b,d,e)=>{cx.beginPath();cx.moveTo(a,b);cx.lineTo(d,e);cx.stroke();};
  const dot=(a,b,r)=>{cx.beginPath();cx.arc(a,b,Math.max(.1,r),0,7);cx.fill();};
  cx.save();cx.globalAlpha=fade;cx.strokeStyle=c;cx.fillStyle=c;cx.lineCap='round';cx.lineJoin='round';
  switch(f.k||(f.b?'beam':f.p?'proj':f.s?'slash':f.txt?'txt':f.fill?'shock':'ring')){
  case 'beam':{const w=2.5*(f.w||1);cx.globalAlpha=fade*.4;cx.lineWidth=w+4;L(f.x1*cs,f.y1*cs,f.x2*cs,f.y2*cs);cx.globalAlpha=fade;cx.lineWidth=w;L(f.x1*cs,f.y1*cs,f.x2*cs,f.y2*cs);
    cx.strokeStyle='#fff';cx.lineWidth=1;L(f.x1*cs,f.y1*cs,f.x2*cs,f.y2*cs);break;}
  case 'proj':{const px=(f.x1+(f.x2-f.x1)*p)*cs,py=(f.y1+(f.y2-f.y1)*p)*cs,an=Math.atan2(f.y2-f.y1,f.x2-f.x1);cx.globalAlpha=1;
    {let ci=({talisman:0,rune:1,curse:3,firebolt:2,arrow:7,darrow:7}[f.p]);if(f.p==='elem')ci={'#ff7a2f':2,'#9ff0e0':6,'#ffe14a':5,'#b8c4ff':4}[f.c];if(ci===undefined&&f.p==='elem')ci=2;
      /* the enemies' arrows are the same painted arrow dyed a cursed purple-red, so they never pass for ours */
      if(f.p==='darrow'&&fxSheet('j')&&drawFxCell(cx,'j',4,4,2,0,px,py,cs*1.7,an,1,-cs*.4))break;
      if(f.p==='darrow'&&fxSheet('c')){cx.save();cx.filter='hue-rotate(255deg) saturate(1.8) brightness(.8)';drawFxCell(cx,'c',4,2,3,1,px,py,cs*1.5,an,1,-cs*.36);cx.restore();break;}
      if(ci!==undefined&&drawFxCell(cx,'c',4,2,ci%4,Math.floor(ci/4),px,py,cs*1.8,an,1,-cs*.42))break;}
    if(['talisman','rune','elem','curse','orb','firebolt'].includes(f.p)){const gc=f.p==='talisman'?'#ffd84a':c,gr=cx.createRadialGradient(px,py,0,px,py,cs*.34);gr.addColorStop(0,'rgba(255,255,255,.85)');gr.addColorStop(.35,gc);gr.addColorStop(1,'rgba(255,255,255,0)');cx.globalAlpha=.55;cx.fillStyle=gr;dot(px,py,cs*.34);cx.globalAlpha=1;}
    if(f.p==='talisman')for(let i=3;i>=1;i--){const gq=Math.max(0,p-i*.06);cx.save();cx.translate((f.x1+(f.x2-f.x1)*gq)*cs,(f.y1+(f.y2-f.y1)*gq)*cs);cx.rotate(gq*14);cx.globalAlpha=.5/i;cx.fillStyle='#ffe27a';cx.fillRect(-cs*.065,-cs*.11,cs*.13,cs*.22);cx.restore();}
    if(f.p==='shuriken'){cx.translate(px,py);cx.rotate(p*20);const s=cs*.14;cx.fillStyle='#d6dee9';cx.beginPath();for(let i=0;i<8;i++){const r2=i%2?s*.35:s;cx.lineTo(Math.cos(i*PI/4)*r2,Math.sin(i*PI/4)*r2);}cx.closePath();cx.fill();cx.strokeStyle='#2a1830';cx.lineWidth=1;cx.stroke();cx.fillStyle='#2a1830';dot(0,0,s*.18);}
    else if(f.p==='feather'){cx.translate(px,py);cx.rotate(p*16);const s=cs*.16;cx.fillStyle=c;cx.beginPath();cx.ellipse(0,0,s,s*.38,0,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1.2;L(-s,0,s,0);}
    else if(f.p==='crescent'){cx.translate(px,py);cx.rotate(an);const s=cs*.24;cx.fillStyle=c;cx.beginPath();cx.arc(0,0,s,-1.3,1.3);cx.arc(-s*.45,0,s*.9,1.1,-1.1,true);cx.closePath();cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.beginPath();cx.arc(0,0,s,-1.1,1.1);cx.stroke();
      cx.globalAlpha=.4;for(let i=1;i<3;i++){cx.beginPath();cx.arc(-cs*.16*i,0,s*(1-i*.2),-1,1);cx.stroke();}}
    else if(f.p==='firebolt'){for(let i=1;i<5;i++){cx.globalAlpha=.4/i;cx.fillStyle=i%2?'#ffd24a':c;dot(px-Math.cos(an)*cs*.12*i,py-Math.sin(an)*cs*.12*i,cs*(.1-i*.012));}cx.globalAlpha=1;cx.translate(px,py);cx.rotate(an);
      cx.fillStyle=c;cx.beginPath();cx.moveTo(cs*.16,0);cx.lineTo(-cs*.06,-cs*.06);cx.lineTo(-cs*.06,cs*.06);cx.closePath();cx.fill();cx.fillStyle='#fff';dot(cs*.03,0,cs*.03);}
    else if(f.p==='talisman'){cx.translate(px,py);cx.rotate(p*14);const w=cs*.13,h=cs*.22;cx.fillStyle='#ffe27a';cx.fillRect(-w/2,-h/2,w,h);cx.strokeStyle='#b8862a';cx.lineWidth=1.2;cx.strokeRect(-w/2,-h/2,w,h);
      cx.strokeStyle='#d23a3a';cx.lineWidth=1.6;L(0,-h*.35,0,h*.35);L(-w*.3,-h*.1,w*.3,-h*.1);L(-w*.3,h*.15,w*.3,h*.15);}
    else if(f.p==='rune'){for(let i=1;i<4;i++){cx.globalAlpha=.3/i;cx.fillStyle=c;dot(px-Math.cos(an)*cs*.14*i,py-Math.sin(an)*cs*.14*i,cs*.1);}cx.globalAlpha=1;
      cx.fillStyle=c;dot(px,py,cs*.1);cx.fillStyle='#fff';dot(px,py,cs*.05);cx.strokeStyle=c;cx.lineWidth=1.5;cx.beginPath();cx.arc(px,py,cs*.2,0,7);cx.stroke();
      for(let i=0;i<4;i++){const a=p*12+i*PI/2;L(px+Math.cos(a)*cs*.2,py+Math.sin(a)*cs*.2,px+Math.cos(a)*cs*.28,py+Math.sin(a)*cs*.28);}}
    else if(f.p==='elem'){for(let i=5;i>=0;i--){const q=Math.max(0,p-i*.035),ex=(f.x1+(f.x2-f.x1)*q)*cs,ey=(f.y1+(f.y2-f.y1)*q)*cs+Math.sin(q*30+i)*cs*.05;cx.globalAlpha=i?.6/i:1;cx.fillStyle=i?c:'#fff';dot(ex,ey,cs*(.13-i*.016));}}
    else if(f.p==='curse'){for(let i=1;i<5;i++){cx.globalAlpha=.35/i;cx.fillStyle=i%2?'#6fe08a':c;dot(px-Math.cos(an)*cs*.12*i,py-Math.sin(an)*cs*.12*i-Math.sin(p*20+i)*cs*.04,cs*(.12-i*.015));}cx.globalAlpha=1;
      cx.fillStyle=c;dot(px,py,cs*.13);cx.fillStyle='#1b1730';dot(px-cs*.045,py-cs*.02,cs*.03);dot(px+cs*.045,py-cs*.02,cs*.03);}
    else if(f.p==='arrow'||f.p==='darrow'){cx.translate(px,py);cx.rotate(an);cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=2;L(-cs*.7,0,-cs*.3,0);cx.strokeStyle=OL;cx.lineWidth=4;L(-cs*.3,0,0,0);cx.strokeStyle='#f1e2c0';cx.lineWidth=2;L(-cs*.3,0,0,0);
      cx.beginPath();cx.moveTo(cs*.1,0);cx.lineTo(-cs*.03,-cs*.07);cx.lineTo(-cs*.03,cs*.07);cx.closePath();cx.fillStyle='#fff';cx.fill();}
    else{const r=cs*(f.p==='rock'?.09:.11);if(f.p==='orb')for(let i=1;i<4;i++){cx.globalAlpha=.3/i;dot(px-Math.cos(an)*cs*.14*i,py-Math.sin(an)*cs*.14*i,r*(1.5-i*.3));}
      cx.globalAlpha=1;cx.fillStyle=f.p==='rock'?'#9aa0b5':c;dot(px,py,r);cx.strokeStyle=OL;cx.lineWidth=1.5;cx.stroke();cx.fillStyle='#fff';dot(px-r*.3,py-r*.3,r*.3);}break;}
  case 'slash':{if(drawFxCell(cx,'i',4,4,Math.min(3,Math.floor(p*4)),0,x,y,cs*(f.big?1.9:1.4),(f.a||0)-.75,fade))break;cx.translate(x,y);cx.rotate(f.a);const s=cs*(f.big?.7:.46)*(.7+.5*p);cx.beginPath();cx.arc(-s*.5,0,s,-1.15,1.15);cx.arc(-s*.9,0,s*1.2,.85,-.85,true);cx.closePath();
    cx.fillStyle='#fff';cx.fill();cx.lineWidth=2;cx.strokeStyle=c;cx.stroke();break;}
  case 'spark':{const n=f.big?10:6;cx.lineWidth=f.big?3.5:2.5;for(let i=0;i<n;i++){const a=i*2*PI/n+f.x*3,r1=cs*(.1+.3*p),r2=r1+cs*(f.big?.3:.16)*(1-p);L(x+Math.cos(a)*r1,y+Math.sin(a)*r1,x+Math.cos(a)*r2,y+Math.sin(a)*r2);}
    cx.fillStyle='#fff';cx.globalAlpha=fade*(1-p);dot(x,y,cs*.12*(1-p));break;}
  case 'bite':{cx.translate(x,y);const s=cs*(f.big?.52:.32),gap=s*.9*(1-Math.min(1,p*2.4));cx.fillStyle='#fff';cx.strokeStyle=OL;cx.lineWidth=1.5;
    for(const k of [-1,1])for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(i*s*.5-s*.24,k*(gap+s*.5));cx.lineTo(i*s*.5+s*.24,k*(gap+s*.5));cx.lineTo(i*s*.5,k*gap);cx.closePath();cx.fill();cx.stroke();}
    if(p>.42){cx.strokeStyle=c;cx.lineWidth=f.big?5:3;L(-s*.9,0,s*.9,0);}break;}
  case 'claw':{cx.translate(x,y);cx.rotate(f.a+.9);const s=cs*.36,q=Math.min(1,p*2.2);for(let i=-1;i<=1;i++){cx.strokeStyle=c;cx.lineWidth=5;L(-s,i*s*.38,-s+2*s*q,i*s*.38-s*.25*q);cx.strokeStyle='#fff';cx.lineWidth=2.5;L(-s,i*s*.38,-s+2*s*q,i*s*.38-s*.25*q);}break;}
  case 'seal':{if(drawFxCell(cx,'a',4,4,Math.min(3,Math.floor(p*4)),0,x,y,cs*2.1,0,fade))break;cx.translate(x,y);const s=cs*.3*(.6+.6*p),g0=cx.createRadialGradient(0,0,0,0,0,cs*.8);g0.addColorStop(0,'rgba(255,240,170,'+(.7*(1-p))+')');g0.addColorStop(1,'rgba(255,200,80,0)');cx.globalAlpha=1;cx.fillStyle=g0;dot(0,0,cs*.8);
    const hh=cs*1.4*Math.min(1,p*3),pg=cx.createLinearGradient(0,-cs*1.4,0,0);pg.addColorStop(0,'rgba(255,230,140,0)');pg.addColorStop(1,'rgba(255,230,140,.8)');cx.globalAlpha=fade*.5*(1-p);cx.fillStyle=pg;cx.fillRect(-cs*.12,-hh,cs*.24,hh);
    cx.save();cx.rotate(p*.6);cx.globalAlpha=fade;cx.strokeStyle='#d23a3a';cx.lineWidth=3;cx.strokeRect(-s,-s,s*2,s*2);cx.lineWidth=2;L(-s*.5,-s*.5,s*.5,s*.5);L(s*.5,-s*.5,-s*.5,s*.5);L(0,-s*.7,0,s*.7);cx.restore();
    cx.fillStyle='#ffe27a';for(let i=0;i<7;i++){const a=i*.9+p*3,d=s*(1.2+p*1.2);cx.save();cx.translate(Math.cos(a)*d,Math.sin(a)*d);cx.rotate(a);cx.globalAlpha=fade*(1-p*.5);cx.fillRect(-cs*.04,-cs*.07,cs*.08,cs*.14);cx.restore();}break;}
  case 'runes':{if(drawFxCell(cx,'a',4,4,Math.min(3,Math.floor(p*4)),1,x,y,cs*2.1,0,fade))break;const r=cs*(.25+.35*p),g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r*1.2));g.addColorStop(0,'rgba(255,255,255,'+(.55*(1-p))+')');g.addColorStop(.6,c);g.addColorStop(1,'rgba(255,255,255,0)');cx.globalAlpha=fade*.45;cx.fillStyle=g;dot(x,y,r*1.2);cx.globalAlpha=fade;
    cx.lineWidth=2.5;cx.beginPath();cx.arc(x,y,r,0,7);cx.stroke();cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,r*.7,0,7);cx.stroke();cx.beginPath();for(let i=0;i<3;i++){const a=i*2*PI/3+p*3;cx.lineTo(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7);}cx.closePath();cx.stroke();
    for(let i=0;i<6;i++){const a=i*PI/3+p*4;cx.save();cx.translate(x+Math.cos(a)*r*.85,y+Math.sin(a)*r*.85);cx.rotate(a);L(-cs*.04,-cs*.05,cs*.04,cs*.05);L(-cs*.04,cs*.05,cs*.04,-cs*.05);cx.restore();}
    cx.fillStyle='#fff';for(let i=0;i<8;i++){const a=i*PI/4+p*2;dot(x+Math.cos(a)*r*1.05,y+Math.sin(a)*r*1.05-p*cs*.3,cs*.03*(1-p));}break;}
  case 'hex':{if(drawFxCell(cx,'a',4,4,Math.min(3,Math.floor(p*4)),3,x,y,cs*2.1,0,fade))break;cx.translate(x,y);const s=cs*.3*(.7+.4*p),g=cx.createRadialGradient(0,0,0,0,0,s*1.6);g.addColorStop(0,'rgba(120,255,160,'+(.5*(1-p))+')');g.addColorStop(.6,c);g.addColorStop(1,'rgba(255,255,255,0)');cx.globalAlpha=fade*.5;cx.fillStyle=g;dot(0,0,s*1.6);cx.globalAlpha=fade;
    cx.lineWidth=2.5;cx.beginPath();cx.ellipse(0,0,s,s*.55,0,0,7);cx.stroke();cx.fillStyle=c;dot(0,0,s*.3);cx.fillStyle='#1b1730';dot(0,0,s*.14);
    for(let i=0;i<7;i++){const a=i*.9+p*6,rr=s*(.5+.9*p),yy=-p*cs*.8*(.5+.5*((i*3)%4)/4);cx.globalAlpha=fade*(1-p*.6)*.7;cx.fillStyle=i%2?'#6fe08a':c;dot(Math.cos(a)*rr,Math.sin(a)*rr*.5+yy,cs*(.05+.03*(i%3)));}
    cx.globalAlpha=fade;cx.fillStyle='#6fe08a';for(let i=0;i<4;i++)dot((i-1.5)*s*.45,s*.6+p*cs*.35*(1+i%2),cs*.035);break;}
  /* a painted effect cell: f.s = sheet, f.row = which effect, f.size in cells; the four frames play over its life */
  /* ultimate cut-in: the screen dims, a band in the unit's colour sweeps across with its painted figure sliding
     through and the ultimate's name; timed on the clock (the fight is held still meanwhile) */
  case 'cutin':{const k=(performance.now()-f.t0)/1150;if(k>=1)break;const CW=cx.canvas.width,CH=cx.canvas.height;cx.save();cx.setTransform(1,0,0,1,0,0);
    const inA=Math.min(1,k/.15),outA=Math.min(1,(1-k)/.15),A=Math.min(inA,outA);
    cx.globalAlpha=.62*A;cx.fillStyle='#05030a';cx.fillRect(0,0,CW,CH);
    const by=CH*.38,bh=CH*.26;cx.globalAlpha=A;const gr=cx.createLinearGradient(0,by,0,by+bh);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,f.c);gr.addColorStop(1,'rgba(0,0,0,0)');
    cx.save();cx.translate(CW/2,by+bh/2);cx.transform(1,-.12,0,1,0,0);cx.globalAlpha=A*.55;cx.fillStyle=gr;cx.fillRect(-CW,-bh/2,CW*2,bh);
    cx.globalAlpha=A;cx.fillStyle='rgba(255,255,255,.85)';cx.fillRect(-CW,-bh/2,CW*2,Math.max(1,CH*.004));cx.fillRect(-CW,bh/2,CW*2,Math.max(1,CH*.004));cx.restore();
    const im=(typeof SPRITE_IMG!=='undefined')&&(SPRITE_IMG[f.img+'_skill']||SPRITE_IMG[f.img]);
    if(im){const h=bh*1.9,w=h*im.width/im.height,e=k<.5?1-Math.pow(1-k/.5,3):1,sx=CW*1.1-(CW*.62)*e-(k>.5?(k-.5)*CW*.18:0);cx.globalAlpha=A;cx.drawImage(im,sx-w/2,by+bh/2-h*.62,w,h);}
    const fs=Math.round(Math.min(CW*.085,CH*.07));cx.font=fs+'px Jua,sans-serif';cx.textAlign='center';cx.textBaseline='middle';const tx=CW*.36+(1-Math.min(1,k/.25))*-CW*.2;
    cx.lineWidth=fs*.14;cx.strokeStyle='#1a0c04';cx.shadowColor=f.gc;cx.shadowBlur=fs*.6;cx.strokeText(f.name,tx,by+bh/2);cx.fillStyle=f.fc;cx.fillText(f.name,tx,by+bh/2);
    cx.restore();break;}
  /* a brief tint over the whole screen (a boss's heavy blow) */
  case 'screen':{cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=fade*.3*(1-p);cx.fillStyle=c;cx.fillRect(0,0,cx.canvas.width,cx.canvas.height);cx.restore();break;}
  case 'paint':{if(f.tint){cx.save();cx.filter=f.tint;}drawFxCell(cx,f.s,4,4,Math.min(3,Math.floor(p*4)),f.row,x,y,cs*(f.size||2),f.a||0,fade);if(f.tint)cx.restore();break;}
  case 'charge':{const q=1-p,r=cs*(.1+.3*p),g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r*1.6));g.addColorStop(0,'rgba(255,255,255,'+(.9*(1-p*.5))+')');g.addColorStop(.35,c);g.addColorStop(1,'rgba(255,255,255,0)');
    cx.globalAlpha=fade*.9;cx.fillStyle=g;dot(x,y,r*1.6);cx.globalAlpha=fade;cx.strokeStyle='#fff';cx.lineWidth=1.8;
    for(let i=0;i<7;i++){const a=i*2*PI/7+f.x*5,r1=cs*(.55*q+.1),r2=r1+cs*.2*q;L(x+Math.cos(a)*r2,y+Math.sin(a)*r2,x+Math.cos(a)*r1,y+Math.sin(a)*r1);}break;}
  case 'ring':{cx.lineWidth=3;cx.beginPath();cx.arc(x,y,Math.max(.1,f.r*cs*(.35+.65*p)),0,7);cx.stroke();break;}
  case 'shock':{const r=f.r*cs,e=1-(1-p)*(1-p),g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r*e));g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.75,c);g.addColorStop(1,'rgba(255,255,255,0)');
    cx.globalAlpha=.5*(1-p);cx.fillStyle=g;dot(x,y,r*e);cx.globalAlpha=1-p;cx.lineWidth=cs*.12*(1-p)+1.5;cx.beginPath();cx.arc(x,y,Math.max(.1,r*e),0,7);cx.stroke();
    cx.fillStyle=c;for(let i=0;i<12;i++){const a=i*PI/6+f.x;dot(x+Math.cos(a)*(r*e+cs*.06),y+Math.sin(a)*(r*e+cs*.06)-p*cs*.15,cs*.05*(1-p));}
    cx.strokeStyle='rgba(27,23,48,.5)';cx.lineWidth=1.5;for(let i=0;i<6;i++){const a=i*PI/3+f.y;L(x,y,x+Math.cos(a)*r*.55*e,y+Math.sin(a)*r*.55*e);}break;}
  /* boss slam: ground flash, cracks, two flattened shock rings, dust and flying rocks */
  case 'slam':{const r=f.r*cs,e=1-Math.pow(1-p,2.2),sq=.5,sd=f.sd||0;
    let g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r*1.1));g.addColorStop(0,'rgba(255,240,210,'+(.85*(1-p))+')');g.addColorStop(.5,'rgba(255,120,90,'+(.45*(1-p))+')');g.addColorStop(1,'rgba(255,80,60,0)');
    cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.ellipse(x,y,r*1.1,r*1.1*sq,0,0,7);cx.fill();
    cx.strokeStyle='rgba(30,12,16,'+(.8*(1-p*.6))+')';cx.lineWidth=Math.max(1.5,cs*.04);
    for(let i=0;i<8;i++){const a=i*PI/4+sd,L0=r*(.55+.35*((i*37+Math.floor(sd*10))%7)/7)*Math.min(1,p*4);cx.beginPath();cx.moveTo(x,y);
      for(let j=1;j<=4;j++){const ja=a+(((i*13+j*7+Math.floor(sd*10))%5)-2)*.18;cx.lineTo(x+Math.cos(ja)*L0*j/4,y+Math.sin(ja)*L0*j/4*sq);}cx.stroke();}
    for(const [k,w] of [[1,.14],[.7,.08]]){const rr=Math.max(.1,r*1.25*Math.min(1,e/k));cx.globalAlpha=Math.max(0,1-p/k);cx.strokeStyle=c;cx.lineWidth=cs*w*(1-p)+1.5;cx.beginPath();cx.ellipse(x,y,rr,rr*sq,0,0,7);cx.stroke();
      cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(x,y,rr*.97,rr*.97*sq,0,0,7);cx.stroke();}
    cx.globalAlpha=.55*(1-p);cx.fillStyle='#c8b08a';for(let i=0;i<10;i++){const a=i*PI/5+sd,rr=r*1.1*e;dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr*sq-p*cs*.12,cs*(.09+.05*(i%3))*(.6+p));}
    cx.globalAlpha=1-p;cx.fillStyle='#5a4a40';for(let i=0;i<9;i++){const a=i*PI*2/9+sd,v=r*(.6+.4*(i%3)/2);dot(x+Math.cos(a)*v*p,y+Math.sin(a)*v*p*sq-Math.sin(p*PI)*cs*(.5+.25*(i%2)),cs*.045);}
    break;}
  /* warning before a boss slam: a red danger zone filling up under the target */
  case 'warn':{const r=f.r*cs,sq=.5,pulse=.5+.5*Math.sin(performance.now()/60);
    cx.globalAlpha=.18+.3*p;cx.fillStyle='#dc283c';cx.beginPath();cx.ellipse(x,y,Math.max(.1,r*p),Math.max(.1,r*p*sq),0,0,7);cx.fill();
    cx.globalAlpha=.55+.45*pulse;cx.strokeStyle='#ff3a50';cx.lineWidth=2.5;cx.setLineDash([cs*.12,cs*.08]);cx.beginPath();cx.ellipse(x,y,r,r*sq,0,0,7);cx.stroke();cx.setLineDash([]);
    break;}
  case 'boom':{{const fr=FXROW[f.c];if(fr&&drawFxCell(cx,fr[0],4,4,Math.min(3,Math.floor(p*4)),fr[1],x,y,cs*2.2,0,fade))break;}const r=f.r*cs,e=1-Math.pow(1-p,3),g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r*e));g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffe9a8');g.addColorStop(.7,c);g.addColorStop(1,'rgba(0,0,0,0)');
    cx.globalAlpha=1-p;cx.fillStyle=g;dot(x,y,r*e);cx.fillStyle=c;for(let i=0;i<14;i++){const a=i*2.4,d=r*e*(1+.25*((i*7)%4)/4);dot(x+Math.cos(a)*d,y+Math.sin(a)*d-Math.sin(p*PI)*cs*.3,cs*.07*(1-p));}
    cx.lineWidth=3;cx.beginPath();cx.arc(x,y,Math.max(.1,r*e),0,7);cx.stroke();break;}
  case 'spin':{const r=f.r*cs*.8,a0=p*PI*3.2;for(let i=0;i<12;i++){cx.globalAlpha=fade*(1-i/12);cx.strokeStyle=i<3?'#fff':c;cx.lineWidth=cs*.2*(1-i/12)+1;cx.beginPath();cx.arc(x,y,r,a0-i*.2-.22,a0-i*.2);cx.stroke();}break;}
  case 'lob':{const px=(f.x1+(f.x2-f.x1)*p)*cs,py=(f.y1+(f.y2-f.y1)*p)*cs,h=Math.sin(p*PI)*cs*1.4;cx.globalAlpha=.3;cx.fillStyle='#000';cx.beginPath();cx.ellipse(px,py+cs*.1,cs*.14,cs*.06,0,0,7);cx.fill();cx.globalAlpha=1;
    if(f.fire){cx.fillStyle='#ffe9a8';dot(px,py-h,cs*.2);cx.fillStyle=c;dot(px,py-h,cs*.14);}
    else{cx.translate(px,py-h);cx.rotate(p*9);cx.beginPath();for(let i=0;i<6;i++)cx.lineTo(Math.cos(i*PI/3)*cs*(i%2?.2:.16),Math.sin(i*PI/3)*cs*(i%2?.2:.16));cx.closePath();cx.fillStyle='#9aa0b5';cx.fill();cx.strokeStyle=OL;cx.lineWidth=2;cx.stroke();}break;}
  case 'dive':{if(p<.5){const q=p/.5,hx=x-cs*.7*(1-q),hy=y-cs*3*(1-q);cx.strokeStyle='rgba(255,255,255,.4)';cx.lineWidth=cs*.14;L(hx-cs*.3,hy-cs*1.3,hx,hy);cx.strokeStyle='#fff';cx.lineWidth=cs*.06;L(hx-cs*.2,hy-cs*.9,hx,hy);}
    else{const q=(p-.5)/.5,s=cs*(.3+.25*q);cx.globalAlpha=1-q;cx.lineWidth=5;cx.strokeStyle=c;L(x-s,y-s,x+s,y+s);L(x+s,y-s,x-s,y+s);cx.lineWidth=2;cx.strokeStyle='#ffe566';L(x-s,y-s,x+s,y+s);L(x+s,y-s,x-s,y+s);}break;}
  /* mage skill: a big icicle falls with a frosty streak, shatters into shards over a spreading patch of frost */
  case 'ice':{const sq=.5;
    if(p<.5){const q=p/.5,e=q*q,iy=y-cs*2.8*(1-e);
      /* painted ice spears (fx_c, fifth cell) raining down: the main one on the target, two smaller ones beside it a beat later */
      if(fxSheet('c')){cx.globalAlpha=.3*q;cx.fillStyle='#0a2a44';cx.beginPath();cx.ellipse(x,y+cs*.05,cs*.34*q+1,cs*.17*q+1,0,0,7);cx.fill();
        for(const [ox,dl,sz] of [[0,0,1.9],[-.55,.18,1.3],[.5,.3,1.2]]){const qq=Math.max(0,Math.min(1,(q-dl)/(1-dl)));if(qq<=0)continue;const yy=y-cs*3.2*(1-qq*qq)-cs*sz*.28;drawFxCell(cx,'c',4,2,0,1,x+ox*cs,yy,cs*sz,PI/2,1);}
        break;}
      cx.globalAlpha=.3*q;cx.fillStyle='#0a2a44';cx.beginPath();cx.ellipse(x,y+cs*.05,cs*.3*q+1,cs*.3*q*sq+1,0,0,7);cx.fill();
      let g=cx.createLinearGradient(x,iy-cs*1.4,x,iy-cs*.4);g.addColorStop(0,'rgba(190,235,255,0)');g.addColorStop(1,'rgba(190,235,255,.55)');cx.globalAlpha=1;cx.strokeStyle=g;cx.lineWidth=cs*.14;L(x,iy-cs*1.4,x,iy-cs*.4);
      cx.beginPath();cx.moveTo(x,iy+cs*.2);cx.lineTo(x-cs*.15,iy-cs*.12);cx.lineTo(x-cs*.08,iy-cs*.6);cx.lineTo(x+cs*.08,iy-cs*.6);cx.lineTo(x+cs*.15,iy-cs*.12);cx.closePath();
      g=cx.createLinearGradient(x-cs*.15,0,x+cs*.15,0);g.addColorStop(0,'#7fd0ff');g.addColorStop(.5,'#e8f8ff');g.addColorStop(1,'#5fb0ee');cx.fillStyle=g;cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.stroke();
      cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1.2;L(x-cs*.03,iy-cs*.5,x-cs*.06,iy-cs*.1);
      cx.fillStyle='#fff';for(let i=0;i<5;i++)dot(x+Math.sin(i*2.3+p*20)*cs*.18,iy-cs*(.4+i*.3),cs*.025);}
    else{const q=(p-.5)/.5,e=1-Math.pow(1-q,3);
      if(drawFxCell(cx,'b',4,4,Math.min(3,Math.floor(q*4)),0,x,y-cs*.1,cs*2.4,0,fade))break;
      if(q<.3){cx.globalAlpha=(1-q/.3)*.8;cx.fillStyle='#fff';dot(x,y,cs*.35*(1-q/.3)+2);}
      const rr=cs*.85*e+1,g=cx.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,'rgba(210,245,255,.55)');g.addColorStop(.7,'rgba(120,200,255,.3)');g.addColorStop(1,'rgba(120,200,255,0)');cx.globalAlpha=1-q*.7;cx.fillStyle=g;cx.beginPath();cx.ellipse(x,y,rr,rr*sq,0,0,7);cx.fill();
      cx.globalAlpha=1-q;cx.lineWidth=2.5;cx.strokeStyle='#e8f8ff';cx.beginPath();cx.ellipse(x,y,cs*.7*e+1,cs*.7*e*sq+1,0,0,7);cx.stroke();
      for(let i=0;i<9;i++){const a=i*PI*2/9+.4,dd=cs*(.25+.55*e)*(.8+.4*((i*7)%3)/3),sy=Math.sin(a)*dd*.8-Math.sin(q*PI)*cs*.45*(1+(i%2)*.5),sx=x+Math.cos(a)*dd,s2=cs*.09*(1-q*.6);
        cx.save();cx.translate(sx,y+sy);cx.rotate(a+q*4);cx.beginPath();cx.moveTo(0,-s2*1.5);cx.lineTo(s2,s2*.5);cx.lineTo(-s2,s2*.5);cx.closePath();cx.fillStyle=i%2?'#bfeaff':'#fff';cx.fill();cx.strokeStyle='#5fb0ee';cx.lineWidth=1;cx.stroke();cx.restore();}
      cx.globalAlpha=(1-q)*.9;cx.strokeStyle='#fff';cx.lineWidth=2;const r=cs*.4*(.5+.5*e);for(let i=0;i<6;i++){const a=i*PI/3+.3,ca=Math.cos(a),sa=Math.sin(a);L(x,y,x+ca*r,y+sa*r*sq*1.6);
        const bx=x+ca*r*.6,by=y+sa*r*.6*sq*1.6;for(const s3b of [-1,1]){const b2=a+s3b*.7;L(bx,by,bx+Math.cos(b2)*r*.3,by+Math.sin(b2)*r*.3*sq*1.6);}}}
    break;}
  case 'armor':{const r=cs*(.6+.9*(1-p));cx.lineWidth=3;cx.beginPath();for(let i=0;i<6;i++)cx.lineTo(x+Math.cos(i*PI/3+p)*r,y+Math.sin(i*PI/3+p)*r);cx.closePath();cx.stroke();cx.globalAlpha=fade*.2;cx.fill();
    cx.globalAlpha=fade;cx.lineWidth=2;const R2=f.r*cs*(1-p*.6);for(let i=0;i<10;i++){const a=i*PI/5;L(x+Math.cos(a)*R2,y+Math.sin(a)*R2,x+Math.cos(a)*(R2-cs*.3),y+Math.sin(a)*(R2-cs*.3));}break;}
  case 'gust':{const yy=y-p*cs*1.2;for(let i=0;i<4;i++){cx.lineWidth=4-i*.7;cx.globalAlpha=fade*(1-i*.18);cx.beginPath();cx.ellipse(x,yy+i*cs*.14,f.r*cs*(.3+i*.24),f.r*cs*(.12+i*.09),0,p*9+i*2.1,p*9+i*2.1+2.4);cx.stroke();}
    cx.fillStyle='#fff';for(let i=0;i<5;i++)dot(x+Math.cos(p*8+i*1.3)*f.r*cs*.7,yy-i*cs*.12+Math.sin(p*8+i*1.3)*cs*.25,cs*.035);break;}
  case 'roar':{for(let i=0;i<3;i++){const q=p*1.5-i*.22;if(q<=0||q>=1)continue;cx.globalAlpha=1-q;cx.lineWidth=cs*.14*(1-q)+1.5;cx.beginPath();for(let j=0;j<=40;j++){const a=j*PI/20,r=f.r*cs*q*(1+.05*Math.sin(a*8+p*20));cx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}cx.stroke();}break;}
  case 'wisp':{const nx=-(f.y2-f.y1),ny=f.x2-f.x1;for(let i=4;i>=0;i--){const q=Math.max(0,p-i*.06),w=Math.sin(q*PI*3)*.18;cx.globalAlpha=(i?.5/i:1);cx.fillStyle=i?c:'#fff';
      dot((f.x1+(f.x2-f.x1)*q+nx*w*.3)*cs,(f.y1+(f.y2-f.y1)*q+ny*w*.3)*cs,cs*(.14-i*.022));}break;}
  case 'plus':{cx.lineWidth=3;for(const [ox,oy,d] of [[-.25,0,0],[0,-.15,.15],[.25,.05,.3]]){const q=Math.max(0,p-d);if(!q)continue;const px=x+ox*cs,py=y+oy*cs-q*cs*.8,s=cs*.09;cx.globalAlpha=Math.max(0,1-q*1.2);L(px-s,py,px+s,py);L(px,py-s,px,py+s);}break;}
  /* archer skill: a bow-glow charge, then a bright arrow flying down the line with a glowing trail and sparks */
  case 'pierce':{cx.translate(x,y);cx.rotate(f.a);const len=cs*9,pc=Math.min(1,p/.16),sh=Math.max(0,(p-.1)/.9),hd=len*(1-Math.pow(1-Math.min(1,sh*2.6),3)),tl=Math.max(0,hd-len*.6);
    if(p<.24){const rr=cs*(.25+.55*pc),g=cx.createRadialGradient(0,0,0,0,0,rr);g.addColorStop(0,'#fff');g.addColorStop(.4,c);g.addColorStop(1,'rgba(255,255,255,0)');cx.globalAlpha=1-p*3.5;cx.fillStyle=g;dot(0,0,rr);
      cx.lineWidth=2;cx.strokeStyle='#fff';for(let i=0;i<6;i++){const a=i*PI/3+p*5,r1=cs*(.9-.6*pc),r2=r1+cs*.22;L(Math.cos(a)*r2,Math.sin(a)*r2,Math.cos(a)*r1,Math.sin(a)*r1);}}
    if(sh>0){for(const [off,w,al2] of [[0,.34,.28],[-.2,.1,.35],[.2,.1,.35]]){cx.globalAlpha=fade*al2;cx.lineWidth=cs*w;cx.strokeStyle=c;L(tl,off*cs,hd,off*cs*(1-.4*sh));}
      cx.globalAlpha=fade*.8;cx.lineWidth=cs*.16;cx.strokeStyle=c;L(tl,0,hd,0);cx.globalAlpha=fade;cx.lineWidth=cs*.06;cx.strokeStyle='#fff';L(tl,0,hd,0);
      for(let i=0;i<14;i++){const u=(i*.073+sh*.3)%1,qx=tl+(hd-tl)*u,qy=Math.sin(i*5.1+p*9)*cs*.22*(1-u);cx.globalAlpha=fade*(1-u)*.9;cx.fillStyle=i%3?c:'#fff';dot(qx,qy,cs*.035*(1.2-u));}
      cx.globalAlpha=fade;cx.fillStyle='#fff';cx.strokeStyle=c;cx.lineWidth=2;cx.beginPath();cx.moveTo(hd+cs*.34,0);cx.lineTo(hd-cs*.04,-cs*.15);cx.lineTo(hd+cs*.06,0);cx.lineTo(hd-cs*.04,cs*.15);cx.closePath();cx.fill();cx.stroke();}
    break;}
  /* where an arrow went through a foe: a flash, flying shards and the arrow left sticking out */
  case 'pierced':{if(drawFxCell(cx,'b',4,4,Math.min(3,Math.floor(p*4)),3,x,y,cs*1.7,0,fade))break;const e=1-Math.pow(1-p,3);cx.translate(x,y);const rr=cs*.55*e+1,g=cx.createRadialGradient(0,0,0,0,0,rr);g.addColorStop(0,'rgba(255,255,255,'+(1-p)+')');g.addColorStop(.5,c);g.addColorStop(1,'rgba(255,255,255,0)');
    cx.globalAlpha=.7*(1-p);cx.fillStyle=g;dot(0,0,rr);cx.globalAlpha=1-p;cx.lineWidth=cs*.07*(1-p)+1;cx.strokeStyle='#fff';
    for(let i=0;i<9;i++){const a=(f.a||0)+(i-4)*.5+(i%2?.12:-.12),r1=cs*.12+cs*.5*e,r2=r1+cs*(.18+.12*(i%3))*(1-p);L(Math.cos(a)*r1,Math.sin(a)*r1,Math.cos(a)*r2,Math.sin(a)*r2);}
    cx.rotate((f.a||0)+.35);cx.globalAlpha=Math.min(1,(1-p)*1.6);cx.strokeStyle='#8a6a3a';cx.lineWidth=cs*.045;L(-cs*.42,0,cs*.05,0);cx.strokeStyle=c;cx.lineWidth=cs*.03;L(-cs*.42,-cs*.05,-cs*.3,0);L(-cs*.42,cs*.05,-cs*.3,0);break;}
  /* lightning: a jagged main bolt with side branches and a glow at the end, redrawn each frame so it flickers */
  case 'bolt':{const ax=f.x1*cs,ay=f.y1*cs,bx=f.x2*cs,by=f.y2*cs,d=Math.hypot(bx-ax,by-ay)||1,nx=-(by-ay)/d,ny=(bx-ax)/d;
    const path=(x0,y0,x1,y1,n,j)=>{const q=[[x0,y0]];for(let i=1;i<n;i++){const k=(Math.random()-.5)*j;q.push([x0+(x1-x0)*i/n+nx*k,y0+(y1-y0)*i/n+ny*k]);}q.push([x1,y1]);return q;};
    const main=path(ax,ay,bx,by,8,cs*.5),br=[];for(let b=0;b<3;b++){const s0=main[2+Math.floor(Math.random()*5)],a2=Math.atan2(by-ay,bx-ax)+(Math.random()<.5?-1:1)*(.5+Math.random()*.6),l=cs*(.3+Math.random()*.4);br.push(path(s0[0],s0[1],s0[0]+Math.cos(a2)*l,s0[1]+Math.sin(a2)*l,3,cs*.2));}
    const draw=q=>{cx.beginPath();for(const pt of q)cx.lineTo(pt[0],pt[1]);cx.stroke();};
    for(const [w,col,al] of [[cs*.3,c,.25],[cs*.12,c,.7],[2,'#fff',1]]){cx.globalAlpha=fade*al;cx.strokeStyle=col;cx.lineWidth=w;draw(main);for(const q of br){cx.lineWidth=w*.55;draw(q);}}
    const g=cx.createRadialGradient(bx,by,0,bx,by,cs*.6);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.4,c);g.addColorStop(1,'rgba(255,255,255,0)');cx.globalAlpha=fade*.8;cx.fillStyle=g;dot(bx,by,cs*.6);break;}
  /* meteor: a burning rock with a long flame tail, embers and a glow, and a shadow growing where it will land */
  case 'meteor':{const q=p*p,mx=x+cs*2.2*(1-q),my=y-cs*5*(1-q);
    if(fxSheet('h')){cx.globalAlpha=.25*p;cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y,cs*1.2*p+1,cs*.5*p+1,0,0,7);cx.fill();drawFxCell(cx,'h',4,4,2,3,mx+cs*.45,my-cs*.7,cs*2.8,0,1);break;}
    let g=cx.createLinearGradient(mx+cs*1.4,my-cs*3,mx,my);g.addColorStop(0,'rgba(255,140,60,0)');g.addColorStop(1,'rgba(255,170,70,.6)');cx.globalAlpha=1;cx.strokeStyle=g;cx.lineWidth=cs*.4;L(mx+cs*1.4,my-cs*3,mx,my);cx.lineWidth=cs*.18;cx.strokeStyle='rgba(255,230,160,.8)';L(mx+cs*.9,my-cs*1.9,mx,my);
    for(let i=0;i<10;i++){const u=i/10;cx.globalAlpha=(1-u)*.7;cx.fillStyle=i%2?'#ffb347':'#ff6a2a';dot(mx+cs*(1.2*u)+Math.sin(i*3+p*30)*cs*.08,my-cs*2.4*u,cs*(.16-u*.1));}
    g=cx.createRadialGradient(mx,my,0,mx,my,cs*.6);g.addColorStop(0,'rgba(255,200,100,.9)');g.addColorStop(1,'rgba(255,100,30,0)');cx.globalAlpha=.5;cx.fillStyle=g;dot(mx,my,cs*.6);
    cx.globalAlpha=1;cx.fillStyle='#ff7a2f';dot(mx,my,cs*.3);cx.fillStyle='#ffd27a';dot(mx,my,cs*.2);cx.fillStyle='#fff6d8';dot(mx,my,cs*.1);
    cx.globalAlpha=.25*p;cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y,cs*1.2*p+1,cs*.5*p+1,0,0,7);cx.fill();break;}
  case 'cone':{cx.translate(x,y);cx.rotate(f.a);const r=f.r*cs*Math.min(1,p*2.2),g=cx.createRadialGradient(0,0,0,0,0,Math.max(1,r));g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffe9a8');g.addColorStop(.75,c);g.addColorStop(1,'rgba(0,0,0,0)');
    cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,Math.max(.1,r),-.65,.65);cx.closePath();cx.fill();break;}
  case 'txt':{cx.globalAlpha=Math.min(1,f.t*3);cx.font=Math.round(cs*(f.big?.44:.3))+'px Jua,sans-serif';cx.textAlign='center';cx.textBaseline='middle';
    const tx=Math.max(cs*.9,Math.min(W-cs*.9,x)),ty=(f.y-p*.45)*cs;cx.lineWidth=f.big?6:4;cx.strokeStyle=f.big?'#3a1a08':'#141a2e';if(f.big){cx.shadowColor=f.gc||'#ffb347';cx.shadowBlur=cs*.35;}cx.strokeText(f.txt,tx,ty);cx.fillStyle=f.big?(f.fc||'#ffe27a'):'#fff';cx.fillText(f.txt,tx,ty);cx.shadowBlur=0;break;}
  }
  cx.restore();
}

/* ---------- a race's magic circle under a caster (school: tao / arcane / elem / hex), k = 0..1 progress ---------- */
function drawSchool(cx,cs,x,y,R,school,c,k){const PI=Math.PI,a=Math.sin(k*PI),now=performance.now()/1000;cx.save();cx.globalAlpha=Math.min(1,a*1.4);cx.translate(x,y+R*.8);
  const rx=R*1.25,ry=R*.45;
  if(school==='tao'){cx.lineWidth=2;cx.strokeStyle='#ffe27a';cx.beginPath();cx.ellipse(0,0,rx,ry,0,0,7);cx.stroke();
    cx.fillStyle='#d23a3a';cx.beginPath();cx.ellipse(0,0,rx*.45,ry*.45,0,0,PI);cx.fill();cx.fillStyle='#3d6fd8';cx.beginPath();cx.ellipse(0,0,rx*.45,ry*.45,0,PI,2*PI);cx.fill();
    cx.fillStyle='#ffe27a';for(let i=0;i<4;i++){const t=now*2+i*PI/2,px=Math.cos(t)*rx*1.05,py=Math.sin(t)*ry*1.05-R*(.6+.3*Math.sin(t*2))*a;cx.fillRect(px-cs*.04,py-cs*.08,cs*.08,cs*.16);cx.fillStyle='#d23a3a';cx.fillRect(px-cs*.01,py-cs*.05,cs*.02,cs*.1);cx.fillStyle='#ffe27a';}}
  else if(school==='arcane'){cx.strokeStyle=c;cx.lineWidth=2;for(const s of [1,.72]){cx.beginPath();cx.ellipse(0,0,rx*s,ry*s,0,0,7);cx.stroke();}
    cx.lineWidth=1.5;cx.beginPath();for(let i=0;i<=6;i++){const t=now*.8+i*PI*2/6*2;cx.lineTo(Math.cos(t)*rx*.72,Math.sin(t)*ry*.72);}cx.stroke();
    for(let i=0;i<8;i++){const t=-now*1.2+i*PI/4;cx.fillStyle=i%2?'#fff':c;cx.fillRect(Math.cos(t)*rx*.86-1.5,Math.sin(t)*ry*.86-1.5,3,3);}
    cx.globalAlpha*=.5;cx.fillStyle=c;for(let i=0;i<6;i++){const t=i*PI/3+now;cx.fillRect(Math.cos(t)*rx*.4-1,-R*a*(.4+(i%3)*.3)-1,2,2);}}
  else if(school==='elem'){for(let i=0;i<6;i++){const t=now*3+i*PI/3,px=Math.cos(t)*rx,py=Math.sin(t)*ry-R*.8*a;cx.fillStyle=c;cx.beginPath();cx.arc(px,py,cs*.07,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(px,py,cs*.03,0,7);cx.fill();}
    cx.strokeStyle=c;cx.lineWidth=1.5;cx.beginPath();cx.ellipse(0,0,rx*.9,ry*.9,0,0,7);cx.stroke();}
  else if(school==='hex'){cx.strokeStyle=c;cx.lineWidth=2;cx.beginPath();cx.ellipse(0,0,rx,ry,0,0,7);cx.stroke();
    for(let i=0;i<5;i++){const t=i*PI*2/5-PI/2;const px=Math.cos(t)*rx*.8,py=Math.sin(t)*ry*.8;cx.fillStyle=i%2?'#6fe08a':c;const h=cs*.25*a*(.8+.3*Math.sin(now*9+i));
      cx.beginPath();cx.moveTo(px-cs*.06,py);cx.quadraticCurveTo(px,py-h*1.4,px+cs*.06,py);cx.fill();}
    cx.lineWidth=1.2;cx.beginPath();for(let i=0;i<=5;i++){const t=(i*2%5)*PI*2/5-PI/2;cx.lineTo(Math.cos(t)*rx*.8,Math.sin(t)*ry*.8);}cx.stroke();}
  cx.restore();}
