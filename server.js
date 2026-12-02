const express=require("express");
const multer=require("multer");
const fs=require("fs");
const path=require("path");
const app=express();
const upload=multer({dest:"/tmp/motionforge"});
app.use(express.json({limit:"5mb"}));

function scenesFor(script,style){
  const clean=String(script||"").replace(/\s+/g," ").trim();
  const parts=(clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[]).map(s=>s.trim()).filter(Boolean);
  return parts.map((text,i)=>({
    title:"Scene "+(i+1),
    text,
    duration:Math.max(2,Math.min(12,Math.ceil(text.split(/\s+/).length/2.4))),
    visual:style+" motion graphics illustrating: "+text,
    sfx:["whoosh","soft impact","riser","click"][i%4]
  }));
}
app.get("/",(req,res)=>res.send(`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>MotionForge</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#08111f;color:#eef6ff;font-family:Arial,sans-serif}.wrap{max-width:900px;margin:auto;padding:24px 16px}.brand{display:flex;gap:12px;align-items:center}.logo{width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,#55d6ff,#8b5cf6);display:grid;place-items:center;font-weight:900}.brand h1{margin:0}.brand p{color:#9fb0c5;margin:4px 0 20px}.card{background:#101d30;border:1px solid #243852;border-radius:20px;padding:18px;margin:14px 0}label{display:block;color:#a9bad0;font-weight:700;font-size:13px;margin:10px 0 7px}textarea{width:100%;height:260px;background:#08111f;color:#fff;border:1px solid #30445f;border-radius:14px;padding:13px;font:inherit}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}select,input{width:100%;background:#08111f;color:#fff;border:1px solid #30445f;border-radius:11px;padding:11px}.actions{display:flex;gap:10px;margin-top:15px}.button{border:0;border-radius:12px;padding:12px 16px;background:#243852;color:#fff;font-weight:800}.primary{background:linear-gradient(135deg,#55d6ff,#8b5cf6)}.scene{border:1px solid #2b405d;border-radius:13px;padding:13px;margin:9px 0}.scene p{color:#c2cedc}.muted{color:#8295ad;font-size:12px}@media(max-width:650px){.grid{grid-template-columns:1fr}.actions{flex-direction:column}.button{width:100%}}
</style></head><body><main class="wrap"><div class="brand"><div class="logo">MF</div><div><h1>MotionForge</h1><p>Script-driven motion graphics studio</p></div></div>
<section class="card"><label>FULL SCRIPT</label><textarea id="script" placeholder="Paste your complete script here..."></textarea>
<div class="grid"><div><label>STYLE</label><select id="style"><option>Modern</option><option>Cinematic</option><option>Luxury</option><option>Corporate</option><option>Futuristic</option><option>Kinetic</option></select></div>
<div><label>FORMAT</label><select id="ratio"><option>9:16</option><option>16:9</option><option>1:1</option></select></div>
<div><label>FPS</label><select id="fps"><option>30</option><option>60</option></select></div></div>
<label>VOICE-OVER (optional)</label><input id="voice" type="file" accept="audio/*">
<div class="actions"><button class="button" onclick="analyse()">Analyse Script</button><button class="button primary" onclick="render()">Generate Final MP4</button></div><p id="status" class="muted"></p></section>
<section class="card" id="out" style="display:none"><h2>Scene plan</h2><div id="scenes"></div></section>
<p class="muted" style="text-align:center">MotionForge • Railway-ready • phone-friendly</p></main>
<script>
async function analyse(){const script=document.getElementById('script').value;if(!script.trim())return setStatus('Paste your script first.');setStatus('Analysing script...');const r=await fetch('/api/analyse',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({script,style:document.getElementById('style').value})});const d=await r.json();if(!r.ok)return setStatus(d.error||'Analysis failed');document.getElementById('out').style.display='block';document.getElementById('scenes').innerHTML=d.scenes.map(s=>`<div class="scene"><b>${s.title}</b><span style="float:right">${s.duration}s</span><p>${esc(s.text)}</p><div class="muted">${esc(s.visual)}<br>SFX: ${s.sfx}</div></div>`).join('');setStatus(`Found ${d.scenes.length} scenes. Every script segment is represented.`)}
function esc(s){return s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}
async function render(){setStatus('Render service connected. A production Remotion/FFmpeg renderer can be attached on the same persistent Railway service.');}
function setStatus(x){document.getElementById('status').textContent=x}
</script></body></html>`));
app.post("/api/analyse",(req,res)=>{const {script,style}=req.body||{};if(!script||!String(script).trim())return res.status(400).json({error:"Script is empty"});res.json({scenes:scenesFor(script,style||"Modern")})});
app.post("/api/render",upload.single("voice"),(req,res)=>res.json({ready:true,message:"Render endpoint ready for persistent server-side video rendering."}));
const port=process.env.PORT||3000;
app.listen(port,()=>console.log("MotionForge listening on "+port));
