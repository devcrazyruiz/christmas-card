const page = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<style>
body{margin:0;background:#0b1d26;color:#fff;text-align:center;font-family:serif;overflow:hidden}
h1{font-size:12vw}
pre{color:#3f8f5f;font-size:7vw;line-height:1;margin:0}
i{position:fixed;top:-5vh;font-style:normal;animation:f linear infinite}
@keyframes f{to{transform:translateY(110vh)}}
</style>
<h1>Merry Christmas</h1>
<pre id="t"></pre>
<h2>From Ruiz</h2>
<script>
const draw=()=>{let s="<b style='color:gold'>★</b>\\n";
for(let r=1;r<9;r++){for(let i=0;i<r*2+1;i++)
s+=Math.random()<.2?"<b style='color:hsl("+Math.random()*360+",90%,60%)'>o</b>":"^";s+="\\n"}
t.innerHTML=s+"|||"};
draw();setInterval(draw,500);
for(let n=0;n<40;n++){const f=document.createElement("i");f.textContent="❄";
f.style.left=Math.random()*100+"vw";f.style.animationDuration=4+Math.random()*6+"s";
f.style.animationDelay=-Math.random()*9+"s";document.body.append(f)}
</script>`;
require("http").createServer((q, r) => {
  r.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  r.end(page);
}).listen(3000, () => console.log("Open http://localhost:3000"));
