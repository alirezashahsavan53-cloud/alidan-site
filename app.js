const products = [
  {
    name:"کود رشد افزا (ROSHD AFZA)",
    brand:"BIORUN (بایوران)",
    volume:"۱ لیتر",
    price:"۶۰۵٬۰۰۰ تومان",
    type:"کود زیستی و محرک رشد گیاه",
    image:"assets/roshd-afza.webp",
    description:"کود رشد افزا محصولی با کاربرد کشاورزی است که با هدف بهبود رشد و افزایش عملکرد گیاهان طراحی شده است. این محصول در بسته‌بندی یک لیتری عرضه می‌شود و برای کمک به تقویت رشد رویشی، بهبود کیفیت محصولات و افزایش عملکرد گیاهان مورد استفاده قرار می‌گیرد.",
    featuresTitle:"ویژگی‌های محصول",
    features:[
      "کمک به افزایش رشد رویشی گیاهان",
      "کمک به افزایش وزن محصولات کشاورزی",
      "بهبود اندازه و رنگ میوه‌ها",
      "کمک به افزایش عملکرد محصولات",
      "کمک به بهبود وضعیت رشد گیاهان در شرایط محیطی نامساعد"
    ]
  },
  {
    name:"کود فسفاته به‌رشد (PHOSPHATE FERTILIZER)",
    brand:"BIORUN (بایوران)",
    volume:"۱ لیتر",
    price:"۶۰۵٬۰۰۰ تومان",
    type:"کود فسفاته",
    image:"assets/phosphate-behroshd.webp",
    description:"کود فسفاته به‌رشد یکی از کودهای تأمین‌کننده عنصر ضروری فسفر برای گیاهان است. فسفر نقش مهمی در توسعه ریشه، انتقال انرژی، گل‌دهی و تشکیل میوه دارد و تأمین مناسب آن به رشد بهتر محصولات کشاورزی کمک می‌کند.",
    featuresTitle:"کاربردهای اصلی",
    features:[
      "کمک به توسعه و تقویت ریشه‌ها",
      "تأمین فسفر موردنیاز گیاه",
      "کمک به رشد اولیه گیاه",
      "حمایت از گل‌دهی و تشکیل میوه",
      "مشارکت در انتقال انرژی در سلول‌های گیاهی"
    ]
  },
  {
    name:"کود اسید هیومیک پودری (HUMIC ACID)",
    brand:"شرکت بایوران (BIORUN)",
    weight:"۱ کیلوگرم",
    packageLabel:"وزن بسته‌بندی",
    featuresTitle:"کاربردهای اصلی",
    price:"۱٬۷۰۰٬۰۰۰ تومان",
    type:"کود اسید هیومیک",
    image:"assets/micro-humic.webp",
    description:"اسید هیومیک پودری محصولی هیومیکی برای بهبود شرایط خاک و کمک به رشد ریشه و جذب بهتر عناصر غذایی است که در برنامه تغذیه گیاهان مورد استفاده قرار می‌گیرد.",
    features:[
      "کمک به بهبود ساختار خاک",
      "کمک به توسعه سیستم ریشه‌ای",
      "افزایش دسترسی گیاه به عناصر غذایی",
      "کمک به جذب ریزمغذی‌ها",
      "حمایت از رشد و شادابی گیاه",
      "کمک به بهبود فعالیت زیستی خاک"
    ]
  }
  ,
  {
    name:"کود قارچ‌کش بیولوژیک بایوگارد (BIOGUARD)",
    brand:"BIORUN (بایوران)",
    weight:"۱ کیلوگرم",
    packageLabel:"وزن بسته‌بندی",
    price:"۲٬۵۰۰٬۰۰۰ تومان",
    type:"کود و قارچ‌کش بیولوژیک",
    image:"assets/bioguard.webp",
    description:"بایوگارد یک محصول زیستی با ترکیبی از میکروارگانیسم‌های مفید است که با هدف کمک به سلامت ریشه، بهبود رشد گیاه و مدیریت بیماری‌های قارچی خاکزاد تولید شده است.",
    featuresTitle:"کاربردهای اصلی",
    features:[
      "کمک به کنترل بیماری‌های قارچی خاکزاد",
      "کمک به پیشگیری از پوسیدگی ریشه و طوقه",
      "تقویت سیستم ریشه‌ای گیاه",
      "بهبود جوانه‌زنی و استقرار گیاه",
      "کمک به جذب بهتر عناصر غذایی",
      "قابل استفاده در محصولات باغی، زراعی و گلخانه‌ای"
    ],
    extraDetailsTitle:"ترکیبات معرفی‌شده",
    extraDetails:[
      "قارچ Trichoderma harzianum",
      "باکتری Bacillus velezensis",
      "هیومات پتاسیم و عصاره جلبک دریایی"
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
  },
  {
    title:"مزایای استفاده از کود فسفاته به‌رشد",
    intro:"فسفر یکی از عناصر غذایی اصلی و ضروری برای گیاهان است که در بسیاری از فرایندهای حیاتی گیاه نقش دارد. استفاده صحیح از کودهای فسفاته می‌تواند به بهبود رشد، توسعه ریشه و افزایش کیفیت و عملکرد محصولات کشاورزی کمک کند.",
    points:[
      ["تقویت ریشه‌زایی","کمک به توسعه سیستم ریشه‌ای و استقرار بهتر گیاه در خاک."],
      ["بهبود رشد اولیه","کمک به رشد مناسب گیاه در مراحل ابتدایی توسعه."],
      ["کمک به گل‌دهی","تأمین فسفر موردنیاز برای فرایندهای مرتبط با تولیدمثل گیاه."],
      ["بهبود تشکیل میوه","مشارکت در فرایندهای رشد و توسعه محصول."],
      ["افزایش انتقال انرژی","نقش مهم فسفر در تولید و انتقال انرژی در سلول‌های گیاهی."],
      ["کمک به افزایش عملکرد","تأمین یکی از عناصر اصلی موردنیاز برای رشد و تولید محصول."],
      ["تکمیل برنامه تغذیه گیاه","قابل استفاده در برنامه کوددهی محصولات زراعی، باغی و گلخانه‌ای متناسب با نیاز گیاه."]
    ],
    ending:"فسفر کافی، ریشه‌های قوی‌تر و زمینه‌ای مناسب برای رشد و باردهی بهتر گیاهان."
  },
  {
    title:"مزایای استفاده از کود اسید هیومیک پودری بایوران",
    intro:"اسید هیومیک با ویژگی‌های مواد هیومیکی، می‌تواند به بهبود شرایط خاک، توسعه ریشه و استفاده مؤثرتر گیاه از عناصر غذایی کمک کند.",
    points:[
      ["تقویت ریشه‌زایی","کمک به توسعه بهتر ریشه‌ها و گسترش سیستم ریشه‌ای."],
      ["بهبود جذب عناصر غذایی","کمک به افزایش دسترسی گیاه به مواد غذایی موردنیاز."],
      ["کمک به جذب ریزمغذی‌ها","کمک به فراهمی و جذب بهتر برخی عناصر غذایی در محیط ریشه."],
      ["بهبود کیفیت خاک","کمک به بهبود ویژگی‌های فیزیکی و شیمیایی خاک."],
      ["افزایش فعالیت زیستی خاک","حمایت از شرایط مناسب برای فعالیت میکروارگانیسم‌های مفید."],
      ["افزایش شادابی گیاه","کمک به رشد متعادل و بهبود وضعیت عمومی گیاه."],
      ["افزایش بهره‌وری تغذیه","کمک به استفاده مؤثرتر گیاه از عناصر غذایی."],
      ["کاربرد گسترده","قابل استفاده در برنامه تغذیه محصولات باغی، زراعی و گلخانه‌ای، طبق دستور مصرف."]
    ],
    ending:"اسید هیومیک بایوران؛ بهبود شرایط خاک، حمایت از ریشه و کمک به جذب بهتر عناصر غذایی."
  }
  ,
  {
    title:"مزایای استفاده از کود بایوگارد بایوران",
    intro:"بایوگارد با بهره‌گیری از دو میکروارگانیسم مفید، یعنی تریکودرما و باسیلوس، به حفظ سلامت محیط ریشه و بهبود شرایط رشد گیاه کمک می‌کند.",
    points:[
      ["محافظت زیستی از ریشه","کمک به مدیریت عوامل بیماری‌زای قارچی موجود در خاک."],
      ["جلوگیری از پوسیدگی ریشه و طوقه","کمک به پیشگیری و مدیریت بیماری‌های خاکزاد."],
      ["تقویت ریشه‌زایی","کمک به توسعه و گسترش سیستم ریشه‌ای گیاه."],
      ["افزایش جوانه‌زنی","کمک به بهبود جوانه‌زنی بذر و افزایش استقرار گیاه."],
      ["بهبود جذب عناصر غذایی","کمک به افزایش دسترسی و جذب مواد غذایی موردنیاز گیاه."],
      ["افزایش مقاومت گیاه","کمک به تحمل بهتر تنش‌هایی مانند خشکی، شوری و تغییرات دمایی."],
      ["بهبود رشد و عملکرد","کمک به رشد سالم‌تر و افزایش ظرفیت تولید محصول."],
      ["کاهش وابستگی به قارچ‌کش‌های شیمیایی","کمک به مدیریت تلفیقی بیماری‌های گیاهی و تولید محصول سالم‌تر."]
    ],
    ending:"بایوگارد؛ محافظت زیستی از ریشه، سلامت بیشتر گیاه و رشد بهتر محصولات کشاورزی."
  }
];
const $=id=>document.getElementById(id);
function renderProducts(){
 $("product-grid").innerHTML=products.map(p=>`
  <article class="product-card product-feature-card">
   <div class="product-photo-wrap"><img class="product-photo" src="${p.image}" alt="${p.name}"><span class="product-badge">محصول آبادگران</span></div>
   <div class="product-info product-feature-info">
    <h3>${p.name}</h3>
    <p class="product-description">${p.description}</p>
    <div class="product-specs">
     <div><span>نام محصول</span><strong>${p.name}</strong></div>
     <div><span>برند</span><strong>${p.brand}</strong></div>
     <div><span>${p.packageLabel||"حجم بسته‌بندی"}</span><strong>${p.volume||p.weight}</strong></div>
     <div><span>نوع محصول</span><strong>${p.type}</strong></div>
     <div class="product-price"><span>قیمت محصول</span><strong>${p.price}</strong></div>
    </div>
    <h4>${p.featuresTitle||"ویژگی‌های محصول"}</h4>
    <ul class="feature-list">${p.features.map(x=>`<li>${x}</li>`).join("")}</ul>
    ${p.extraDetails?`<h4>${p.extraDetailsTitle||"جزئیات بیشتر"}</h4><ul class="feature-list">${p.extraDetails.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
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
 const home=tab==="home";
 document.body.classList.toggle("focused-view",!home);
 document.body.classList.toggle("home-view",home);
 document.querySelectorAll(".nav-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 $("fertilizers-panel").classList.toggle("active",tab==="fertilizers");
 $("texts-panel").classList.toggle("active",tab==="texts");
 $("content").style.display=home?"none":"";
 $("contact").style.display=home?"none":"";
 $("section-title").textContent=tab==="fertilizers"?"کودها":"مطالب آبادگران";
 if(home) $("site-search").value="";
 filterContent(home?"":$("site-search").value);
}
function filterContent(query){
 const q=query.trim().toLocaleLowerCase("fa");
 document.querySelectorAll("#product-grid .product-card").forEach(card=>{
   card.hidden=!!q&&!card.textContent.toLocaleLowerCase("fa").includes(q);
 });
 document.querySelectorAll("#article-grid .article-card").forEach(card=>{
   card.hidden=!!q&&!card.textContent.toLocaleLowerCase("fa").includes(q);
 });
}
document.querySelectorAll(".nav-tab").forEach(b=>b.addEventListener("click",()=>{
 setTab(b.dataset.tab);
 window.scrollTo({top:0,behavior:"smooth"});
}));
$("site-search").addEventListener("input",e=>{
 const query=e.target.value;
 if(query.trim()){
   if(!document.body.classList.contains("focused-view")) setTab("fertilizers");
   filterContent(query);
   const productMatches=[...document.querySelectorAll("#product-grid .product-card")].some(x=>!x.hidden);
   const articleMatches=[...document.querySelectorAll("#article-grid .article-card")].some(x=>!x.hidden);
   $("fertilizers-panel").classList.toggle("active",productMatches||!articleMatches);
   $("texts-panel").classList.toggle("active",articleMatches);
   $("section-title").textContent=productMatches&&articleMatches?"نتایج جست‌وجو":productMatches?"نتایج در کودها":"نتایج در مطالب";
 }else if(document.body.classList.contains("focused-view")){
   filterContent("");
 }
});
renderProducts();renderArticles();
setTab("home");

