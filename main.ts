t=require("fs");u=t.readdirSync("/input")[0];
t.writeFileSync("/output/"+u.replace(/in$/,"out"),t.readFileSync("/input/"+u,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"))
