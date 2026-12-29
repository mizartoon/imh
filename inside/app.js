const $=q=>document.querySelector(q), fa=n=>n.toLocaleString('fa-IR'), icon=(n='arrow',rev='')=>'<svg aria-hidden="true" class="'+rev+'"><use href="#'+n+'"/></svg>';
const programs=[
['بارتندینگ','مقدماتی تا متوسطه','shaker','با ابزارهای بار، اندازه‌گیری مواد، شیوه‌های شیک کردن و سرو نوشیدنی آشنا شوید.',[['بارتندینگ مقدماتی تا متوسطه','بارتندینگ-مقدماتی-تا-متوسطه']]],
['میکسولوژی','پیشرفته','mix','ترکیب طعم‌ها را از پایه سیروپ و عصاره تا طراحی یک نوشیدنی بررسی کنید.',[['میکسولوژی پیشرفته','میکسولوژی-پیشرفته'],['سیروپ‌سازی و میکسچرها','سیروپ-سازی-و-میکسچرها'],['تخمیر، تقطیر و پروبیوتیک','تخمیر-تقطیر-پروبیوتیک']]],
['گارنیش','مقدماتی و پیشرفته','slice','از برش میوه تا انتخاب عطری که با اولین جرعه همراه می‌شود، جزییات سرو را تمرین کنید.',[['گارنیش ۱ مقدماتی','گارنیش-۱-مقدماتی'],['گارنیش ۲ پیشرفته','گارنیش-۲-پیشرفته']]],
['فلیر بارتندینگ','مقدماتی و پیشرفته','flair','کنترل بطری و شیکر را تمرین کنید و حرکت‌های نمایشی را به اجرای پشت بار اضافه کنید.',[['فلیر مقدماتی','فلیر-بارتندینگ-مقدماتی'],['فلیر پیشرفته','فلیر-بارتندینگ-پیشرفته']]]];
const people=[[6,'سینا شریف','مؤسس و مدرس میکسولوژی'],[4,'سپهر هاشمی','مدرس بارتندینگ'],[2,'سپیده اسدی','مدرس گارنیش'],[5,'میلاد اکبری','مدرس بارتندینگ'],[3,'پویا شیروانی','مدرس فلیر و حرکات نمایشی']];
const places=[['اصفهان','آموزشگاه پیمونه'],['تهران','سورس آکادمی'],['شیراز','آموزشگاه بن کافی'],['یزد','چارسوق پارس'],['کرمان','کافه‌آموز'],['گیلان','مجموعه ۲۱ پلاس'],['مازندران','قهوه‌گستر دانو'],['گلستان','مجموعه اردیا']];

const stories=[
['طعم کولا از کجا می‌آید؟','نقش پوست مرکبات، ادویه و شکر در ساخت یک کولای دست‌ساز',[
'در کولای دست‌ساز، هر گروه از مواد روی بخش متفاوتی از نوشیدنی اثر می‌گذارد. برای پیدا کردن طعم دلخواه، هر بار فقط یکی از این بخش‌ها را تغییر دهید.',
'عطر اولیه را از پوست تازه پرتقال و لیمو بگیرید. قسمت رنگی پوست را جدا کنید، چون بخش سفید زیر آن می‌تواند نوشیدنی را تلخ کند.',
'دارچین و جوز هندی به عطر مرکبات گرما می‌دهند. عطر تخم گشنیز هم به مرکبات نزدیک است. ترکیب را پیش از اضافه کردن شیرینی بچشید.',
'شکر سفید بیشتر روی شیرینی اثر می‌گذارد. شکر قهوه‌ای و کاراملی به نوشیدنی طعم پخته‌تری می‌دهند. برای مقایسه، به دو لیوان با مقدار یکسان عصاره، دو نوع شکر متفاوت اضافه کنید و هر دو را با آب گازدار بچشید.'
]],
['هفت روش برای شفاف‌سازی نوشیدنی','از فیلتر کاغذی تا شفاف‌سازی با شیر، هر روش چه چیزی را جدا می‌کند؟',[
'شفاف‌سازی یعنی جدا کردن ذراتی که مایع را کدر می‌کنند. برای انتخاب روش، اول ببینید قرار است چه چیزی از نوشیدنی جدا شود.',
'۱. در میلک‌واشینگ، اسید نوشیدنی پروتیین شیر را منعقد می‌کند. لخته‌ها بخشی از ذرات معلق را هنگام صاف کردن با خود می‌گیرند.',
'۲. در روش آگار، مایع به ژل تبدیل می‌شود. با شکستن و صاف کردن ژل، بخشی از ذرات در شبکه آن می‌ماند.',
'۳. در آب‌میوه‌های غنی از پکتین، آنزیم پکتیناز به شکستن پکتین کمک می‌کند و صاف کردن مایع آسان‌تر می‌شود.',
'۴. سانتریفیوژ با چرخش سریع، اجزای مایع را بر اساس تفاوت چگالی جدا می‌کند.',
'۵. فیلتر کاغذی ذرات درشت‌تر از منافذش را نگه می‌دارد. فشار دادن فیلتر ممکن است دوباره مایع را کدر کند.',
'۶. در روش ژلاتین، مایع ژل‌شده را منجمد می‌کنند و می‌گذارند روی صافی در یخچال آرام باز شود. شبکه ژل بخشی از ذرات را نگه می‌دارد.',
'۷. در فیلترسازی ترکیبی، ابتدا صافی درشت و سپس فیلتر ریز به کار می‌رود تا فیلتر دوم دیرتر مسدود شود.'
]],
['پنج اصل بارتندینگ از نگاه سینا شریف','چیزهایی که یک بارتندر فراتر از ساختن نوشیدنی یاد می‌گیرد',[
'۱. برای بازخورد جا بگذارید. اگر مهمان از طعم نوشیدنی راضی نیست، اول گوش کنید و بعد سراغ تغییر دستور بروید.',
'۲. فقط برای کسب‌وکار کار نکنید. تمرین، مطالعه و ثبت تجربه‌ها سرمایه حرفه‌ای خودتان است.',
'۳. تجربه را منتقل کنید. اگر روشی برای سرو سریع‌تر پیدا کرده‌اید، آن را با همکارتان تمرین کنید.',
'۴. از سلامتتان مراقبت کنید. پیش از شروع شیفت، برای آب خوردن، غذا و استراحت برنامه داشته باشید.',
'۵. نظم پشت بار را به بیرون آن ببرید. همان دقتی که برای اندازه‌گیری مواد دارید، در مدیریت زمان و ارتباط با دیگران هم به کار می‌آید.'
]]];

const faq="<details open><summary>برای شروع باید تجربه کار در کافه داشته باشم؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>خیر. در دوره مقدماتی، کار با ابزار و شناخت مواد اولیه را از پایه یاد می‌گیرید.</p></details><details><summary>برای تمرین در خانه چه ابزاری لازم دارم؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>یک شیکر، پیمانه اندازه‌گیری (جیگر)، قاشق بار و صافی برای شروع کافی‌اند.</p></details><details><summary>تهیه نوشیدنی‌های بدون الکل هم آموزش داده می‌شود؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>بله. بخشی از آموزش به ساخت ماکتیل و ایجاد تعادل میان طعم‌های شیرین، ترش، تلخ و گس اختصاص دارد.</p></details><details><summary>چطور در کارگاه حضوری شهرم ثبت‌نام کنم؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>در بخش کارگاه‌های حضوری، شهر یا استان خود را انتخاب کنید. برای اطلاع از زمان و ظرفیت و ثبت‌نام، با آکادمی تماس بگیرید.</p></details>", benefits="<div class=\"wrap benefitsRow\">\n<div><svg viewBox=\"0 0 36 36\"><rect x=\"3\" y=\"5\" width=\"30\" height=\"22\" rx=\"4\"/><path d=\"M11 32h14\"/><path stroke=\"#ec6a50\" d=\"M15 11v10l9-5Z\"/></svg><div><h3>ویدیوهای آموزشی</h3><p>تماشا در زمان دلخواه</p></div></div>\n<div><svg viewBox=\"0 0 36 36\"><path d=\"M4 20v-3a14 14 0 0 1 28 0v7q0 7-11 7\"/><path d=\"M8 16v10H6a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3zM28 16v10h2a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3z\"/><path d=\"M16 31h5\" stroke=\"#ec6a50\" stroke-width=\"4\"/></svg><div><h3>یک سال پشتیبانی</h3><p>راهنمایی برای اجرای تمرین‌ها</p></div></div>\n<div><svg viewBox=\"0 0 36 36\"><path d=\"M17 25H3V5h30v12M9 12h15M9 18h6\"/><path d=\"M22 26v7l4-3 4 3v-7\"/><circle cx=\"26\" cy=\"22\" r=\"6\" stroke=\"#ec6a50\"/></svg><div><h3>گواهی دیجیتال</h3><p>برای دوره‌های رسمی آکادمی</p></div></div>\n</div>",home="\n<section class=\"hero\" aria-labelledby=\"home-name\">\n  <svg class=\"tide\" width=\"1440\" height=\"160\" viewBox=\"0 0 1440 160\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n    <g fill=\"none\" stroke=\"#a8b7cc\" stroke-width=\"1\">\n      <path d=\"M-20 62C270 -32 528 139 872 113S1250 4 1460 42\"/>\n      <path d=\"M-20 71C264 -14 552 151 878 120S1254 16 1460 47\" opacity=\".65\"/>\n      <path d=\"M-20 80C266 4 574 163 884 127S1258 28 1460 52\" opacity=\".38\"/>\n    </g>\n  </svg>\n  <div class=\"wrap opening\">\n    <div class=\"message\">\n      <h1 id=\"home-name\"><span class=\"house\">خانه<svg class=\"spark\" viewBox=\"0 0 84 80\" aria-hidden=\"true\"><path d=\"M7 56L24 0 44 8Z M18 62L69 21 81 39Z\" fill=\"#ec6a50\" stroke=\"none\"/></svg></span>\n        <span class=\"nameLine\"><span>میکسولوژی</span> <span class=\"iran\">ایران</span></span></h1>\n      <p class=\"subject\">آموزش تخصصی بارتندینگ و میکسولوژی</p>\n      <div class=\"paths\">\n        <a class=\"explore\" href=\"#courses\"><span>مشاهده دوره‌ها</span><span class=\"disc\"><svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M29 16H3m10-10L3 16l10 10\"/></svg></span></a>\n        <a class=\"onsite\" href=\"#workshops\"><span>کارگاه‌های حضوری</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M19 19 5 5M5 18V5h13\"/></svg></a>\n      </div>\n    </div>\n    <div class=\"portal\">\n      <svg class=\"orbit\" viewBox=\"0 0 560 700\" aria-hidden=\"true\"><path d=\"M31 435V256A249 249 0 0 1 529 256V378\" stroke=\"#9eafca\" stroke-width=\"1\" fill=\"none\"/><circle cx=\"87.7\" cy=\"97.7\" r=\"10\" stroke=\"none\" fill=\"#ec6a50\"/></svg>\n      <img src=\"assets/window.webp\" width=\"1060\" height=\"1325\" fetchpriority=\"high\" alt=\"جام شیشه‌ای در قاب پنجرهٔ خانه، خورشید میان موج نوشیدنی\">\n    </div>\n  </div>\n</section>\n\n<section id=\"courses\"><div class=\"wrap block\">\n<div class=\"sectionHead\"><h2>دوره‌های آنلاین</h2><div class=\"levels\" role=\"group\" aria-label=\"سطح دوره\"><button data-level=\"0\" aria-pressed=\"true\">همه</button><button data-level=\"1\" aria-pressed=\"false\">مقدماتی</button><button data-level=\"2\" aria-pressed=\"false\">پیشرفته</button></div></div>\n<div id=\"catalog\" aria-live=\"polite\"></div></div></section>\n<section class=\"benefits\" aria-label=\"امکانات دوره‌ها\"><div class=\"wrap benefitsRow\">\n<div><svg viewBox=\"0 0 36 36\"><rect x=\"3\" y=\"5\" width=\"30\" height=\"22\" rx=\"4\"/><path d=\"M11 32h14\"/><path stroke=\"#ec6a50\" d=\"M15 11v10l9-5Z\"/></svg><div><h3>ویدیوهای آموزشی</h3><p>تماشا در زمان دلخواه</p></div></div>\n<div><svg viewBox=\"0 0 36 36\"><path d=\"M4 20v-3a14 14 0 0 1 28 0v7q0 7-11 7\"/><path d=\"M8 16v10H6a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3zM28 16v10h2a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3z\"/><path d=\"M16 31h5\" stroke=\"#ec6a50\" stroke-width=\"4\"/></svg><div><h3>یک سال پشتیبانی</h3><p>راهنمایی برای اجرای تمرین‌ها</p></div></div>\n<div><svg viewBox=\"0 0 36 36\"><path d=\"M17 25H3V5h30v12M9 12h15M9 18h6\"/><path d=\"M22 26v7l4-3 4 3v-7\"/><circle cx=\"26\" cy=\"22\" r=\"6\" stroke=\"#ec6a50\"/></svg><div><h3>گواهی دیجیتال</h3><p>برای دوره‌های رسمی آکادمی</p></div></div>\n<a class=\"lineLink\" href=\"https://irmixology.com/دورهها/\">همه دوره‌ها <svg><use href=\"#arrow\"/></svg></a>\n</div></section>\n<section id=\"workshops\"><div class=\"wrap split\">\n<div class=\"workcopy\"><h2>کارگاه‌های حضوری</h2>\n<p>پشت بار، کنار مدرس تمرین کنید و همان‌جا درباره طعم و اجرای نوشیدنی‌تان بازخورد بگیرید.</p>\n<label for=\"city\">شهر یا استان محل برگزاری</label><div class=\"field\"><select id=\"city\"></select><span id=\"venue\" aria-live=\"polite\"></span><svg viewBox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"/></svg></div>\n<button class=\"btn\" data-consult>زمان و ظرفیت کارگاه <svg aria-hidden=\"true\"><use href=\"#arrow\"/></svg></button></div>\n<div class=\"photos\"><div id=\"gallery\"></div><div class=\"controls\"><button aria-label=\"عکس قبلی\" data-photo=\"-1\"><svg class=\"rev\"><use href=\"#arrow\"/></svg></button><span id=\"counter\"></span><button aria-label=\"عکس بعدی\" data-photo=\"1\"><svg aria-hidden=\"true\"><use href=\"#arrow\"/></svg></button></div></div></div></section>\n<section id=\"academy\"><div class=\"wrap academyGrid\">\n<img src=\"assets/academy.avif\" alt=\"گروه خانه میکسولوژی در کارگاه کرمان\">\n<div><h2>درباره خانه</h2><p>از سال ۱۴۰۰ در خانه میکسولوژی ایران، بارتندینگ و میکسولوژی آموزش می‌دهیم. اینجا از کار با ابزار بار شروع می‌کنید و با شناخت عطر و طعم مواد، به طراحی نوشیدنی خودتان می‌رسید.</p>\n<a class=\"lineLink\" href=\"https://irmixology.com/درباره-ما/\">داستان آکادمی <svg><use href=\"#arrow\"/></svg></a></div>\n</div></section>\n<section id=\"team\"><div class=\"wrap block\"><div class=\"sectionHead\"><h2>مدرسان خانه</h2><p>هر مدرس، یک ماکتیل. برای دیدن ترکیب، مدرس را انتخاب کنید.</p></div><div id=\"faculty\"></div></div></section>\n<section id=\"journal\"><div class=\"wrap news\"><div class=\"flag\"><h2>مجله خانه</h2><svg class=\"rays\" viewBox=\"0 0 84 80\" aria-hidden=\"true\"><path d=\"M7 56L24 0 44 8Z M18 62L69 21 81 39Z\" fill=\"#ec6a50\" stroke=\"none\"/></svg></div><div id=\"posts\"></div></div></section>\n<section id=\"faq\"><div class=\"wrap faqGrid\">\n<div class=\"faqHead\"><h2>پرسش‌های متداول</h2><a class=\"lineLink\" href=\"https://irmixology.com/سوالات-متداول/\">همه پرسش‌ها <svg><use href=\"#arrow\"/></svg></a></div>\n<div class=\"questions\"><details open><summary>برای شروع باید تجربه کار در کافه داشته باشم؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>خیر. در دوره مقدماتی، کار با ابزار و شناخت مواد اولیه را از پایه یاد می‌گیرید.</p></details><details><summary>برای تمرین در خانه چه ابزاری لازم دارم؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>یک شیکر، پیمانه اندازه‌گیری (جیگر)، قاشق بار و صافی برای شروع کافی‌اند.</p></details><details><summary>تهیه نوشیدنی‌های بدون الکل هم آموزش داده می‌شود؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>بله. بخشی از آموزش به ساخت ماکتیل و ایجاد تعادل میان طعم‌های شیرین، ترش، تلخ و گس اختصاص دارد.</p></details><details><summary>چطور در کارگاه حضوری شهرم ثبت‌نام کنم؟<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16\"/><path class=\"v\" d=\"M12 4v16\"/></svg></summary><p>در بخش کارگاه‌های حضوری، شهر یا استان خود را انتخاب کنید. برای اطلاع از زمان و ظرفیت و ثبت‌نام، با آکادمی تماس بگیرید.</p></details></div></div></section>\n";
const box=$('dialog'),inside=$('#inside');
function modal(name,body){
 box.classList.toggle('topSearch',name==='جست‌وجو در خانه');
 $('#modalName').textContent=name;inside.innerHTML=body;
 if(!box.open)box.showModal();box.scrollTop=0
}
const trigger=$('#hamb'),links=$('#links'),drawer=document.createElement('dialog');
drawer.id='drawer';drawer.setAttribute('aria-labelledby','drawerTitle');
drawer.innerHTML='<div class="modalHead"><h3 id="drawerTitle">خانه میکسولوژی ایران</h3><button type="button" aria-label="بستن فهرست" id="dismissMenu">×</button></div>';
document.body.append(drawer);
trigger.setAttribute('aria-controls','drawer');
trigger.setAttribute('aria-haspopup','dialog');
const anchor=document.createComment('navigation');
links.before(anchor);
function menu(open){
 if(open&&!drawer.open){
  drawer.append(links);links.classList.add('open');drawer.showModal();drawer.scrollTop=0;
 }else if(!open&&drawer.open)drawer.close();
 trigger.setAttribute('aria-expanded',String(open))
}
drawer.addEventListener('close',()=>{
 if(drawer.open)return;
 if(matchMedia('(min-width:941px)').matches){links.classList.remove('open');anchor.after(links)}trigger.setAttribute('aria-expanded','false')
});
drawer.addEventListener('click',e=>{
 let link=e.target.closest('a'),r=drawer.getBoundingClientRect();
 if(link||e.target.closest('#dismissMenu')||e.clientX<r.left||e.clientX>r.right){
  menu(false);
  if(link&&link.hash&&link.origin===location.origin){
    const dest=document.getElementById(link.hash.slice(1));if(dest){dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true})}
  }
 }
});
matchMedia('(min-width:941px)').addEventListener('change',e=>{if(e.matches){menu(false);links.classList.remove('open');anchor.after(links)}});


const list=(a,cb)=>a.map(cb).join(''),src=f=>typeof embedded==='undefined'?'../inside/assets/'+f:embedded[f], pic=(n,alt='')=>`<img src="${src(n.includes('.')?n:n[0]=='t'?n+'.webp':n+'.avif')}" alt="${alt}">`;
const dir=(url,label,cl='lineLink')=>`<a class="${cl}" href="${url}"><span>${label}</span>${cl==='explore'?'<span class="disc">'+icon()+'</span>':icon()}</a>`;
const items=[
[0,0,33,1500000,0,'با ابزارهای بار و روش‌های اندازه‌گیری آشنا می‌شوید و یاد می‌گیرید چطور یک نوشیدنی را از آماده‌سازی مواد تا سرو پیش ببرید.','چیدمان ایستگاه بار و نگهداری مواد اولیه|شناخت یخ، دما و بافت نوشیدنی|اندازه‌گیری و خواندن دستور نوشیدنی|شناخت عطرها و ارزیابی حسی'],
[1,0,22,2300000,0,'با بررسی عطر، بافت و تعادل مزه‌ها، از اجرای دستورهای آماده به طراحی نوشیدنی اختصاصی خودتان می‌رسید.','روش‌های عصاره‌گیری|ساخت عطرهای خوراکی|شناخت سیستم چشایی و بویایی|طراحی نوشیدنی اختصاصی'],
[1,1,18,0,0,'روش‌های گرفتن عطر و طعم از گیاهان را مقایسه می‌کنید و برای ترکیب‌های خودتان سیروپ و کوردیال می‌سازید.','عصاره‌گیری از گیاهان|شناخت عطرها|ساخت بیترهای دست‌ساز|ساخت سیروپ و کوردیال'],
[1,2,6,100000,1,'با مفاهیم تخمیر و نقش ترکیبات معطر در شکل‌گیری طعم نوشیدنی آشنا می‌شوید.','مبانی تخمیر|تفاوت مواد اولیه|نقش ترکیبات معطر در طعم'],
[2,0,26,0,2,'انتخاب رنگ، ظرف و مواد خوراکی را تمرین می‌کنید تا تزئین نوشیدنی با طعم و عطر آن هماهنگ باشد.','مبانی رنگ‌شناسی|شناخت گل‌های خوراکی|کار با ابزار گارنیش|انتخاب ظرف مناسب'],
[2,1,26,0,2,'از ایده و سبک بصری تا ساخت تزئین‌های چندلایه، برای هر نوشیدنی گارنیش مخصوص خودش را طراحی می‌کنید.','سبک‌شناسی گارنیش|چیدمان بشقاب|ساخت پوره و سس|چیپس میوه و تاپیوکا'],
[3,0,8,0,4,'با حرکت‌های پایه و کنترل بطری و شیکر شروع می‌کنید و آن‌ها را در جریان سرو به کار می‌گیرید.','شاخه‌های فلیر بارتندینگ|تمرین ریختن نوشیدنی|دامنه حرکات چرخشی|ترکیب حرکت‌های پایه'],
[3,1,9,0,4,'حرکت‌های چندابزاری را تمرین می‌کنید و برای اجرای پشت بار یک روتین شخصی می‌چینید.','کنترل هم‌زمان چند ابزار|هماهنگی چشم و دست|طراحی اجرای ترکیبی|برنامه تمرین روزانه']
].map(([g,j,num,fee,t,desc,topics],i)=>({g,j,num,fee,t,desc,topics:topics.split('|'),id:'course'+i,title:programs[g][4][j][0].replace('فلیر ','فلیر بارتندینگ '),url:'https://irmixology.com/courses/'+programs[g][4][j][1]+'/'}));
const fee=v=>v?fa(v)+' تومان':'رایگان',chapter=(body,cl='')=>`<section class="${cl}"><div class="wrap">${body}</div></section>`;
const labels={home:'خانه',courses:'دوره‌های آنلاین',workshops:'کارگاه‌های حضوری',team:'مدرسان خانه',journal:'مجله خانه',academy:'درباره خانه',contact:'تماس با ما',faq:'پرسش‌های متداول'};
const crumbs=(parent,tail)=>`<div class="crumb"><a href="#home">خانه</a>${parent?' <span>/</span> <a href="#'+parent+'">'+labels[parent]+'</a>':''}<span>/</span>${tail}</div>`;
const head=(key,tag,lead='')=>chapter(crumbs('',labels[key])+`<div class="headline"><h1>${labels[key].slice(0,-tag.length)}<span>${tag}</span></h1>${lead}</div>`,'mast');
const line=(it,short=false)=>`<a class="lessonRow" href="#${it.id}"><div><strong>${short&&it.g===3?it.title.replace('بارتندینگ ',''):it.title}</strong><div class="meta"><span>${fa(it.num)} جلسه</span><span>${fee(it.fee)}</span></div></div>${icon()}</a>`;
const filters=(set,k='group')=>`<div class="options" aria-label="انتخاب موضوع">${list(set,(x,i)=>`<button data-${k}="${i}" aria-pressed="${i===0}">${i===4?"فلیر":x}</button>`)}</div>`;
function courses(group=0){
return head('courses','آنلاین',dir('#workshops','کارگاه‌های حضوری'))+chapter(`<div class="strip">${filters(['همه',...programs.map(a=>a[0])])}<span id="count" aria-live="polite">۸ دوره</span></div><div class="shelf">${list(programs,([name,l,_,desc],g)=>`<article class="family"><a href="#course${items.findIndex(o=>o.g===g)}" aria-label="${name}">${pic('c'+g,name)}</a><div class="groupInfo"><h2>${name}</h2><p>${desc}</p>${list(items.filter(it=>it.g===g),it=>line(it,true))}</div></article>`)}</div>`,'library')+'<section class="perks">'+benefits.replace('benefitsRow','benefitsRow')+'</section>'
}
const numbered=arr=>list(arr,(s,i)=>`<div class="numbered"><span>${fa(i+1).padStart(2,'۰')}</span><p>${s}</p></div>`);
const portrait=i=>pic('t'+people[i][0],people[i][1]);
const by=i=>`<a class="author" href="#person${i}">${portrait(i)}<div><small>مدرس دوره</small><strong>${people[i][1]}</strong></div>${icon()}</a>`;
function lesson(it){
return chapter(crumbs('courses',programs[it.g][0])+`<div class="feature"><div><h1>${it.title}</h1><p>${it.desc}</p><div class="cost"><strong>${fee(it.fee)}</strong><span>${fa(it.num)} جلسه آنلاین</span></div>${dir(it.url,'ثبت‌نام در آکادمی','explore')}</div>${pic('c'+it.g,it.title)}</div>`,'mast')+chapter(`<div class="columns"><aside>${by(it.t)}${dir('#contact','مشاوره پیش از ثبت‌نام')}</aside><div><h2>بخشی از سرفصل‌ها</h2>${numbered(it.topics)}${dir(it.url,'همه سرفصل‌ها در سایت آکادمی')}</div></div>`,'inner')
}
function workshops(){return chapter(crumbs('','کارگاه‌ها')+`<div class="feature"><div><h1>کارگاه‌های <span>حضوری</span></h1><p>پشت بار تمرین کنید و همان‌جا از مدرس درباره طعم و اجرای نوشیدنی‌تان بازخورد بگیرید.</p><label for="city">محل برگزاری</label><div class="field"><select id="city">${list(places,([n])=>'<option>'+n+'</option>')}</select><span id="venue" aria-live="polite"></span><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></div><button data-ask class="explore">زمان و ظرفیت کارگاه<span class="disc">${icon()}</span></button></div><div class="photos"><div id="gallery"></div><div class="controls"><button aria-label="عکس قبلی" data-photo="-1">${icon('arrow','rev')}</button><span id="counter"></span><button aria-label="عکس بعدی" data-photo="1">${icon()}</button></div></div></div>`,'mast training')+chapter(`<div class="columns"><h2>محل برگزاری کارگاه‌ها</h2><div class="locations">${list(places,([n,v],i)=>`<button data-place="${i}"><strong>${n}</strong><span>${v}</span>${icon()}</button>`)}</div></div>`,'inner')}
const mixes=['سیروپ الدر فلاور، خیار تازه، عصاره چای جاسمین، عصاره آناناس، عصاره لیموی تازه و محلول سالین','عصاره سیب سبز، عصاره پرتقال، سیمپل سیروپ، محلول سالین، برگ نعنا و عصاره لیمو','عصاره گریپ‌فروت، خامه، سیروپ اورژات و اسید سیتریک','چای ترش تخمیری، سیروپ رز، توت‌فرنگی تازه، عصاره پرتقال و آب گازدار','سیروپ زرشک، پوره زغال‌اخته، عصاره انار، نمک صورتی و عصاره لیمو'];
function team(){return head('team','خانه','<p>با هر مدرس و ماکتیل انتخابی او آشنا شوید.</p>')+chapter(`<div class="roster">${list(people,([id,n,r],i)=>`<a class="mentor" href="#person${i}"><div class="arc">${portrait(i)}</div><div><div class="row"><strong>${n}</strong>${icon()}</div><small>${r}</small></div></a>`)}</div>`,'inner')}
function person(i){let [,name,role]=people[i],related=items.filter(it=>it.t===i);
return chapter(crumbs('team',name)+`<div class="feature bio"><div><h1>${name}</h1><p>${role}</p>${dir('#team','همه مدرسان')}</div><div class="arc">${portrait(i)}</div></div>`,'mast')+chapter(`<div class="columns"><div><h2>ماکتیل پیشنهادی</h2><p>${mixes[i]}</p></div><div><h2>${related.length?'دوره‌های مدرس':'دوره پیشنهادی برای بارتندینگ'}</h2>${list(related.length?related:[items[0]],a=>line(a))}</div></div>`,'inner')}
const illustrations=['cola.png','clear.png','sina.png'];
function journal(){return head('journal','خانه')+chapter(list(stories,([n,d],i)=>`<a class="story" href="#post${i}"><div>${pic(illustrations[i])}</div><div><small>${['طعم‌شناسی','تکنیک‌های بار','یادداشت مدرس'][i]}</small><h2>${n}</h2><p>${d}</p></div>${icon()}</a>`),'inner')}
function story(i){let [n,d,ps]=stories[i];return chapter(crumbs('journal','مطالعه')+`<div class="feature reading"><div><h1>${n}</h1><p>${d}</p></div>${pic(illustrations[i])}</div>`,'mast')+chapter(`<div class="prose">${list(ps,s=>'<p>'+s+'</p>')}${dir('#post'+((i+1)%3),'مطلب بعدی، '+stories[(i+1)%3][0])}</div>`,'inner')}
function academy(){return chapter(crumbs('','درباره خانه')+`<div class="feature"><div><h1>درباره <span>خانه</span></h1><p>از سال ۱۴۰۰ در خانه میکسولوژی ایران، بارتندینگ و میکسولوژی آموزش می‌دهیم. کار با ابزار بار نقطه شروع ماست. با شناخت مواد اولیه، عطر و طعم، هنرجو می‌تواند نوشیدنی خودش را طراحی کند.</p>${dir('#team','آشنایی با مدرسان','explore')}</div>${pic('academy','گروه خانه میکسولوژی')}</div>`,'mast')+chapter(`<div class="columns"><h2>آموزش در خانه</h2><div><p>اگر می‌خواهید با سرعت خودتان تمرین کنید، ویدیوهای هر دوره را در زمان دلخواه ببینید. برای کار با ابزار و گرفتن بازخورد از مدرس هم می‌توانید در کارگاه‌های حضوری شرکت کنید.</p>${dir('#courses','دوره‌های آنلاین')}${dir('#workshops','کارگاه‌های حضوری')}</div></div>`,'inner')}
function contact(){return head('contact','ما')+chapter(`<div class="columns"><div><h2>دفتر مرکزی اصفهان</h2><p>اصفهان، خیابان بزرگمهر</p>${dir('tel:03132658233','۰۳۱۳۲۶۵۸۲۳۳','explore')}</div><div class="contactlist">${list([['مشاوره دوره و کارگاه','تماس با آکادمی','tel:03132658233'],['پشتیبانی هنرجویان','پیام در واتس‌اپ','https://wa.me/989054599255'],['پیگیری ثبت‌نام','حساب هنرجو','https://irmixology.com/my-account/'],['اخبار خانه','اینستاگرام','https://www.instagram.com/iranianmixology.house'],['راهنمای آموزش','پرسش‌های متداول','#faq']],([n,t,l])=>`<a href="${l}"><strong>${n}</strong><span>${t}</span>${icon()}</a>`)}</div></div>`,'inner')}
function questions(){return head('faq','متداول')+chapter(`<div class="columns"><div><h2>راهنمای هنرجو</h2>${dir('#contact','ارتباط با پشتیبانی')}</div><div class="questions">${faq}${list([['گواهی پایان دوره چطور صادر می‌شود؟','برای دوره‌های رسمی آکادمی، گواهی پایان دوره به صورت دیجیتال ارائه می‌شود.'],['می‌توانم بعد از پایان دوره دوباره ویدیوها را ببینم؟','بله، دسترسی به محتوای دوره پس از ثبت‌نام محدودیت زمانی ندارد.'],['برای تمرین باید مواد اولیه خاصی بخرم؟','بسیاری از ترکیب‌ها را می‌توانید با مواد در دسترس در خانه تمرین کنید.']],([q,a])=>`<details><summary>${q}<svg viewBox="0 0 24 24"><path d="M4 12h16"/><path class="v" d="M12 4v16"/></svg></summary><p>${a}</p></details>`)}</div></div>`,'inner')}


const studentTitles={desk:'پیشخوان هنرجو',login:'ورود هنرجو',library:'دوره‌های من',learn:'شناخت ابزارهای بار',quiz:'تمرین انتخاب ابزار',retry:'راهنمای تمرین',pass:'پاسخ درست',soda:'آب‌های گازدار',notes:'دفتر تمرین',saved:'تمرین‌های ذخیره‌شده'};
Object.assign(labels,studentTitles);
const stuIcons={desk:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',library:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',notes:'M6 3h12v18l-6-4-6 4z',exit:'M10 3h10v18H10M3 12h12M8 7l-5 5 5 5',pen:'M4 16 17 3l4 4L8 20l-5 1z M14 6l4 4',done:'M4 12l5 5L20 6',hint:'M8 17C8 14 5 14 5 9a7 7 0 1 1 14 0c0 5-3 5-3 8zM10 21h4'};
const si=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${stuIcons[k]}"/></svg>`;
let finished=false,book=false;
try{finished=localStorage.getItem('imh-demo-complete')==='yes';book=localStorage.getItem('imh-demo-note')==='yes'}catch{}
function studentState(k){
 const inPanel=!!studentTitles[k],signed=inPanel&&k!=='login';
 if(k==='pass')finished=true;
 if(k==='saved')book=true;
 try{if(finished)localStorage.setItem('imh-demo-complete','yes');if(book)localStorage.setItem('imh-demo-note','yes')}catch{}
 document.body.classList.toggle('studying',inPanel);
 document.querySelectorAll('a[data-account]').forEach(a=>{a.href=signed?'#desk':'#login';a.lastChild.textContent=signed?'پنل هنرجو':'ورود هنرجو';a.setAttribute('aria-label',a.lastChild.textContent)});
}
const stNav=k=>chapter(`<div class="stTabs">${list([['desk','پیشخوان'],['library','دوره‌های من'],['notes','دفتر تمرین']],([id,n])=>`<a href="#${id}" ${k===id?'aria-current="page"':''}>${si(id)}${n}${k===id?'<span class="inkbar"></span>':''}</a>`)}<a class="signout" aria-label="خروج از نمونه" href="#login">${si('exit')}<span>خروج</span></a></div>`,'stHeader');
const stFoot=()=>chapter(`<div class="stBottom"><span>نسخهٔ نمایشی پنل هنرجو</span><a href="#contact">پشتیبانی آکادمی ${icon('call')}</a></div>`,'stTail');
const track=()=>`<div class="tracking"><div class="trackLabel"><span>پیشرفت دوره</span><span>${finished?'۸':'۷'} از ۳۳ درس</span></div><div class="meter"><div style="width:${(finished?8:7)*100/33}%"></div></div></div>`;
const eduImg=(s=false)=>pic(s?'soda.webp':'tools.webp',s?'سیفون و لیوان آب گازدار':'شیکر، جیگر و قاشق بار');
const coverTitle=(s=false)=>s?'آب‌های گازدار':'شناخت ابزارهای بار';
const studyLink=(url,name,suffix)=>`<a class="studyLink" href="#${url}"><strong>${name}</strong><span>${suffix}</span>${icon()}</a>`;
function desk(){
 return stNav('desk')+chapter(`<div class="stHero"><div class="stCopy"><a class="stEyebrow" href="#course0">${items[0].title} ${icon()}</a><h1>${coverTitle(finished)}</h1><p>فصل دوم، درس ${finished?'نهم':'هشتم'} <span class="stSep"></span> سینا شریف</p>${track()}${dir(finished?'#soda':'#learn','ادامهٔ یادگیری','explore')}</div>${eduImg(finished)}</div>`,'stBand')+chapter(`<div class="stColumns"><div><h2>درس‌های فصل دوم</h2>${studyLink('learn','شناخت ابزارهای بار',finished?'کامل شد':'در حال مطالعه')}${studyLink('soda','آب‌های گازدار','درس نهم')}</div><div><h2>تمرین این فصل</h2>${studyLink('quiz','انتخاب پیمانهٔ مناسب',finished?'مرور پاسخ':'یک پرسش')}${studyLink('notes','دفتر تمرین','مرور نکته‌ها')}</div></div>`,'stMain')+stFoot()
}
function login(){
 return chapter(`<div class="stHero entry"><div class="stCopy"><span class="stEyebrow">خانه میکسولوژی ایران</span><h1>ورود هنرجو</h1><p>برای دیدن کلاس و انجام تمرین، با حساب نمونه وارد شوید. نیازی به شماره تلفن یا رمز عبور ندارید.</p>${dir('#desk','ورود به پنل نمونه','explore')}<a class="real" href="https://irmixology.com/my-account/">ورود به حساب در سایت آکادمی ${icon()}</a></div>${pic('c0','شیک کردن نوشیدنی')}</div>`,'stBand')+stFoot()
}
function library(){
 return stNav('library')+chapter(`<div class="stHeading"><h1>دوره‌های من</h1>${dir('#courses','همهٔ دوره‌ها')}</div><div class="enrolled">${pic('c0','بارتندینگ')}<div><a class="stEyebrow" href="#person0">سینا شریف ${icon()}</a><h2>${items[0].title}</h2>${track()}</div>${dir(finished?'#soda':'#learn','ورود به کلاس','explore')}</div><div class="stColumns"><div><h2>نمونهٔ درس‌ها</h2>${studyLink('learn','شناخت ابزارهای بار','درس هشتم')}${studyLink('soda','آب‌های گازدار','درس نهم')}</div><div><h2>دربارهٔ دوره</h2>${studyLink('course0','معرفی و سرفصل‌ها','۳۳ درس')}${studyLink('contact','ارتباط با آکادمی','پشتیبانی')}</div></div>`,'stMain')+stFoot()
}
const tipA='روی هر سمت جیگر دنبال عدد حجم بگردید. اندازهٔ دو سر جیگر در همهٔ مدل‌ها یکسان نیست.';
const tipB='آب گازدار را در آخرین مرحله اضافه کنید. برای حفظ حباب‌ها، مخلوط را آرام و کوتاه هم بزنید.';
function classroom(s){
 const steps=s?[['دمای آب','برای شروع، دو لیوان یکسان آماده کنید. در یکی آب گازدار سرد و در دیگری آب گازدار هم‌دمای اتاق بریزید.'],['رفتار حباب‌ها','در دمای پایین‌تر، گاز بیشتری در آب حل می‌ماند. سرعت بالا آمدن حباب‌ها را در هر دو لیوان مقایسه کنید.'],['هنگام سرو',tipB]]:[['جیگر یا پیمانه',tipA],['شیکر','برای ترکیب کردن و خنک کردن مواد از شیکر استفاده کنید. پیش از تکان دادن، مطمئن شوید که درِ آن محکم بسته شده است.'],['قاشق بار','وقتی لازم است نوشیدنی شفاف بماند، با قاشق بلند بار، یخ و مایع را آرام در امتداد دیوارهٔ لیوان بچرخانید.']];
 return stNav('library')+chapter(`<div class="lessonGrid"><div><a class="stEyebrow" href="#library">${icon('arrow','rev')} بازگشت به دوره‌های من</a><h1>${coverTitle(s)}</h1><p class="stMeta">فصل دوم، درس ${s?'نهم':'هشتم'} <span class="stSep"></span> سینا شریف</p>${list(steps,([h,b])=>`<h2>${h}</h2><p>${b}</p>`)}<div class="stActions">${s?dir('#notes','مرور نکته‌ها','explore'):dir('#quiz','شروع تمرین','explore')}${s?dir('#learn','درس قبل'):dir('#soda','درس بعد')}</div></div><div class="stFigure">${eduImg(s)}<p>${items[0].title}</p>${track()}</div></div>`,'stMain')+stFoot()
}
function exercise(mode){
 let ok=mode==='pass',ask=mode==='quiz';
 const content=ask?`<h1>کدام ابزار را انتخاب می‌کنید؟</h1><p>برای درست کردن یک ماکتیل باید دقیقاً ۳۰ میلی‌لیتر آب پرتقال به شیکر اضافه کنید. با چه ابزاری آن را اندازه می‌گیرید؟</p><div class="choices">${list(['قاشق بار','جیگر مدرج','صافی بار'],(n,i)=>`<a href="#${i===1?'pass':'retry'}"><span>${['الف','ب','پ'][i]}</span>${n}${icon()}</a>`)}</div>`:`<span class="stSymbol">${si(ok?'done':'hint')}</span><h1>${ok?'درست انتخاب کردید':'یک بار دیگر امتحان کنید'}</h1><p>${ok?'جیگر مدرج، حجم مایع را نشان می‌دهد. آب پرتقال را تا خط ۳۰ میلی‌لیتر بریزید و بعد به شیکر اضافه کنید.':'قاشق بار برای هم زدن و صافی برای جدا کردن یخ و ذرات است. دنبال ابزاری بگردید که روی آن حجم مایع مشخص شده باشد.'}</p><div class="stActions">${dir(ok?'#soda':'#quiz',ok?'درس بعدی':'تلاش دوباره','explore')}${ok?`<a class="lineLink" href="#saved">${si('notes')} ${book?'دیدن دفتر تمرین':'ذخیره در دفتر'}</a>`:dir('#learn','مرور درس')}</div>`;
 return stNav('library')+chapter(`<div class="stExercise"><div class="stQuestion"><a href="#learn" class="stEyebrow">${icon('arrow','rev')} تمرین درس هشتم</a>${content}</div>${pic('citrus.webp','ماکتیل پرتقال خونی')}</div>`,'stMain')+stFoot()
}
function notebook(){
 return stNav('notes')+chapter(`<div class="stHeading"><h1>دفتر تمرین</h1>${dir('#library','دوره‌های من')}</div>${book?`<div class="stSaved">${si('notes')}<div><h2>انتخاب پیمانهٔ مناسب</h2><p>برای ۳۰ میلی‌لیتر آب پرتقال از جیگر مدرج استفاده کنید.</p></div>${dir('#quiz','تکرار تمرین')}</div>`:''}<h2>نکته‌های فصل دوم</h2><div class="stRecaps">${list([tipA,tipB],(tip,i)=>`<a href="#${i?'soda':'learn'}">${eduImg(i)}<div><strong>${coverTitle(i)}</strong><p>${tip}</p><span>مرور درس ${icon()}</span></div></a>`)}</div>${book?'':dir('#quiz','تمرین انتخاب پیمانه','explore')}`,'stMain')+stFoot()
}
const studentPages={desk,login,library,learn:()=>classroom(false),quiz:()=>exercise('quiz'),pass:()=>exercise('pass'),retry:()=>exercise('retry'),soda:()=>classroom(true),notes:notebook,saved:notebook};

const pages={...studentPages,courses,workshops,team,journal,academy,faq:questions,contact,home:()=>home.replace(/assets\/([\w.]+)/g,(_,n)=>src(n)).replace('https://irmixology.com/دورهها/','#courses').replace('https://irmixology.com/درباره-ما/','#academy').replace('https://irmixology.com/سوالات-متداول/','#faq')};
let gi=0,photos=[0,1,11,12,4,10];
function anim(el,cls='swap-in'){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function slide(d){gi=(gi+d+3)%3;$('#gallery').innerHTML=photos.slice(gi*2,gi*2+2).map(i=>pic('p'+i,'کارگاه خانه میکسولوژی')).join('');$('#counter').textContent=fa(gi+1)+' از ۳';anim($('#gallery'))}
function group(i){document.querySelectorAll('.family').forEach((el,k)=>el.hidden=!!i&&k!==i-1);document.querySelectorAll('[data-group]').forEach((el,k)=>el.setAttribute('aria-pressed',i===k));$('.shelf').classList.toggle('focus',!!i);$('#count').textContent=fa(items.filter(it=>!i||it.g===i-1).length)+' دوره';anim($('.shelf'))}
function catalog(l){
document.querySelectorAll('[data-level]').forEach((el,j)=>el.setAttribute('aria-pressed',j===l));
$('#catalog').innerHTML=list(programs,([name,details],i)=>l===1&&i===1||l===2&&i===0?'':`<a class="course" href="#courses-${i+1}">${pic('c'+i)}<span class="row"><strong>${name}</strong>${icon()}</span><small>${l&&i>1?(l===1?'مقدماتی':'پیشرفته'):details}</small></a>`)
}
const all=[...Object.entries(labels),...items.map(t=>[t.id,t.title]),...people.map((p,i)=>['person'+i,p[1]]),...stories.map((s,i)=>['post'+i,s[0]])];
function searchSite(){
 modal('جست‌وجو در خانه','<input dir="auto" type="search" aria-label="جست‌وجو" placeholder="دوره، مدرس یا مطلب آموزشی…"><div id="results"></div>');
 const input=$('input'),norm=s=>s.replace(/[\s‌]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک');
 input.oninput=()=>$('#results').innerHTML=list(all.filter(([k,n])=>(!studentTitles[k]||k==='login'||k==='desk')&&norm(n+(k==='workshops'?places.flat().join(' '):'')).includes(norm(input.value))),([k,n])=>dir('#'+k,n))||'<p>نتیجه‌ای پیدا نشد.</p>';input.oninput();input.focus()
}
let current;
function render(){
let [k,g]=location.hash.slice(1).split('-'),i=+k.replace(/\D/g,'');if(!all.some(a=>a[0]===k))k=document.body.dataset.start;studentState(k);
current=k;let cat=k.startsWith('person')?'team':k.startsWith('course')?'courses':k.startsWith('post')?'journal':k;
let title=all.find(([a])=>a===k)[1];document.title=title+' | خانه میکسولوژی ایران';
document.querySelectorAll('header a,#links a').forEach(a=>{a.removeAttribute('aria-current');if(a.hash==='#'+cat)a.setAttribute('aria-current','page')});
let main=$('main');main.id='body';main.innerHTML=pages[k]?pages[k]():cat==='courses'?lesson(items[i]):cat==='team'?person(i):story(i);anim(main,'view-in');
if(k==='courses')group(+g||0);
if(k==='home'){
catalog(0);
$('#faculty').innerHTML=list(people,([id,n,r],i)=>`<a class="teacher" href="#person${i}">${portrait(i)}<strong>${n}</strong><small>${r}</small></a>`);
$('#posts').innerHTML=list(stories,([n,d],i)=>`<a class="article" href="#post${i}"><span><strong>${n}</strong><small>${d}</small></span>${icon()}</a>`);
}
if($('#city')){$('#city').innerHTML=list(places,([n])=>'<option>'+n+'</option>');$('#city').onchange=()=>$('#venue').textContent=places[$('#city').selectedIndex][1];$('#city').onchange();gi=0;slide(0)}
window.scrollTo({top:0,behavior:'instant'})
}
function ask(){modal('استعلام زمان و ظرفیت','<p>برای اطلاع از زمان و ظرفیت کارگاه در '+places[$('#city').selectedIndex].join('، ')+' با آکادمی تماس بگیرید.</p>'+dir('tel:03132658233','۰۳۱۳۲۶۵۸۲۳۳','explore')+dir('#contact','راه‌های ارتباطی آکادمی'))}
document.addEventListener('click',e=>{
let el=e.target.closest('button,a');const r=box.getBoundingClientRect();if(e.target===box&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)||el?.id==='close'||el?.matches('a[href^="#"]'))box.close();
if(!el)return;let ds=el.dataset;
if(el.id==='hamb')return menu(!drawer.open);
if(el.id==='search')searchSite();
if(el.hash==='#up'||el.hash==='#body'){e.preventDefault();window.scrollTo(0,0);if(el.hash==='#body')$('main').focus();return}
if(el.hash&&el.hash===location.hash){e.preventDefault();render()}
if(ds.group!=null)group(+ds.group);
if(ds.level!=null)catalog(+ds.level);
if(ds.photo)slide(+ds.photo);
if(ds.place!=null){$('#city').selectedIndex=+ds.place;$('#city').onchange();ask()}
if(ds.ask!=null||ds.consult!=null&&el.closest('#workshops'))ask();else if(ds.consult!=null){if(current==='contact')modal('مشاوره انتخاب دوره',dir('tel:03132658233','تماس با آکادمی','explore'));else location.hash='contact'}
});
window.addEventListener('hashchange',()=>{box.close();menu(false);render();$('main').focus({preventScroll:true})});render();
