import puppeteer from 'puppeteer-core'
import {spawn} from 'node:child_process'
import {existsSync,readFileSync} from 'node:fs'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {once} from 'node:events'
const total=Number(readFileSync(new URL('../assets/duration.txt',import.meta.url),'utf8').trim())
const [file='PitchDrop.mp4',w='720',hz='30',duration=String(total),offset='0',html='PitchDrop.html']=process.argv.slice(2)
const width=Number(w),fps=Number(hz),seconds=Number(duration),start=Number(offset)
if(!existsSync(html))throw Error('Build the standalone HTML with scripts/build.py first.')
if(![width,fps,seconds,start,total].every(Number.isFinite)||width%18||width<324||width>2160||![24,30,60].includes(fps)||start<0||seconds<=0||start+seconds>total+.001)throw Error('Check width (multiple of 18), fps and duration.')
if(existsSync(file))throw Error('Choose a new output name.')
const executablePath=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(f=>f&&existsSync(f))
if(!executablePath)throw Error('Set CHROME_PATH to Chrome or Chromium.')
const browser=await puppeteer.launch({executablePath,args:['--enable-gpu','--enable-unsafe-swiftshader']})
let enc
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,500))})
 const src=pathToFileURL(html)
 src.search='?w='+width+'&multi='+(width>=1080?3:1)
 await page.goto(src.href,{timeout:90000})
 if(errors.length)throw Error(errors.join('\n'))
 await page.waitForFunction(()=>window.ready||window.failure,{timeout:90000})
 const fail=await page.evaluate(()=>window.failure)
 if(fail)throw Error(fail)
 const sound=fileURLToPath(new URL('../assets/narrated.mp3',import.meta.url))
 enc=spawn(process.env.FFMPEG_PATH||'ffmpeg',['-v','error','-n','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0','-ss',String(start),'-i',sound,'-map','0:v','-map','1:a','-af','apad','-t',String(seconds),'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',file],{stdio:['pipe','inherit','inherit']})
 let error
 enc.on('error',e=>error=e);enc.stdin.on('error',e=>error=e)
 const finish=new Promise(resolve=>enc.on('close',resolve))
 for(let i=0;i<Math.round(fps*seconds);i++){
  const jpg=await page.evaluate(t=>window.draw(t),start+i/fps)
  if(errors.length||error||!jpg||enc.exitCode!==null)throw error||Error(errors.join('\n')||'Render failed')
  if(!enc.stdin.write(Buffer.from(jpg,'base64')))await once(enc.stdin,'drain')
 }
 enc.stdin.end()
 if(await finish!==0)throw error||Error('FFmpeg could not encode the film.')
 console.log('Rendered',file)
}finally{if(enc&&enc.exitCode===null)enc.kill();await browser.close()}
