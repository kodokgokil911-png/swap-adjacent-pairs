import z from"fs";a=z.readdirSync("/input")[0];
z.writeFileSync("/output/"+a.replace(/in$/,"out"),(""+z.readFileSync("/input/"+a)).replace(/([^\n])([^\n])/gu,"$2$1"))
