q=require("fs");a=process.env.MAKEFUN_INPUT_DIR||"/input";
b=process.env.MAKEFUN_OUTPUT_DIR||"/output";z=q.readdirSync(a)[0];q.writeFileSync(b+"/"+z.replace(/in$/,"out"),(""+q.readFileSync(a+"/"+z)).replace(/([^\n])([^\n])/gu,"$2$1"))
