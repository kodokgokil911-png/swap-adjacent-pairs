f=require("fs");d=process.env.MAKEFUN_INPUT_DIR||"/input";
o=process.env.MAKEFUN_OUTPUT_DIR||"/output";n=f.readdirSync(d)[0];f.writeFileSync(o+"/"+n.replace(/in$/,"out"),(""+f.readFileSync(d+"/"+n)).replace(/([^\n])([^\n])/gu,"$2$1"))
