import{readFileSync,readdirSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),ev=t=>{for(;typeof t=='function';t=t());return t},V=E('#VALUE!'),Q=E('#N/A'),D=E('#DIV/0!'),U=E('#NUM!'),F=E('#REF!'),N=E('#NAME?');
const R=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i;
const tn=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v===null?0:v?.e?v:typeof v!='string'?V:(s=>{let q=s.endsWith('%');return R.test(s)?Number(q?s.slice(0,-1):s)/(q?100:1):V})(v.trim());
const tt=v=>v?.e?v:typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='number'?''+ +v.toPrecision(15):V;
const tb=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===null?false:v?.e?v:typeof v=='string'?(v=v.toLowerCase())=='true'||v=='false'?v=='true':V:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const c3=(a,b)=>{a=bl(a,b);b=bl(b,a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const ar=(o,a,b)=>{a=tn(a);if(a.e)return a;b=tn(b);if(b.e)return b;let r={'+':a+b,'-':a-b,'*':a*b,'/':b?a/b:D}[o]??(a?Math.pow(a,b):b==0?U:b<0?D:0);return r.e?r:isFinite(r)?r:U};
const tk=s=>s.match(/"(?:[^"]|"")*"|\$?[a-z]\$?\d+|[a-z]+|\d+(?:\.\d*)?|<>|<=|>=|\S/gi).map(w=>w[0]=='"'?['s',w.slice(1,-1).replace(/""/g,'"')]:/^\d/.test(w)?['n',+w]:/\d/.test(w)?['r',w.toUpperCase().replace(/\$/g,'')]:/[a-z]/i.test(w)?['w',w.toUpperCase()]:['o',w]);
let T,p,RF;
const B1=(o,l,r)=>()=>{let a=ev(l),b=ev(r);if(a?.e)return a;if(b?.e)return b;let s=c3(a,b);return{'=':s==0,'<>':s!=0,'<':s<0,'>':s>0,'<=':s<=0,'>=':s>=0}[o]};
const B2=(o,l,r)=>()=>ar(o,ev(l),ev(r));
const B3=(l,r)=>()=>{let a=tt(ev(l)),b=tt(ev(r));return a.e?a:b.e?b:a+b};
const lv={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const PE=q=>{let t=PS();for(;;){let k=T[p],o,l;if(!k||!(l=lv[o=k[1]])||l<q)break;p++;let r=PE(o=='^'?5:l+1);t=o=='&'?B3(t,r):l==1?B1(o,t,r):B2(o,t,r)}return t};
const PS=()=>{if(T[p]&&T[p][0]=='o'&&'+-'.includes(T[p][1])){let o=T[p++][1],t=PS();return o=='+'?t:()=>{let a=tn(ev(t));return a.e?a:-a}}let t=P7();while(T[p]&&T[p][1]=='%'){p++;let u=t;t=()=>{let a=tn(ev(u));return a.e?a:a/100}}return t};
const rc=w=>[w.charCodeAt(0)-64,+w.slice(1)];
const P7=()=>{let k=T[p++];if('ns'.includes(k[0]))return()=>k[1];if(k[0]=='o'){let t=PE(1);return p++,t}if(k[0]=='r'){let a=k[1];if(T[p]&&T[p][1]==':'){p++;let A=rc(a),B=rc(T[p++][1]),g=[],u=Math.min(A[0],B[0]),v=Math.max(A[0],B[0]),x=Math.min(A[1],B[1]),y=Math.max(A[1],B[1]);for(let r=x;r<=y;r++)for(let c=u;c<=v;c++)g.push(String.fromCharCode(c+64)+r);RF.push(...g);let f=()=>({r:g});return f.g=g,f.w=v-u+1,f.h=y-x+1,f}RF.push(a);let f=()=>cv(a);return f.g=[a],f.w=f.h=1,f}if(k[1]=='TRUE'||k[1]=='FALSE')return()=>k[1]=='TRUE';if(T[p]&&T[p][1]=='('){p++;let A=[];while(T[p][1]!=')'){A.push(PE(1));if(T[p][1]==',')p++}p++;return H[k[1]]?H[k[1]](A):()=>N}return()=>N};
const it=(A,f)=>{for(let t of A)for(let r of t.g||[0]){let x=f(t.g?cv(r):ev(t),t.g?0:1);if(x)return x}};
const ag=(n,A)=>()=>{if(!A.length)return V;let s=0,m=0,u=1/0,w=-1/0,e=it(A,(v,k)=>{v=k?tn(v):v;if(v?.e)return v;if(typeof v=='number'){s+=v;m++;if(v<u)u=v;if(v>w)w=v}});if(e)return e;if(!isFinite(s))return U;return{SUM:s,AVERAGE:m?s/m:D,MIN:m?u:0,MAX:m?w:0}[n]};
const lk=(v,L,y)=>{let b=-1;for(let[i,c]of L.entries()){if(c===null||c?.e||rk(c)!=rk(v))continue;let s=c3(c,v);if(!y){if(!s)return i}else{if(y>0?s>0:s<0)break;b=i}}return b};
const lr=(A,L)=>()=>{if(!A.length||A.length>2)return V;let s=tt(ev(A[0]));if(s.e)return s;let m=1;if(A.length>1){m=tn(ev(A[1]));if(m.e)return m;m|=0}if(m<0)return V;return L?s.slice(0,m):m>=s.length?s:s.slice(s.length-m)};
const dt=(A,w)=>()=>{if(w<0){if(A.length!=3)return V;let a=A.map(t=>tn(ev(t))),x=a.find(x=>x.e);if(x)return x;let[y,m,d]=a;y|=0;m|=0;d|=0;if(y<1900||y>9999)return U;let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?U:s}if(A.length!=1)return V;let s=tn(ev(A[0]));if(s.e)return s;s|=0;if(s<61||s>2958465)return U;let d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][w]};
const H={
IF:A=>()=>{if(A.length<2||A.length>3)return V;let c=tb(ev(A[0]));if(c.e)return c;return c?A[1]:A.length>2?A[2]:()=>false},
COUNT:A=>()=>{if(!A.length)return V;let m=0;it(A,(v,k)=>{if(!k)m+=typeof v=='number';else m+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!tn(v).e});return m},
CONCAT:A=>()=>{if(!A.length)return V;let o='',e=it(A,v=>{v=tt(v);if(v.e)return v;o+=v});if(e)return e;return o},
LEFT:A=>lr(A,1),RIGHT:A=>lr(A,0),
LEN:A=>()=>A.length!=1?V:(s=>s.e?s:s.length)(tt(ev(A[0]))),
DATE:A=>dt(A,-1),YEAR:A=>dt(A,0),MONTH:A=>dt(A,1),DAY:A=>dt(A,2),
VLOOKUP:A=>()=>{if(A.length<3||A.length>4)return V;let v=ev(A[0]);if(v?.e)return v;if(v===null)return Q;if(!A[1].g)return V;let c=tn(ev(A[2]));if(c.e)return c;c|=0;let q=A.length>3?tb(ev(A[3])):true;if(q.e)return q;if(c<1)return V;if(c>A[1].w)return F;let L=A[1].g.filter((x,i)=>!(i%A[1].w)).map(cv);let r=lk(v,L,q?1:0);return r<0?Q:cv(A[1].g[r*A[1].w+c-1])},
INDEX:A=>()=>{if(A.length<2||A.length>3||!A[0].g)return V;let r=ev(A[1]),c=1;if(A.length>2)c=ev(A[2]);else if(A[0].h==1&&A[0].w>1){c=r;r=1}if((r=tn(r)).e||(c=tn(c)).e)return r.e?r:c;r|=0;c|=0;if(r<1||c<1)return V;if(r>A[0].h||c>A[0].w)return F;return cv(A[0].g[(r-1)*A[0].w+c-1])},
MATCH:A=>()=>{if(A.length<2||A.length>3||!A[1].g)return V;let v=ev(A[0]);if(v?.e)return v;if(v===null)return Q;let y=A.length>2?tn(ev(A[2])):1;if(y.e)return y;y=Math.sign(y|0);if(A[1].h>1&&A[1].w>1)return Q;let r=lk(v,A[1].g.map(cv),y);return r<0?Q:r+1}};
for(let n of['SUM','AVERAGE','MIN','MAX'])H[n]=A=>ag(n,A);
let C,MO,CI;
const cv=r=>{let c=C[r];if(!c?.t)return c??null;if(CI[r])return E('#CIRC!');let v=MO[r];if(v!==undefined)return v;v=ev(c.t);MO[r]=v;return v};
for(const id of readdirSync(I)){C={};MO={};CI={};let od=[];for(let ln of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'))if(ln){let[rf,ct]=ln.split('\t');if(ct[0]=='='){T=tk(ct.slice(1));p=0;RF=[];C[rf]={t:PE(1),g:RF};od.push(rf)}else C[rf]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:+ct==ct&&ct.trim()?+ct:ct}for(let s of od){let st=[s],se={};L:while(st.length){let v=st.pop();if(se[v])continue;se[v]=1;let c=C[v];if(!c?.t)continue;for(let w of c.g){if(w==s){CI[s]=1;break L}st.push(w)}}}const fm=v=>v===null?0:typeof v=='number'?v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e||V.e;mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',od.map(r=>r+'\t'+fm(cv(r))+'\n').join(''))}
