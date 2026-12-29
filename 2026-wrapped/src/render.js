// Kullanım: node src/render.js            -> tüm videolar ve kapak görselleri
//           node src/render.js kontrol    -> yalnız 5. saniyenin karesi (hızlı kontrol)
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),path=require('path'),fs=require('fs'),{once}=require('events');
// X damgası olan sayfalar (2-6) ve sesin başlama anı (ms): çarpma, damganın oturduğu 3,07. saniyeye denk gelir.
const SES=path.join(__dirname,'..','assets','damga.wav'),SESLI=[1,2,3,4,5],GECIKME=2850;
const OUT=path.join(__dirname,'..','cikti'),FPS=30,DUR=6,N=7;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const check=process.argv[2]==='kontrol';
 const one=async i=>{const pg=await b.newPage({viewport:{width:1080,height:1350}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+path.join(__dirname,'index.html'));
  // fontları ilk kareden önce yükle
  await pg.evaluate(async i=>{await load(i);seek(5);await Promise.all([...document.fonts].map(f=>f.load()))},i);
  const name=`${OUT}/sayfa-${i+1}`;
  await pg.evaluate(()=>seek(5));await pg.screenshot({path:name+'.png'});
  if(!check){const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-i','-','-c:v','libx264','-preset','slow','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',name+'.mp4'],{stdio:['pipe','inherit','inherit']});
   for(let f=0;f<FPS*DUR;f++){await pg.evaluate(t=>seek(t),f/FPS);if(!ff.stdin.write(await pg.screenshot({type:'jpeg',quality:95})))await once(ff.stdin,'drain')}
   ff.stdin.end();const [code]=await once(ff,'close');if(code)throw new Error('ffmpeg '+code);
   // ses kanalı: X'li sayfalarda efekt, diğerlerinde sessizlik (tek videoda birleşebilsin diye)
   const x=SESLI.includes(i);execFileSync('ffmpeg',['-y','-loglevel','error','-i',name+'.mp4',...(x?['-i',SES]:['-f','lavfi','-i','anullsrc=r=48000:cl=mono']),
    '-filter_complex',`[1:a]${x?`adelay=${GECIKME},`:''}apad,atrim=0:${DUR}[a]`,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-ac','2','-movflags','+faststart',name+'-s.mp4']);
   fs.renameSync(name+'-s.mp4',name+'.mp4')}
  if(errs.length)throw new Error(errs.join('\n'));await pg.close()};
 const q=[...Array(N).keys()];await Promise.all([0,1,2,3].map(async()=>{while(q.length)await one(q.shift())}));
 await b.close();
 if(!check){const list=`${OUT}/.liste.txt`;fs.writeFileSync(list,q.concat([...Array(N).keys()]).map(i=>`file 'sayfa-${i+1}.mp4'`).join('\n'));
  execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',list,'-c','copy',`${OUT}/tek-video.mp4`]);fs.unlinkSync(list)}
})().catch(e=>{console.error(e);process.exit(1)});
