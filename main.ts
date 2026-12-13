const f=require('fs'),{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0];
f.mkdirSync(o,{recursive:true});
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',f.readFileSync(i+'/'+n,'utf8').replace(/^[^\n]*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c));
