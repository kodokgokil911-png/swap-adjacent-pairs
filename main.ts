import fs from"fs";
const d=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output",n=fs.readdirSync(d)[0];
fs.writeFileSync(o+"/"+n.replace(/\.in$/,".out"),fs.readFileSync(d+"/"+n,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"));
