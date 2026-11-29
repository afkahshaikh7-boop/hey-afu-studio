export function summarizePrices(rows){
 if(!Array.isArray(rows)||rows.length<2||rows.length>100000)throw new Error('Invalid dataset size');
 const prices=rows.map(row=>row.close);
 if(prices.some(p=>typeof p!=='number'||!Number.isFinite(p)||p<=0))throw new Error('Invalid price');
 let min=Infinity,max=-Infinity,sum=0;
 for(const p of prices){min=Math.min(min,p);max=Math.max(max,p);sum+=p;}
 return {count:prices.length,min,max,mean:sum/prices.length,first:prices[0],last:prices.at(-1)};
}
