import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from"node:fs";
const e=process.env.MAKEFUN_INPUT_DIR||"/input",g=process.env.MAKEFUN_OUTPUT_DIR||"/output",h=a(e)[0],i=b(e+"/"+h,"utf8");
const j=i.split("\n"),k=+j[0],l:string[]=[];
for(let n=1;n<=k;n++){const o=j[n];let p="",q=0;for(let s=1;s<=o.length;s++)if(s==o.length||o[s]!=o[q])p+=s-q+o[q],q=s;l.push(p)}
d(g,{recursive:true});c(g+"/"+h.replace(/\.in$/,".out"),l.join("\n")+"\n");
