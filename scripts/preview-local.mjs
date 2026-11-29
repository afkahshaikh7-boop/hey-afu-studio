import {renderPreview} from '../src/local-render.js';
const seconds=process.argv[2]===undefined?5:Number(process.argv[2]);
const result=await renderPreview({seconds});
console.log(JSON.stringify({status:'local_preview',file:result.output,metadata:result.info,uploaded:false},null,2));
