h=require("fs");p=h.readdirSync("/input")[0];
h.writeFileSync("/output/"+p.replace(/in$/,"out"),h.readFileSync("/input/"+p,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"))
