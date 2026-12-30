// efeito que o jogo desenha por cima das asas 12-6, 12-36 e 12-38 (ZzzObject.cpp 16034, 16066 e 16159). So age nessas; dados em itens-do-zero/dados/efx
(()=>{const Q=new URLSearchParams(location.search),id=Q.get('i');if(!{wing07:1,wing08:1,wing10:1}[id]||Q.get('inv'))return;let on=Q.get('efjogo')!=='0',X=null;const T={};
window.EFX=d=>{X=d;for(const k in d.tex){T[k]=new Image();T[k].src=d.tex[k]}};const s=document.createElement('script');s.src='../itens-do-zero/dados/efx/'+id+'.js';document.head.append(s);
const b=document.createElement('button');const nome=()=>{b.textContent='Com efeito do jogo: '+(on?'ligado':'desligado');b.setAttribute('aria-pressed',on);b.style.background=on?'#3b4a6b':'#24262e'};b.style.cssText='position:absolute;left:12px;bottom:12px;padding:8px 14px;border:1px solid #59627a;border-radius:8px;color:#eee;font:14px "Segoe UI",sans-serif;cursor:pointer';b.onclick=()=>{on=!on;nome()};nome();document.body.append(b);
const M=window.EFEITO||(typeof MOTOR!=='undefined'?MOTOR:null);if(!M)return;const velho=M.desenha,F=1/Math.tan(12*Math.PI/180),ok=n=>T[n]&&T[n].complete&&T[n].naturalWidth;
const giro=(y,x)=>{const a=Math.cos(y),b=Math.sin(y),c=Math.cos(x),d=Math.sin(x);return[[a,0,b],[d*b,c,-d*a],[-c*b,d,c*a]]};let uv0=null,quadro=0,fa=[],antes=0;const tmp=document.createElement('canvas');
M.desenha=(o,cv,op)=>{const ms=performance.now(),w=cv.width,h=cv.height;
 if(id==='wing08'&&M.move&&window.PECAS){const i=2,q=on?Math.floor(ms*4/576)%4:0;if(!uv0){const z=atob(PECAS[1].partes[i].uv),u=new Uint8Array(z.length);for(let j=0;j<z.length;j++)u[j]=z.charCodeAt(j);uv0=new Float32Array(u.buffer)}if(q!==quadro){quadro=q;M.move({partes:[{vao:{bs:[o.partes[i].vao.bs[2]]}}]},0,uv0.map((v,j)=>j%2?v:v+q*.25))}}
 velho(o,cv,op);if(!on||!X)return;const G=(M.giro||giro)(op.ry,op.rx,op.rz),D=op.vis/2*F,C=op.foco,c=cv.getContext('2d');
 const pr=p=>{const v=G.map(l=>l[0]*(p[0]-C[0])+l[1]*(p[1]-C[1])+l[2]*(p[2]-C[2])),e=F*h/2/(D-v[2]);return[w/2+v[0]*e,h/2-v[1]*e,e]};
 const sp=(n,p,esc,g,a)=>{if(!ok(n))return;const[x,y,e]=pr(p),l=T[n].naturalWidth*esc/100*e;c.globalAlpha=a==null?1:a;c.setTransform(Math.cos(g),Math.sin(g),-Math.sin(g),Math.cos(g),x,y);c.drawImage(T[n],-l/2,-l/2,l,l)};
 const fita=(n,A,B,larg,rep,corre,a)=>{if(!ok(n))return;const p=pr(A),q=pr(B),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),H=larg/100*(p[2]+q[2])/2;if(L<1)return;c.save();c.globalAlpha=a;c.setTransform(dx/L,dy/L,-dy/L,dx/L,p[0],p[1]);c.beginPath();c.rect(0,-H/2,L,H);c.clip();const l=L/rep;for(let x=-(corre%1)*l;x<L;x+=l)c.drawImage(T[n],x,-H/2,l,H);c.restore()};
 const n=X.quadros.length,qf=(window.QUADRO||0)%n,qa=Math.floor(qf),qw=qf-qa,OA=X.quadros[qa],OB=X.quadros[(qa+1)%n],OS=i=>OA[i].map((v,j)=>v+(OB[i][j]-v)*qw);
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(id==='wing07'){const S=(Math.sin(ms*.004)*.3+.3)*10+20;c.globalCompositeOperation='lighter';
  if(ok('cromo')){tmp.width=w;tmp.height=h;const t=tmp.getContext('2d');t.drawImage(cv,0,0);t.globalCompositeOperation='source-in';const l=h*.5,z=ms*.00006%1*l;for(let x=-l+z;x<w+l;x+=l)t.drawImage(T.cromo,x,0,l,h);c.globalAlpha=.3;c.drawImage(tmp,0,0)}
  const P=[];for(let i=0;i<5;i++)P.push([22-i,30-i],[7-i,11+i]);for(const[a,b]of P){const A=OS(a),B=OS(b),r=ms/1000%1;fita('faixa',B,A,S+5,1,0,1);fita('raio',B,A,S,2,r,1);fita('raio',B,A,S*.55,2,r+.37,.8);sp('brilho',A,S/28,0)}}
 else if(id==='wing10'){c.globalCompositeOperation='lighter';const m=Math.abs(Math.sin(ms*.002)),e=m*.2+.6,L=m*.4;for(const i of[5,6,7,8,18,19,23,24,25,27,37,38]){const p=OS(i);sp('vbase',p,e,0,1);sp('vclaro',p,e,0,L)}for(const i of[4,9,13,14,26,32,31,33]){const p=OS(i);sp('gbase',p,1.3,0,1);sp('gclaro',p,1.3,0,L)}sp('amar',OS(33),.4,0,1);
  if(ms-antes>40){antes=ms;fa=fa.filter(q=>(q.a-=.08)>0);if(Math.random()<.46)for(const i of[13,31])fa.push({p:OS(i),g:Math.random()*6.28,a:1})}for(const q of fa)sp('shiny',q.p,.5*q.a,q.g+q.a,q.a*.6)}
 else{const g=.5+Math.abs(Math.sin(ms*.0004))*.4;for(const i of[9,20,19,10,18,28,27,36,35,38,37,53,48,62,70,72,71,78,79,80,87,90,91,106,102])sp('fumo',OS(i),.5,ms*.01*Math.PI/180,g);
  c.globalCompositeOperation='lighter';const f=Math.abs(Math.sin(ms*.003))*.2;for(const i of[64,61,69,77,86,98,97,99,104,103,105,12,8,17,26,34,52,44,51,50,49,45]){const v=i===12||i===64||i===98||i===52;sp(v?'verm':'laranja',OS(i),f+(v?1.4:.3),0)}
  if(ms-antes>40){antes=ms;fa=fa.filter(q=>(q.a-=.3)>0);if(Math.random()<.5)for(const i of[11,21,29,63,81,89])if(Math.random()<.05)fa.push({p:OS(i).map(v=>v+(Math.random()-.5)*.4),e:.3+Math.random()*.2,g:Math.random()*6.28,a:1})}
  for(const q of fa){sp('clarao',q.p,2,0,q.a);sp('faisca',q.p,q.e*1.7,q.g,q.a)}}
 c.restore()}})();
