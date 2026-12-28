s=require("fs");j=s.readdirSync("/input")[0];
s.writeFileSync("/output/"+j.replace(/in$/,"out"),s.readFileSync("/input/"+j,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"))
