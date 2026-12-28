w=require("fs");k=w.readdirSync("/input/")[0];
w.writeFileSync("/output/"+k.replace(/in$/,"out"),(""+w.readFileSync("/input/"+k)).replace(/([^\n])([^\n])/gu,"$2$1"))
