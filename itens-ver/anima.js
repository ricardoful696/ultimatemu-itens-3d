// arco atirando: usa os quadros do jogo (itens-do-zero/dados/anim, feitos por receita/anima.py). A pagina de fora manda {atira:1} ou {atira:0}
(()=>{const id=(new URLSearchParams(location.search).get('i')||'').replace(/[^a-z0-9]/g,'');let A=null,on=/[?&]atira=1/.test(location.search),pedido=0,t0=0,mexeu=0;
const b64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
window.ANIMA=(k,d)=>{const[o,m]=window.PECAS,Q=d.q.map(x=>new Int16Array(b64(x))),P=m.partes.map(p=>new Float32Array(b64(p.pos)));if(Q[0].length===P.reduce((s,p)=>s+p.length,0))A={o,Q,P,e:d.e/32767,B:P.map(p=>new Float32Array(p.length))}};
const pede=()=>{if(pedido||!window.PECAS||!on)return;pedido=1;const s=document.createElement('script');s.src='../itens-do-zero/dados/anim/'+id+'.js?'+Date.now();document.head.append(s)};
const poe=f=>{const n=A.Q.length,a=Math.floor(f)%n,b=(a+1)%n,w=f-Math.floor(f);let c=0;A.P.forEach((p,i)=>{const B=A.B[i],qa=A.Q[a],qb=A.Q[b];for(let j=0;j<p.length;j++,c++)B[j]=p[j]+(qa[c]*(1-w)+qb[c]*w)*A.e;MOTOR.move(A.o,i,B)});window.QUADRO=f};
addEventListener('message',e=>{const d=Object(e.data);if('atira'in d){on=!!d.atira;t0=performance.now()}});
(function laco(t){requestAnimationFrame(laco);pede();if(!A)return;if(!on){if(mexeu){poe(0);mexeu=0}return}if(!t0)t0=t;const n=A.Q.length,ciclo=(t-t0)/1000%(n*.13+(/^bow/.test(id)?.45:0));poe(Math.min(n,ciclo/.13)%n);mexeu=1})(0)})();
