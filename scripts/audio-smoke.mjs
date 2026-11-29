import {execFileSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const output=join(mkdtempSync(join(tmpdir(),'studio-audio-')),'test.mp3');
execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:duration=5:sample_rate=44100','-af','volume=0.12,afade=t=in:d=1,afade=t=out:st=4:d=1','-c:a','libmp3lame',output],{timeout:30000});
const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format=duration,size:stream=codec_name,sample_rate','-of','json',output],{encoding:'utf8',timeout:10000}));
if(info.streams[0]?.codec_name!=='mp3'||Math.abs(Number(info.format.duration)-5)>0.1)throw new Error('Audio validation failed');
console.log(JSON.stringify(info));
