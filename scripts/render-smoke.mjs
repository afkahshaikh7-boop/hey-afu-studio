import {execFileSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const output=join(mkdtempSync(join(tmpdir(),'studio-render-')),'test.mp4');
execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','color=c=navy:s=360x640:r=24:d=3','-vf','drawbox=x=40:y=200:w=280:h=240:color=cyan:t=4','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',output],{timeout:30000});
const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format=duration,size:stream=codec_name,width,height','-of','json',output],{encoding:'utf8',timeout:10000}));
if(info.streams[0]?.codec_name!=='h264'||Number(info.format.duration)!==3)throw new Error('Render validation failed');
console.log(JSON.stringify({output,info}));
