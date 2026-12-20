// lamejs 1.2.1 (LGPL-3.0); source and license: https://github.com/zhuker/lamejs/tree/1.2.1
importScripts('./lame.min.js');
self.onmessage=e=>{
  try{
    const {channels:[l,r],rate}=e.data;
    const enc=new lamejs.Mp3Encoder(2,rate,192),parts=[];
    for(let i=0;i<l.length;i+=1152){
      const b=enc.encodeBuffer(l.subarray(i,i+1152),r.subarray(i,i+1152));
      if(b.length)parts.push(b);
    }
    const end=enc.flush();if(end.length)parts.push(end);
    if(!parts.length)throw Error('MP3データが空です。');
    self.postMessage({parts},parts.map(x=>x.buffer));
  }catch(e){self.postMessage({error:'MP3に変換できませんでした：'+e.message})}
};
