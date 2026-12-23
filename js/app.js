const videos=[
{id:"WfGMYdalClU",titulo:"Curta-metragem 1",emoji:"🎞️"},
{id:"w3LXQZFObUM",titulo:"Animação 2",emoji:"🎨"},
{id:"3sWpq81qlDE",titulo:"Animação 3",emoji:"✨"},
{id:"y2LZr9ZVCCY",titulo:"Curta-metragem 4",emoji:"🍿"},
{id:"5KyifKNlY7A",titulo:"Animação 5",emoji:"🌟"}];
const grid=document.getElementById('grid');
function render(q=""){
 const list=videos.filter(v=>v.titulo.toLowerCase().includes(q.toLowerCase()));
 grid.innerHTML=list.map(v=>`<a class="video" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><div class="thumb">${v.emoji}</div><div><strong>${v.titulo}</strong><p>Assistir no YouTube ▶</p></div></a>`).join('');
 document.getElementById('empty').hidden=list.length>0;
}
document.getElementById('search').addEventListener('input',e=>render(e.target.value));
document.getElementById('play').onclick=()=>{document.getElementById('player').innerHTML='<iframe src="https://www.youtube.com/embed/1P2-fb8PWx8" title="Para Sempre - Animação 2D" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>'};
render();
