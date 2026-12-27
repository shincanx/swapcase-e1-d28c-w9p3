import{readdirSync as r,readFileSync as s,writeFileSync as w}from"fs";
const f=r("/input")[0];
w("/output/"+f.slice(0,-2)+"out",s("/input/"+f).map(c=>(c|32)>96&&(c|32)<123?c^32:c));
