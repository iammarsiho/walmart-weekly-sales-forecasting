const D=[["E1 Ridge tanpa lag",416847,"R"],["E2 Ridge + lag",58501,"R"],["E3 Ridge alpha 10",58074,"R"],["E4 MLP dasar",52914,"M"],["E5 MLP besar",48759,"M"],["E6 MLP Tanh",47894,"M"],["E7 RMSprop",58431,"M"],["E8 LR 0,0005",54601,"M"],["E9 Dropout 0,2",67604,"M"],["E10 LSTM",45066,"S"],["E11 GRU",39590,"S"]];
const c=document.getElementById("chart");
function draw(f){c.innerHTML=D.filter(d=>f==="all"||d[2]===f).map(d=>`<div class="row${d[1]===39590?" best":""}"><span>${d[0]}</span><span><i style="width:${Math.min(100,d[1]/700)}%"></i></span><span>${d[1].toLocaleString("id-ID")}</span></div>`).join("")}
document.querySelectorAll("button").forEach(b=>b.onclick=()=>{document.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));draw(b.dataset.f)});
draw("all");
