const products = [];
const articles = [];
const $=id=>document.getElementById(id);
function renderProducts(){$("product-grid").innerHTML="";}
function renderArticles(){$("article-grid").innerHTML="";}
function setTab(tab){
 document.querySelectorAll(".nav-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 $("fertilizers-panel").classList.toggle("active",tab==="fertilizers");
 $("texts-panel").classList.toggle("active",tab==="texts");
 $("section-title").textContent=tab==="fertilizers"?"کودها":"متن‌های آبادگران";
 $("section-index").innerHTML=tab==="fertilizers"?"A<span>/</span>01":"A<span>/</span>02";
}
document.querySelectorAll(".nav-tab").forEach(b=>b.addEventListener("click",()=>{setTab(b.dataset.tab);document.getElementById("content").scrollIntoView({behavior:"smooth"});}));
renderProducts();renderArticles();
