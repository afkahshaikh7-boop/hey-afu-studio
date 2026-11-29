import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const run=promisify(execFile);
export async function renderPreview({seconds=5}={}){
 if(!Number.isInteger(seconds)||seconds<1||seconds>15)throw new Error('Invalid duration');
 const output=join(await mkdtemp(join(tmpdir(),'studio-preview-')),'preview.mp4');
 await run('ffmpeg',['-nostdin','-v','error','-f','lavfi','-i','color=c=navy:s=360x640:r=24:d='+seconds,'-vf','drawbox=x=40:y=200:w=280:h=240:color=cyan:t=4,drawtext=text=HEY AFU STUDIO:fontsize=24:fontcolor=white:x=(w-tw)/2:y=100+20*sin(t*2)','-c:v','libx264','-threads','2','-pix_fmt','yuv420p','-movflags','+faststart',output],{timeout:45000,maxBuffer:1048576});
 const {stdout}=await run('ffprobe',['-v','error','-show_entries','stream=codec_name,width,height:format=duration','-of','json',output],{timeout:10000});
 const info=JSON.parse(stdout);
 if(!info.streams.some(s=>s.codec_name==='h264'&&s.width===360&&s.height===640)||Math.abs(Number(info.format.duration)-seconds)>0.1)throw new Error('Invalid render');
 return {output,info,persisted:false};
}
