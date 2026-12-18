const products = [
  {
    name:"کود رشد افزا (ROSHD AFZA)",
    brand:"BIORUN (بایوران)",
    volume:"۱ لیتر",
    type:"کود زیستی و محرک رشد گیاه",
    image:"assets/roshd-afza.webp",
    description:"کود رشد افزا محصولی با کاربرد کشاورزی است که با هدف بهبود رشد و افزایش عملکرد گیاهان طراحی شده است. این محصول در بسته‌بندی یک لیتری عرضه می‌شود و برای کمک به تقویت رشد رویشی، بهبود کیفیت محصولات و افزایش عملکرد گیاهان مورد استفاده قرار می‌گیرد.",
    features:[
      "کمک به افزایش رشد رویشی گیاهان",
      "کمک به افزایش وزن محصولات کشاورزی",
      "بهبود اندازه و رنگ میوه‌ها",
      "کمک به افزایش عملکرد محصولات",
      "کمک به بهبود وضعیت رشد گیاهان در شرایط محیطی نامساعد"
    ]
  }
];
const articles = [
  {
    title:"مزایای استفاده از کود رشد افزا بایوران",
    intro:"کود رشد افزا بایوران می‌تواند به‌عنوان یکی از گزینه‌های تقویت رشد گیاهان در برنامه تغذیه محصولات کشاورزی مورد استفاده قرار گیرد.",
    points:[
      ["تقویت رشد گیاه","کمک به بهبود رشد رویشی و افزایش شادابی گیاهان."],
      ["افزایش عملکرد محصول","کمک به بهبود تولید و افزایش وزن محصولات کشاورزی."],
      ["بهبود کیفیت میوه","کمک به افزایش اندازه و بهبود رنگ ظاهری میوه‌ها."],
      ["کمک به مقاومت گیاه","کمک به بهبود شرایط رشد گیاه در مواجهه با تنش‌های محیطی."],
      ["کمک به سلامت گیاه","بهره‌گیری از فناوری زیستی و باکتری‌های مفید برای حمایت از رشد گیاه."],
      ["قابل استفاده در کشاورزی","گزینه‌ای برای بررسی و استفاده در برنامه‌های مدیریت تغذیه محصولات زراعی و باغی."]
    ],
    ending:"رشد بهتر، محصول باکیفیت‌تر و کشاورزی پربازده‌تر؛ با رشد افزا بایوران."
  }
];
const $=id=>document.getElementById(id);
function renderProducts(){
 $("product-grid").innerHTML=products.map(p=>`
  <article class="product-card product-feature-card">
   <div class="product-photo-wrap"><img class="product-photo" src="${p.image}" alt="بطری کود رشد افزا بایوران"><span class="product-badge">محصول آبادگران</span></div>
   <div class="product-info product-feature-info">
    <h3>${p.name}</h3>
    <p class="product-description">${p.description}</p>
    <div class="product-specs">
     <div><span>نام محصول</span><strong>${p.name}</strong></div>
     <div><span>برند</span><strong>${p.brand}</strong></div>
     <div><span>حجم بسته‌بندی</span><strong>${p.volume}</strong></div>
     <div><span>نوع محصول</span><strong>${p.type}</strong></div>
    </div>
    <h4>ویژگی‌های محصول</h4>
    <ul class="feature-list">${p.features.map(x=>`<li>${x}</li>`).join("")}</ul>
   </div>
  </article>`).join("");
}
function renderArticles(){
 $("article-grid").innerHTML=articles.map((a,i)=>`
  <article class="article-card article-feature-card">
   <span class="article-no">۰${i+1} / متن‌های آبادگران</span>
   <h3>${a.title}</h3>
   <p class="article-intro">${a.intro}</p>
   <h4>مهم‌ترین مزایای این محصول:</h4>
   <ol class="article-points">${a.points.map(([t,d])=>`<li><strong>${t}:</strong> ${d}</li>`).join("")}</ol>
   <p class="article-ending">${a.ending}</p>
  </article>`).join("");
}
function setTab(tab){
 document.querySelectorAll(".nav-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 $("fertilizers-panel").classList.toggle("active",tab==="fertilizers");
 $("texts-panel").classList.toggle("active",tab==="texts");
 $("section-title").textContent=tab==="fertilizers"?"کودها":"متن‌های آبادگران";
 $("section-index").innerHTML=tab==="fertilizers"?"A<span>/</span>01":"A<span>/</span>02";
}
document.querySelectorAll(".nav-tab").forEach(b=>b.addEventListener("click",()=>{setTab(b.dataset.tab);document.getElementById("content").scrollIntoView({behavior:"smooth"});}));
renderProducts();renderArticles();
