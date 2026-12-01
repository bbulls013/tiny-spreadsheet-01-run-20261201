import*as z from'node:fs';
const E=c=>({e:c}),[eD,eV,eR,eN,eA,eU,eC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E),ty=v=>typeof v,X=v=>!!v&&ty(v)==='object'&&ty(v.e)==='string',isN=v=>ty(v)==='number',isS=v=>ty(v)==='string',isB=v=>ty(v)==='boolean',F=x=>isFinite(x)?x:eU,W=v=>X(v)?v:Math.trunc(v),mn=Math.min,mx=Math.max,N=Number,S=String,EP=Date.UTC(1899,11,30);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,cr=s=>({c:s.charCodeAt(0)-64,r:N(s.slice(1))});
function parse(src){
const ts=[];let at=0;
while(src.slice(at).trim()){TOK.lastIndex=at;const m=TOK.exec(src);at=TOK.lastIndex;
ts.push(m[1]!=null?['n',N(m[1])]:m[2]!=null?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!=null?['r',m[3].replaceAll('$','')]:m[4]!=null?['w',m[4].toUpperCase()]:m[5]);}
let i=0;
const bin=(next,ops)=>()=>{let a=next();while(ops.includes(ts[i])){const op=ts[i++];a={k:'b',op,a,b:next()};}return a;};
const prim=()=>{const t=ts[i++];
if(t==='('){const e=cmp();i++;return e;}
if(t[0]==='n'||t[0]==='s')return{k:'v',v:t[1]};
if(t[0]==='r'){const p=t[1].split(':');if(p.length===1)return{k:'c',...cr(p[0])};const u=cr(p[0]),w=cr(p[1]);return{k:'g',a:mn(u.c,w.c),b:mn(u.r,w.r),c:mx(u.c,w.c),d:mx(u.r,w.r)};}
if(ts[i]==='('){i++;const g=[];while(ts[i]!==')'){g.push(cmp());if(ts[i]===',')i++;}i++;return{k:'f',n:t[1],g};}
return t[1]==='TRUE'||t[1]==='FALSE'?{k:'v',v:t[1]==='TRUE'}:{k:'x'};};
const un=()=>{let a=ts[i]==='-'||ts[i]==='+'?{k:'u',op:ts[i++],a:un()}:prim();while(ts[i]==='%'){i++;a={k:'p',a};}return a;};
let cmp=un;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cmp=bin(cmp,o);
return cmp();}
const rf=(n,s,q)=>{if(n.k==='c')s.push(n);else if(n.k==='g')q.push(n);else for(const c of n.k==='b'?[n.a,n.b]:n.k==='f'?n.g:n.a?[n.a]:[])rf(c,s,q);};
function solve(text){
const key=(c,r)=>r*32+c,at=new Map();
for(const line of text.split('\n'))if(line){const tab=line.indexOf('\t'),q=line.slice(0,tab),{c,r}=cr(q),b=line.slice(tab+1),f=b.startsWith('=');at.set(key(c,r),{q,c,r,f,t:f?parse(b.slice(1)):null,v:f?void 0:b.startsWith("'")?b.slice(1):b==='TRUE'?true:b==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(b)?N(b):b});}
const fs=[...at.values()].filter(x=>x.f),dp=new Map();
for(const f of fs){const s=[],q=[],out=new Set();rf(f.t,s,q);
for(const z of s){const g=at.get(key(z.c,z.r));g&&g.f&&out.add(g);}
for(const z of q)for(const g of fs)if(g.c>=z.a&&g.c<=z.c&&g.r>=z.b&&g.r<=z.d)out.add(g);
dp.set(f,[...out]);}
const cc=new Set(),reach=(s,t,seen)=>{for(const w of dp.get(s)){if(w===t)return true;if(!seen.has(w)){seen.add(w);if(reach(w,t,seen))return true;}}return false;};
for(const f of fs)reach(f,f,new Set())&&cc.add(f);
const cv=(c,r)=>{const x=at.get(key(c,r));return !x?null:!x.f?x.v:cc.has(x)?eC:(x.v===void 0&&(x.v=ev(x.t)??0),x.v);},
tn=v=>isN(v)?v:v===null?0:X(v)?v:isB(v)?v?1:0:(m=>m?m[2]==='%'?N(m[1])/100:N(m[1]):eV)(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v)),
tt=v=>isS(v)?v:v===null?'':X(v)?v:isB(v)?v?'TRUE':'FALSE':v===0?'0':S(N(v.toPrecision(15))),
tb=v=>isB(v)?v:X(v)?v:v===null?false:isN(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:eV)(v.toUpperCase()),
rk=v=>isN(v)?0:isS(v)?1:2,
od=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=isN(b)?0:isS(b)?'':false;else if(b===null)b=isN(a)?0:isS(a)?'':false;const ra=rk(a),rb=rk(b);return ra!==rb?ra<rb?-1:1:ra===1?((la,lb)=>la<lb?-1:la>lb?1:0)(a.toLowerCase(),b.toLowerCase()):N(a)<N(b)?-1:N(a)>N(b)?1:0;},
rc=n=>n.k==='g'?n:n.k==='c'?{a:n.c,b:n.r,c:n.c,d:n.r}:null,
co=q=>{const out=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)out.push(cv(c,r));return out;},
ns=a=>{const out=[];for(const z of a){const q=rc(z);
if(q){for(const v of co(q)){if(X(v))return v;if(isN(v))out.push(v);}}
else{const v=tn(ev(z));if(X(v))return v;out.push(v);}}return out;},
agg=(a,f)=>{const xs=ns(a);return X(xs)?xs:f(xs);},sum=xs=>xs.reduce((s,x)=>s+x,0),
lk=(v,list,t)=>{let found=-1;const rv=rk(v);for(let k=0;k<list.length;k++){const x=list[k];if(x===null||X(x)||rk(x)!==rv)continue;const o=od(x,v);
if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)found=k;else break;}return found;},
wi=z=>W(tn(ev(z))),
sd=(a,left)=>{const t=tt(ev(a[0]));if(X(t))return t;const n=a.length===2?wi(a[1]):1;if(X(n))return n;if(n<0)return eV;return left?t.slice(0,n):n===0?'':t.slice(-n);},
pt=(a,k)=>{let n=tn(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eU;const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const FN={
SUM:a=>agg(a,xs=>F(sum(xs))),
AVERAGE:a=>agg(a,xs=>xs.length?F(sum(xs)/xs.length):eD),
MIN:a=>agg(a,xs=>xs.length?mn(...xs):0),
MAX:a=>agg(a,xs=>xs.length?mx(...xs):0),
COUNT:a=>{let n=0;for(const z of a){const q=rc(z);if(q){n+=co(q).filter(isN).length;continue;}const v=ev(z);n+=isN(v)||isB(v)||isS(v)&&!X(tn(v))?1:0;}return n;},
IF:a=>{const c=tb(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;
const col=wi(a[2]);if(X(col))return col;const ap=a.length===4?tb(ev(a[3])):true;if(X(ap))return ap;
if(col<1)return eV;if(col>q.c-q.a+1)return eR;
const k=lk(v,co({...q,c:q.a}),ap?1:0);return k<0?eA:cv(q.a+col-1,q.b+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return eV;let row=wi(a[1]);if(X(row))return row;let col=1;
if(a.length===3){col=wi(a[2]);if(X(col))return col;}else if(q.b===q.d&&q.c>q.a){col=row;row=1;}
if(row<1||col<1)return eV;if(row>q.d-q.b+1||col>q.c-q.a+1)return eR;return cv(q.a+col-1,q.b+row-1);},
MATCH:a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;
let t=1;if(a.length===3){t=wi(a[2]);if(X(t))return t;t=Math.sign(t);}
if(q.b!==q.d&&q.a!==q.c)return eA;const k=lk(v,co(q),t);return k<0?eA:k+1;},
CONCAT:a=>{let s='';for(const z of a){const q=rc(z);for(const v of q?co(q):[ev(z)]){const t=tt(v);if(X(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{const t=tt(ev(a[0]));return X(t)?t:t.length;},
DATE:a=>{const p=a.map(wi),bad=p.find(X);if(bad)return bad;
const[y,m,d]=p;if(y<1900||y>9999)return eU;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?eU:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>n.k==='v'?n.v:n.k==='c'?cv(n.c,n.r):n.k==='g'?eV:n.k==='x'?eN:n.k==='u'?(v=>n.op==='+'?v:(x=>X(x)?x:x===0?0:-x)(tn(v)))(ev(n.a)):n.k==='p'?(x=>X(x)?x:x/100)(tn(ev(n.a))):n.k==='f'?ty(FN[n.n])==='function'?FN[n.n](n.g):eN:bo(n.op,ev(n.a),ev(n.b));
function bo(op,a,b){
if(op==='&'){const s=tt(a);if(X(s))return s;const t=tt(b);return X(t)?t:s+t;}
if(!'+-*/^'.includes(op)){if(X(a))return a;if(X(b))return b;const o=od(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=tn(a);if(X(x))return x;const y=tn(b);if(X(y))return y;
return op==='+'?F(x+y):op==='-'?F(x-y):op==='*'?F(x*y):op==='/'?y===0?eD:F(x/y):x===0&&y===0?eU:x===0&&y<0?eD:(p=>isNaN(p)?eU:F(p))(Math.pow(x,y));}
const fm=v=>X(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):v===null?'0':S(v===0?0:v);
return fs.map(x=>x.q+'\t'+fm(cv(x.c,x.r))+'\n').join('');}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of z.readdirSync(I)){const o=O+'/'+id;z.mkdirSync(o,{recursive:true});z.writeFileSync(o+'/values.txt',solve(z.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
