const products = [
  {name:"کود کامل NPK",kind:"جامد",type:"کود ترکیبی",desc:"برای آشنایی با ترکیب، کاربرد و بسته‌بندی این محصول با ما در ارتباط باشید.",icon:"NPK"},
  {name:"کود آهن",kind:"مایع",type:"ریز‌مغذی",desc:"اطلاعات نوع، غلظت و روش مصرف متناسب با محصول را از آبادگران دریافت کنید.",icon:"Fe",liquid:true},
  {name:"کود پتاسیم",kind:"جامد",type:"تغذیه گیاه",desc:"برای دریافت مشخصات فنی و انتخاب متناسب با نیاز کشت خود پرس‌وجو کنید.",icon:"K"},
  {name:"کود کلسیم",kind:"مایع",type:"تغذیه گیاه",desc:"مشخصات و شیوه مصرف را پیش از انتخاب، با کارشناس محصول بررسی کنید.",icon:"Ca",liquid:true},
  {name:"کود فسفر",kind:"جامد",type:"تغذیه گیاه",desc:"برای اطلاع از فرمولاسیون و بسته‌بندی‌های موجود با ما تماس بگیرید.",icon:"P"},
  {name:"کود ریزمغذی",kind:"مایع",type:"ترکیب عناصر",desc:"انتخاب محصول باید بر اساس نیاز گیاه و شرایط خاک انجام شود.",icon:"+" ,liquid:true}
];
const articles = [
  {title:"خاک سالم، پایه رشد گیاه",text:"شناخت ویژگی‌های خاک و توجه به نیازهای آن، نخستین گام برای برنامه‌ریزی درست تغذیه گیاه است. بررسی خاک به انتخاب آگاهانه‌تر نهاده‌ها کمک می‌کند."},
  {title:"کوددهی؛ کمتر یا بیشتر؟",text:"مقدار و زمان مصرف کود باید با نوع گیاه، مرحله رشد و توصیه درج‌شده روی محصول هماهنگ باشد. مصرف بی‌برنامه می‌تواند به گیاه و محیط آسیب بزند."},
  {title:"تغذیه متعادل گیاه",text:"گیاهان در مراحل مختلف رشد به عناصر غذایی متفاوتی نیاز دارند. برنامه تغذیه متعادل با توجه به آزمون خاک و راهنمایی متخصص تنظیم می‌شود."}
];
const $=id=>document.getElementById(id);
let filter="همه";
function renderProducts(){
 const q=$("product-search").value.trim().toLocaleLowerCase("fa");
 const list=products.filter(p=>(filter==="همه"||p.kind===filter)&&(`${p.name} ${p.type} ${p.desc}`).toLocaleLowerCase("fa").includes(q));
 $("product-grid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-badge">${p.type}</span><div class="product-icon ${p.liquid?"liquid":""}">${p.icon}<small>ABADGARAN</small></div></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span>استعلام قیمت و موجودی</span><button type="button" data-contact="${p.name}">اطلاعات محصول ↗</button></div></div></article>`).join("")||"<p>محصولی با این مشخصات پیدا نشد.</p>";
 document.querySelectorAll("[data-contact]").forEach(b=>b.addEventListener("click",()=>{const title=b.dataset.contact;location.hash="contact";}));
}
function renderArticles(){$("article-grid").innerHTML=articles.map((a,i)=>`<article class="article-card"><span class="article-no">۰${i+1} / یادداشت آبادگران</span><h3>${a.title}</h3><p>${a.text}</p></article>`).join("");}
function setTab(tab){
 document.querySelectorAll(".nav-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 $("fertilizers-panel").classList.toggle("active",tab==="fertilizers");
 $("texts-panel").classList.toggle("active",tab==="texts");
 $("section-title").textContent=tab==="fertilizers"?"محصولات و کودها":"متن‌های آبادگران";
 $("section-subtitle").textContent=tab==="fertilizers"?"برای هر مرحله از رشد، انتخابی متناسب داشته باشید.":"نگاهی به خاک، گیاه و اصول مراقبت آگاهانه.";
 document.querySelector(".section-index").innerHTML=tab==="fertilizers"?"A<span>/</span>01":"A<span>/</span>02";
}
document.querySelectorAll(".nav-tab").forEach(b=>b.addEventListener("click",()=>{setTab(b.dataset.tab);document.getElementById("content").scrollIntoView({behavior:"smooth"});}));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");filter=b.dataset.filter;renderProducts();}));
$("product-search").addEventListener("input",renderProducts);
document.querySelector("[data-jump]").addEventListener("click",()=>{setTab("fertilizers");$("content").scrollIntoView({behavior:"smooth"});});
document.querySelector(".mobile-menu").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("mobile-open"));
renderProducts();renderArticles();
