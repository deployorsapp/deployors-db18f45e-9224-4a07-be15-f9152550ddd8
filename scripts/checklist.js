
const requiredMerchantFields=[
{key:"firstName",label:"الاسم الأول",step:0,id:"w-first"},
{key:"lastName",label:"اسم العائلة",step:0,id:"w-last"},
{key:"phone",label:"رقم الجوال",step:0,id:"w-phone"},
{key:"email",label:"البريد الإلكتروني",step:0,id:"w-email"},
{key:"store",label:"اسم المتجر",step:1,id:"w-store"},
{key:"name",label:"اسم صاحب المتجر",step:1,id:"w-owner"},
{key:"service",label:"نوع النشاط",step:1,id:"w-activity"},
{key:"country",label:"الدولة",step:1,id:"w-country"},
{key:"city",label:"المدينة",step:1,id:"w-city"},
{key:"description",label:"وصف المتجر",step:1,id:"w-description"},
{key:"plan",label:"اختيار الباقة",step:5,id:""},
{key:"account",label:"تسجيل الدخول للحساب",step:0,id:"wizard-auth-submit"}
];
function missingRequirements(){return requiredMerchantFields.filter(item=>{if(item.key==="account")return !state.user;if(item.key==="email"){const el=document.getElementById("w-email");return !valueOf("email")||!el||!el.checkValidity()}return !valueOf(item.key)}).map(item=>item.key==="email"&&valueOf("email")?{...item,label:"بريد إلكتروني صالح"}:item)}
function renderChecklist(){const list=document.getElementById("missing-checklist"),summary=document.getElementById("checklist-summary"),complete=document.getElementById("checklist-complete");if(!list||!summary||!complete)return;const missing=missingRequirements();summary.textContent=missing.length?"أكمل العناصر التالية قبل إرسال الطلب:":"لا توجد بيانات مطلوبة ناقصة.";list.innerHTML=missing.map(item=>`<li><span><i data-icon="circle-help" aria-hidden="true"></i>${esc(item.label)}</span><button type="button" class="btn btn-ghost" data-check-key="${esc(item.key)}" aria-label="إكمال ${esc(item.label)}">إكمال</button></li>`).join("");list.hidden=!missing.length;complete.hidden=!!missing.length}
function initChecklist(){document.getElementById("missing-checklist")?.addEventListener("click",e=>{const button=e.target.closest("[data-check-key]");if(!button)return;const item=requiredMerchantFields.find(x=>x.key===button.dataset.checkKey);if(!item)return;goStep(item.step);const target=item.key==="plan"?document.querySelector('input[name="merchant-plan"]'):document.getElementById(item.id);if(target)target.focus({preventScroll:true});if(target)target.scrollIntoView({behavior:"smooth",block:"center"})})}
