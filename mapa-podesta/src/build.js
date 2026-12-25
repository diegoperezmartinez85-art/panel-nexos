// build: src/onlinecup.src.html -> onlinecup.html (JS con terser, CSS con csso)
const fs=require('fs'),path=require('path');const {minify}=require('terser');const csso=require('csso');
(async()=>{const dir=process.argv[2];let s=fs.readFileSync(path.join(dir,'src/onlinecup.src.html'),'utf8');const out=[];let i=0;
const re=/<(script|style)(\s[^>]*)?>([\s\S]*?)<\/\1>/g;let m,last=0;
while((m=re.exec(s))){out.push(s.slice(last,m.index));const [all,tag,attrs='',body]=m;let nb=body;
 try{if(tag==='script'&&!/\bsrc=/.test(attrs)&&!/type=["'](application\/(ld\+)?json|text\/template)/.test(attrs)&&body.trim()){
   const r=await minify(body,{compress:{passes:1,drop_console:false},mangle:{toplevel:false},format:{comments:false,ascii_only:false},ecma:2018});nb=r.code.replace(/<\/script/gi,'<\\/script');}
  else if(tag==='style'&&body.trim()){nb=csso.minify(body,{restructure:false}).css;}
 }catch(e){console.error('skip',tag,(attrs||'').trim(),e.message.slice(0,120));nb=body;}
 out.push('<'+tag+attrs+'>'+nb+'</'+tag+'>');last=m.index+all.length;}
out.push(s.slice(last));const res=out.join('');fs.writeFileSync(path.join(dir,'onlinecup.html'),res);
const z=require('zlib');console.log('src',s.length,'out',res.length,'gzip',z.gzipSync(res,{level:9}).length);})();
