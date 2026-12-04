/*
  مدیریت پرامپت‌ها:
  برای انتشار پرامپت جدید، یک شیء تازه به ابتدای آرایه اضافه کن.
  category باید یکی از این‌ها باشد: "نوشتن"، "تصویرسازی"، "ویدئو"، "بازاریابی"، "برنامه‌نویسی"
*/
window.ALIDAN_PROMPTS = [
  {
    id: 1,
    title: "سناریوی تبلیغاتی سینمایی",
    category: "بازاریابی",
    description: "نوشتن متن تبلیغاتی حرفه‌ای با شروع قدرتمند، روایت احساسی و پایان ماندگار.",
    symbol: "✦",
    prompt: "نقش یک نویسنده ارشد تبلیغات و مدیر خلاقیت را بر عهده بگیر. برای [نام محصول یا برند] یک سناریوی تبلیغاتی حرفه‌ای بنویس که مخاطب هدف آن [مخاطب] است. هدف اصلی [هدف کمپین] است.\\n\\nمتن باید با یک قلاب بسیار قوی آغاز شود، کنجکاوی مخاطب را حفظ کند، مزیت واقعی محصول را طبیعی و متقاعدکننده نشان دهد و با یک پایان ماندگار تمام شود.\\n\\nاز کلیشه‌ها، شعارهای تکراری و اغراق بی‌پشتوانه دوری کن. لحن باید لوکس، روان، انسانی و مناسب یک برند حرفه‌ای باشد. فقط متن نهایی را ارائه بده."
  },
  {
    id: 2,
    title: "تبدیل ایده به محتوای حرفه‌ای",
    category: "نوشتن",
    description: "توسعه یک فکر خام به محتوایی منسجم، دقیق و متناسب با مخاطب.",
    symbol: "✳",
    prompt: "به‌عنوان یک استراتژیست محتوا و نویسنده خلاق عمل کن. ایده من: [ایده را بنویس].\\n\\nابتدا هدف و پیام اصلی ایده را تشخیص بده. سپس آن را به محتوایی حرفه‌ای، منسجم و متناسب با مخاطب [مخاطب هدف] تبدیل کن. لحن موردنظر [لحن] و قالب خروجی [قالب محتوا] است.\\n\\nاگر اطلاعات ضروری کم است فقط سؤال‌های لازم را بپرس؛ از پرسش‌های اضافی خودداری کن. خروجی نهایی باید طبیعی، دقیق و آماده استفاده باشد."
  },
  {
    id: 3,
    title: "تصویر تبلیغاتی محصول",
    category: "تصویرسازی",
    description: "ساخت پرامپت دقیق برای تصویر تبلیغاتی لوکس و چشم‌نواز.",
    symbol: "◈",
    prompt: "Create a premium commercial product photograph of [PRODUCT]. Art direction: [VISUAL STYLE]. Composition: clear hero subject, intentional negative space, refined background, elegant lighting, realistic material details, controlled reflections, sophisticated color palette. Camera: professional product photography, crisp focus on the product, natural depth of field. The result should look like a high-end international advertising campaign. No extra text, no watermark, no distorted objects."
  },
  {
    id: 4,
    title: "ویدئوی معرفی برند",
    category: "ویدئو",
    description: "پرامپت ساخت ویدئوی برند با هویت بصری منسجم و حس سینمایی.",
    symbol: "▷",
    prompt: "Create a cinematic brand introduction video for [BRAND]. Core message: [MESSAGE]. Target audience: [AUDIENCE]. Visual identity: [COLORS AND STYLE]. Begin with a visually arresting opening, build a coherent visual story, reveal the product or brand naturally, and end with a memorable brand moment. Use elegant camera movement, carefully controlled lighting, realistic details, smooth transitions, and consistent art direction. Avoid generic stock-video aesthetics and random visual changes."
  },
  {
    id: 5,
    title: "ایده‌پردازی برای شبکه‌های اجتماعی",
    category: "بازاریابی",
    description: "پیشنهاد ایده‌های متمایز و قابل اجرا برای محتوای شبکه‌های اجتماعی.",
    symbol: "◎",
    prompt: "در نقش مدیر خلاقیت شبکه‌های اجتماعی عمل کن. برای کسب‌وکار [نوع کسب‌وکار] با مخاطب [مخاطب هدف]، ۱۵ ایده محتوایی تازه و قابل اجرا پیشنهاد بده. هدف: [افزایش آگاهی از برند / تعامل / فروش].\\n\\nبرای هر ایده عنوان جذاب، زاویه خلاقانه، پیام اصلی و دلیل مناسب‌بودن آن برای مخاطب را بنویس. ایده‌ها تکراری و کلیشه‌ای نباشند و با امکانات واقعی یک تولیدکننده محتوا قابل اجرا باشند."
  },
  {
    id: 6,
    title: "ساختار و طراحی وب‌سایت",
    category: "برنامه‌نویسی",
    description: "تبدیل نیازمندی‌های یک وب‌سایت به نقشه طراحی و پیاده‌سازی روشن.",
    symbol: "⌘",
    prompt: "به‌عنوان طراح ارشد تجربه کاربری و توسعه‌دهنده وب عمل کن. برای پروژه [شرح پروژه] یک نقشه کامل طراحی و پیاده‌سازی تهیه کن. مخاطبان [مخاطب] هستند و هدف اصلی سایت [هدف] است.\\n\\nساختار صفحات، مسیرهای کاربر، اجزای رابط، رفتار واکنش‌گرا، دسترس‌پذیری و نیازهای فنی را مشخص کن. طراحی باید منسجم، سریع، قابل استفاده و از نظر بصری حرفه‌ای باشد. فرضیات را شفاف بیان کن و از افزودن قابلیت‌های غیرضروری خودداری کن."
  }
];
