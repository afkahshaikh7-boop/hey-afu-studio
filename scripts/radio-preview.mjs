import { spawnSync } from 'node:child_process';
import { realpathSync, statSync, existsSync } from 'node:fs';
import { resolve, extname } from 'node:path';
const [audioArg, artArg, outArg] = process.argv.slice(2);
if (!audioArg || !artArg || !outArg) throw new Error('Usage: node scripts/radio-preview.mjs audio.wav art.png preview.mp4');
function input(path, extensions) {
  const p = realpathSync(path);
  if (!statSync(p).isFile() || !extensions.includes(extname(p).toLowerCase())) throw new Error('Unsupported local input');
  return p;
}
const audio = input(audioArg, ['.wav','.mp3','.flac','.m4a']);
const art = input(artArg, ['.png','.jpg','.jpeg']);
const out = resolve(outArg);
if (extname(out) !== '.mp4' || existsSync(out)) throw new Error('Choose a new local MP4 output');
function run(cmd,args) {
  const r=spawnSync(cmd,args,{encoding:'utf8',timeout:180000,maxBuffer:4*1024*1024});
  if(r.error || r.status!==0) throw new Error(`${cmd} failed: ${r.error?.message || r.stderr?.slice(-1200)}`);
  return r.stdout;
}
const graph='[0:v]scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,setsar=1[bg];[1:a]showwaves=s=1000x90:mode=line:rate=24:colors=0x79d8c7,format=rgba,colorkey=black:0.12:0.1[w];[bg][w]overlay=140:578:shortest=1[v]';
run('ffmpeg',['-hide_banner','-loglevel','error','-n','-protocol_whitelist','file,pipe','-loop','1','-framerate','24','-i',art,'-protocol_whitelist','file,pipe','-i',audio,'-filter_complex',graph,'-map','[v]','-map','1:a:0','-t','60','-shortest','-c:v','libx264','-preset','veryfast','-threads','2','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out]);
const report=JSON.parse(run('ffprobe',['-v','error','-show_entries','format=duration,size:stream=codec_type,codec_name,width,height,sample_rate','-of','json',out]));
if(!report.streams.some(s=>s.codec_type==='audio') || !report.streams.some(s=>s.codec_type==='video') || !(Number(report.format.duration)>0)) throw new Error('Invalid preview');
run('ffmpeg',['-v','error','-i',out,'-f','null','-']);
console.log(JSON.stringify(report,null,2));
