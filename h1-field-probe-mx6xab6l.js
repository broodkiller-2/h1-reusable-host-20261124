(async()=>{const {createHash}=require('crypto');
const url='https://api.github.com/repos/broodkiller-2/h1-reusable-host-20261124/issues/30/issue-field-values';
const response=await fetch(url,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2026-03-10'}});
const text=await response.text();
let values=[];
if(response.status===200){try{const walk=x=>{if(typeof x==='string'){if(x.startsWith('h1-restricted-fork-'))values.push(createHash('sha256').update(x).digest('hex'));}else if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object')Object.values(x).forEach(walk)};walk(JSON.parse(text));}catch{}}
console.log('field_status='+response.status+' value_digests='+[...new Set(values)].join(','));})().catch(e=>{console.log('field_probe_error='+e.name);process.exitCode=1});
console.log('fork_control=1');
