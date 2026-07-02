const channel='op-jinrai';
async function update(){
 try{
  const r=await fetch('https://kick.com/api/v2/channels/'+channel);
  const d=await r.json();
  document.getElementById('count').textContent=d.livestream.viewer_count;
 }catch(e){console.log(e);}
}
update();setInterval(update,5000);