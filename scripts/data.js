
const currency="ر.س";
const exampleStores=[
{id:"ronaq",name:"رونق",category:"عطور",city:"الرياض",description:"عطور وتفاصيل مختارة لكل يوم.",photo:"perfume-glass"},
{id:"midad",name:"محمصة مداد",category:"قهوة",city:"جدة",description:"مختارات القهوة وأدوات تحضيرها.",photo:"coffee-beans"},
{id:"lamha",name:"لمحة",category:"أزياء",city:"الدمام",description:"حقائب وإكسسوارات بتفاصيل عملية.",photo:"handbag"}
];
const exampleProducts=[
{id:"p1",store:"ronaq",name:"عطر عود ملكي",price:189,category:"عطور",description:"عطر بلمسات عودية دافئة.",photo:"perfume-oud"},
{id:"p2",store:"ronaq",name:"عطر ورد ناعم",price:165,category:"عطور",description:"تركيبة زهرية للاستخدام اليومي.",photo:"perfume-gold"},
{id:"p3",store:"ronaq",name:"مجموعة عناية",price:220,category:"عناية",description:"مجموعة مختارة للعناية اليومية.",photo:"skincare-set"},
{id:"p4",store:"midad",name:"بن قهوة مختصة",price:65,category:"قهوة",description:"حبوب قهوة للتحضير المنزلي.",photo:"coffee-beans"},
{id:"p5",store:"midad",name:"طقم قهوة مختصة",price:195,category:"أدوات",description:"مجموعة أدوات لتحضير القهوة.",photo:"coffee-latte"},
{id:"p6",store:"lamha",name:"حقيبة جلد طبيعي",price:240,category:"حقائب",description:"حقيبة بتصميم عملي وأنيق.",photo:"handbag"},
{id:"p7",store:"lamha",name:"ساعة كلاسيكية",price:310,category:"إكسسوارات",description:"ساعة بتفاصيل كلاسيكية.",photo:"watch-luxury"},
{id:"p8",store:"lamha",name:"علبة هدية",price:120,category:"هدايا",description:"علبة مرتبة لتقديم الهدايا.",photo:"gift-boxes"}
];
const state={stores:exampleStores.slice(),products:exampleProducts.slice(),store:null,product:null,cart:[],authMode:"signin",user:null,examples:true};
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function money(n){return `${Number(n||0).toLocaleString("en-US")} ${currency}`}
function recordData(r){return r&&r.data&&typeof r.data==="object"?{...r.data,id:r.id||r.data.id}:r}
const photos=["perfume-glass","perfume-gold","perfume-oud","skincare-set","coffee-beans","coffee-latte","handbag","watch-luxury","headphones","gift-boxes","fashion-folded","tech-abstract"];
function safePhoto(p){return photos.includes(p)?p:"gift-boxes"}
