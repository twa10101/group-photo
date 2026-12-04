function calculate(t,r,f,alt,rules){
 if(!Number.isInteger(t)||!Number.isInteger(r)||r<2||r>10||t<r||t>500||(f!==null&&(!Number.isInteger(f)||f<1||f>t))||!Array.isArray(rules)||rules.length!==r-1)throw new Error('入力条件を確認してください。');
 for(const q of rules)if(!q||!['auto','delta','fixed'].includes(q.mode)||(q.mode!=='auto'&&(!Number.isInteger(q.value)||Math.abs(q.value)>500||(q.mode==='fixed'&&q.value<1))))throw new Error('詳細設定を確認してください。');
 const reverse=arguments[5]!==false, balanced=!!arguments[6];
 let states=new Map();
 const put=(m,s,p,c,a)=>{let key=s*(t+1)+p,o=m.get(key);if(!o||c<o.c)m.set(key,{s,p,c,a});};
 for(let n=1;n<=t-r+1;n++){if(f!==null&&n!==f)continue;put(states,n,n,(n-t/r)**2,[n]);}
 for(let j=1;j<r;j++){let next=new Map(),k=r-j-1,q=rules[j-1];for(const v of states.values()){
 let left=t-v.s,lo=k===0?left:1,hi=left-k;
 if(q.mode!=='auto'){let n=q.mode==='fixed'?q.value:v.p+q.value;lo=Math.max(lo,n);hi=Math.min(hi,n);}
 for(let n=lo;n<=hi;n++){if(n<1)continue;let d=v.p-n;let cost=(n-t/r)**2+(reverse?20*(d-1)**2+(d<=0?1000000:0):0)+(balanced?4*d*d:0)+(alt&&n%2===v.p%2?10000000:0);put(next,v.s+n,n,v.c+cost,[...v.a,n]);}
 }states=next;if(!states.size)return null;}
 let best=null;for(const v of states.values())if(v.s===t&&(!best||v.c<best.c))best=v;
 return best?{a:best.a,rev:best.a.slice(1).every((n,i)=>n<=best.a[i]),alt:best.a.slice(1).every((n,i)=>n%2!==best.a[i]%2)}:null;
}
self.onmessage=e=>{try{self.postMessage({result:calculate(...e.data)})}catch(err){self.postMessage({error:err.message})}};
