import {execFileSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const output=join(mkdtempSync(join(tmpdir(),'studio-composition-')),'test.mp4');
execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','color=c=navy:s=360x640:r=24:d=5','-f','lavfi','-i','sine=frequency=440:duration=5','-vf',"drawbox=x=40:y=200:w=280:h=240:color=cyan:t=4,drawtext=text='HEY AFU STUDIO':fontsize=24:fontcolor=white:x=(w-tw)/2:y=100+20*sin(t*2)",'-af','volume=0.08,afade=t=in:d=1,afade=t=out:st=4:d=1','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',output],{timeout:30000});
const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=codec_name,width,height:format=duration,size','-of','json',output],{encoding:'utf8',timeout:10000}));
if(!info.streams.some(s=>s.codec_name==='h264'&&s.width===360&&s.height===640)||!info.streams.some(s=>s.codec_name==='aac')||Math.abs(Number(info.format.duration)-5)>0.1)throw new Error('Composition validation failed');
console.log(JSON.stringify(info));
