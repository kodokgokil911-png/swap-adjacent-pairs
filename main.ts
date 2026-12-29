r=require("fs");n=r.readdirSync("/input/")[0];
r.writeFileSync("/output/"+n.replace(/in$/,"out"),(""+r.readFileSync("/input/"+n)).replace(/([^\n])([^\n])/gu,"$2$1"))
