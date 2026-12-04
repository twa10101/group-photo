function calculate(t,r,f,alt,rules){
 if(!Number.isInteger(t)||!Number.isInteger(r)||r<2||r>10||t<r||t>500||(f!==null&&(!Number.isInteger(f)||f<1||f>t))||!Array.isArray(rules)||rules.length!==r-1)throw new Error('入力条件を確認してください。');
 for(const q of rules)if(!q||!['auto','delta','fixed'].includes(q.mode)||(q.mode!=='auto'&&(!Number.isInteger(q.value)||Math.abs(q.value)>500||(q.mode==='fixed'&&q.value<1))))throw new Error('詳細設定を確認してください。');
 const equal=rules.map(q=>q.mode==='delta'&&q.value===0);
 const minTail=(start)=>{let sum=0,step=0;for(let i=start;i<rules.length;i++){step+=equal[i]?0:1;sum+=step;}return sum;};
 function solve(rev,parity,firstParity=true){
  let states=new Map(); const put=(m,s,p,c,a)=>{let key=s*(t+1)+p,o=m.get(key);if(!o||c<o.c)m.set(key,{s,p,c,a});};
  for(let n=1;n<=t-r+1;n++){if(f!==null&&n!==f)continue;if(rev&&(n*r-minTail(0)<t))continue;put(states,n,n,.1*(n-t/r)**2,[n]);}
  for(let j=1;j<r;j++){let next=new Map(),k=r-j-1,q=rules[j-1],same=equal[j-1];for(const v of states.values()){
   let left=t-v.s,lo=k===0?left:1,hi=Math.min(left-k,rev?v.p-(same?0:1):left-k);
   if(q.mode!=='auto'){let n=q.mode==='fixed'?q.value:v.p+q.value;lo=Math.max(lo,n);hi=Math.min(hi,n);}
   for(let n=lo;n<=hi;n++){if(n<1||(!same&&((j===1&&firstParity)||parity)&&n%2===v.p%2))continue;if(rev&&(left-n>k*n-minTail(j)||left-n<k))continue;put(next,v.s+n,n,v.c+(v.p-n-1)**2+.03*(n-t/r)**2,[...v.a,n]);}
  }states=next;if(!states.size)return null;}
  let best=null;for(const v of states.values())if(v.s===t&&(!best||v.c<best.c))best=v;return best?{a:best.a,rev,alt:best.a.slice(1).every((n,i)=>equal[i]||n%2!==best.a[i]%2)}:null;
 }
 return (alt&&solve(true,true))||solve(true,false)||(alt&&solve(false,true))||solve(false,false)||solve(false,false,false);
}
self.onmessage=e=>{try{self.postMessage({result:calculate(...e.data)})}catch(err){self.postMessage({error:err.message})}};
