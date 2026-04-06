(function(){'use strict';
const RAZORPAY_KEY='rzp_live_YOUR_KEY_HERE';
const POPUP_DELAY=25000;
const SLOTS_LEFT=3;
const COMPANY_NAME='Wisemedia India';
const COMPANY_LOGO='https://wisemedia.in/images/logo.png';
const WA_NUMBER='919641505151';

const PLANS={
  starter:{name:'Starter Annual',monthly:1999,yearly:1999*11,display:'₹1,999',yearly_disp:'₹21,989',saved:'₹1,999',color:'#6366F1',icon:'🟢',popular:false,features:['5-page Business Website','Free Domain (1st year)','WhatsApp Chat','Basic On-Page SEO','Mobile-First Design','1 Month FREE = Save ₹1,999']},
  growth:{name:'Growth Annual',monthly:3999,yearly:3999*11,display:'₹3,999',yearly_disp:'₹43,989',saved:'₹3,999',color:'#0077B6',icon:'🔵',popular:true,features:['10-page Website + Blog','Local SEO Package','Google Business Profile','WhatsApp Automation','Monthly Reports','1 Month FREE = Save ₹3,999']},
  scale:{name:'Scale Annual',monthly:7999,yearly:7999*11,display:'₹7,999',yearly_disp:'₹87,989',saved:'₹7,999',color:'#E63946',icon:'🔴',popular:false,features:['Full Digital Stack','E-Commerce Ready','WhatsApp + CRM Automation','Performance Marketing','SaaS Integration','1 Month FREE = Save ₹7,999']}
};

function getOrCreateDeadline(){const key='wm_offer_deadline';let d=localStorage.getItem(key);if(!d||Date.now()>parseInt(d)){d=Date.now()+48*60*60*1000;localStorage.setItem(key,d);}return parseInt(d);}
function formatCountdown(ms){if(ms<=0)return'00:00:00';const h=Math.floor(ms/3600000);const m=Math.floor((ms%3600000)/60000);const s=Math.floor((ms%60000)/1000);return`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}

function buildPopup(){if(window.innerWidth<768)return;
  const overlay=document.createElement('div');
  overlay.id='wm-popup-overlay';
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-label','Exclusive Annual Plan Offer');
  overlay.innerHTML=`
<style>
#wm-popup-overlay{position:fixed;inset:0;background:rgba(5,10,30,.75);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);animation:wmFadeIn .3s ease}
@keyframes wmFadeIn{from{opacity:0}to{opacity:1}}
#wm-popup{background:#fff;border-radius:20px;max-width:760px;width:100%;max-height:92vh;overflow-y:auto;position:relative;box-shadow:0 32px 80px rgba(5,10,30,.35);animation:wmSlideUp .35s cubic-bezier(.34,1.56,.64,1)}
@keyframes wmSlideUp{from{opacity:0;transform:translateY(30px) scale(.96)}to{opacity:1;transform:none}}
#wm-popup-close{position:absolute;top:16px;right:16px;width:36px;height:36px;border-radius:50%;background:rgba(10,36,99,.08);border:none;cursor:pointer;font-size:1.1rem;display:flex;align-items:center;justify-content:center;color:#666;transition:all .2s;z-index:2}
#wm-popup-close:hover{background:#E63946;color:#fff}
.wmp-header{background:linear-gradient(135deg,#0A2463,#0D3580,#0077B6);padding:28px 32px 24px;border-radius:20px 20px 0 0;position:relative;overflow:hidden}
.wmp-header::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 80% 0,rgba(244,162,97,.15),transparent 60%);pointer-events:none}
.wmp-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;padding:5px 14px;border-radius:100px;font-size:.72rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;margin-bottom:14px}
.wmp-badge .pulse{width:8px;height:8px;background:#22C55E;border-radius:50%;animation:wmBlink 1.5s ease-in-out infinite}
@keyframes wmBlink{0%,100%{opacity:1}50%{opacity:.3}}
.wmp-title{font-family:'Playfair Display',serif;font-size:clamp(1.4rem,3vw,2rem);font-weight:800;color:#fff;line-height:1.2;margin-bottom:8px}
.wmp-title .gold{color:#F4A261}
.wmp-popular-line{display:inline-flex;align-items:center;gap:7px;background:rgba(244,162,97,.18);border:1px solid rgba(244,162,97,.4);border-radius:8px;padding:6px 14px;margin:10px 0 4px;font-size:.82rem;font-weight:700;color:#F4A261}
.wmp-sub{color:rgba(255,255,255,.75);font-size:.9rem;line-height:1.6;margin-top:10px}
.wmp-fomo-bar{background:rgba(230,57,70,.15);border:1px solid rgba(230,57,70,.3);border-radius:10px;padding:10px 16px;margin-top:16px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.wmp-fomo-bar .slots{font-weight:800;color:#F4A261;font-size:.85rem}
.wmp-fomo-bar .timer-label{color:rgba(255,255,255,.7);font-size:.78rem}
.wmp-timer{font-family:monospace;font-size:1.1rem;font-weight:800;color:#F4A261;background:rgba(0,0,0,.3);padding:4px 10px;border-radius:6px;letter-spacing:.05em}
.wmp-body{padding:24px 32px 28px}
.wmp-plan-toggle{display:flex;gap:10px;justify-content:center;margin-bottom:20px}
.wmp-ptab{padding:8px 20px;border-radius:100px;border:2px solid #E2E8F0;font-size:.83rem;font-weight:700;cursor:pointer;transition:all .2s;background:#fff;color:#4A5578}
.wmp-ptab.active{background:#0A2463;border-color:#0A2463;color:#fff}
.wmp-plan-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px}
.wmp-card{border:2px solid #E2E8F0;border-radius:14px;padding:18px 16px;cursor:pointer;transition:all .25s}
.wmp-card:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(10,36,99,.12)}
.wmp-card.selected{border-width:2px;box-shadow:0 12px 32px rgba(10,36,99,.18)}
.wmp-card-badge{display:inline-block;background:#E63946;color:#fff;font-size:.68rem;font-weight:800;padding:2px 10px;border-radius:100px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px;white-space:nowrap}
.wmp-card-name{font-size:.7rem;font-weight:800;text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px}
.wmp-card-price{font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;color:#0D1B3E;line-height:1}
.wmp-card-period{font-size:.72rem;color:#8492A6;font-weight:600;margin-bottom:8px}
.wmp-card-save{font-size:.74rem;font-weight:700;padding:3px 10px;border-radius:100px;display:inline-block;margin-bottom:10px}
.wmp-card-features{list-style:none;font-size:.76rem;color:#4A5578;line-height:1.8}
.wmp-card-features li::before{content:'✓ '}
.wmp-card-features li:last-child{font-weight:700;color:#22C55E}
.wmp-wa-btn{width:100%;padding:16px;border-radius:10px;border:none;font-size:1rem;font-weight:800;cursor:pointer;transition:all .25s;display:flex;align-items:center;justify-content:center;gap:10px;background:#25D366;color:#fff;margin-bottom:10px}
.wmp-wa-btn:hover{background:#1ebe5d;transform:translateY(-2px);box-shadow:0 8px 24px rgba(37,211,102,.3)}
.wmp-pay-btn{width:100%;padding:13px;border-radius:10px;border:2px solid #E2E8F0;font-size:.88rem;font-weight:700;cursor:pointer;transition:all .25s;display:flex;align-items:center;justify-content:center;gap:8px;background:#fff;color:#4A5578}
.wmp-pay-btn:hover{border-color:#0A2463;color:#0A2463;transform:translateY(-1px)}
.wmp-guarantee{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:14px;flex-wrap:wrap}
.wmp-guarantee span{font-size:.75rem;color:#8492A6;font-weight:600}
.wmp-skip{display:block;text-align:center;margin-top:12px;font-size:.78rem;color:#aaa;cursor:pointer;text-decoration:underline}
.wmp-skip:hover{color:#666}
</style>

<div id="wm-popup" role="document">
  <button id="wm-popup-close" onclick="wmPopupClose()" aria-label="Close offer popup">✕</button>

  <div class="wmp-header">
    <div class="wmp-badge"><span class="pulse"></span> Limited Time Offer</div>
    <div class="wmp-title">Go Annual. Get <span class="gold">1 Month FREE.</span><br/>Pay for 11, Use for 12.</div>
    <div class="wmp-popular-line">⭐ Growth Plan is our most popular — chosen by 70% of new clients</div>
    <div class="wmp-sub">Join 500+ Indian businesses growing with Wisemedia. Choose your plan and connect via WhatsApp — we'll set everything up for you.</div>
    <div class="wmp-fomo-bar">
      <span class="slots">⚡ Only ${SLOTS_LEFT} annual slots left this month</span>
      <span class="timer-label">Offer expires in:</span>
      <span class="wmp-timer" id="wmCountdown">47:59:59</span>
    </div>
  </div>

  <div class="wmp-body">
    <div class="wmp-plan-toggle">
      <button class="wmp-ptab active" onclick="wmSelectTab('starter')" id="tab-starter">🟢 Starter</button>
      <button class="wmp-ptab" onclick="wmSelectTab('growth')" id="tab-growth">🔵 Growth</button>
      <button class="wmp-ptab" onclick="wmSelectTab('scale')" id="tab-scale">🔴 Scale</button>
    </div>
    <div class="wmp-plan-cards" id="wmPlanCards"></div>

    <!-- Step 1: WhatsApp (primary) -->
    <button class="wmp-wa-btn" id="wmWaBtn" onclick="wmConnectWhatsApp()">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      Connect on WhatsApp to Get Started
    </button>

    <!-- Step 2: Razorpay (secondary) -->
    <button class="wmp-pay-btn" id="wmPayBtn" onclick="wmInitPay()">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
      Or pay directly via Razorpay
    </button>

    <div class="wmp-guarantee">
      <span>🔒 256-bit SSL</span>
      <span>✅ Razorpay Secure</span>
      <span>📞 Cancel Anytime</span>
      <span>🎯 No Hidden Charges</span>
    </div>
    <a class="wmp-skip" onclick="wmPopupClose()">No thanks, I'll pay monthly and miss the free month</a>
  </div>
</div>`;
  document.body.appendChild(overlay);
  window._wmSelectedPlan='growth';
  renderPlanCards();
  startCountdown();
  overlay.addEventListener('click',function(e){if(e.target===overlay)wmPopupClose();});
}

window.wmSelectTab=function(planKey){
  window._wmSelectedPlan=planKey;
  document.querySelectorAll('.wmp-ptab').forEach(t=>t.classList.remove('active'));
  document.getElementById('tab-'+planKey).classList.add('active');
  renderPlanCards();
  updateBtns();
};

function renderPlanCards(){
  const container=document.getElementById('wmPlanCards');
  if(!container)return;
  const active=window._wmSelectedPlan;
  container.innerHTML=Object.entries(PLANS).map(([key,p])=>{
    const isSelected=key===active;
    return`<div class="wmp-card ${isSelected?'selected':''}" onclick="wmSelectTab('${key}')" style="border-color:${isSelected?p.color:''};background:${isSelected?p.color+'0d':'#fff'}">
      ${p.popular?'<div class="wmp-card-badge">★ Most Popular</div>':''}
      <div class="wmp-card-name" style="color:${p.color}">${p.icon} ${p.name.replace(' Annual','')}</div>
      <div class="wmp-card-price">${p.yearly_disp}</div>
      <div class="wmp-card-period">/year (${p.display}/mo × 11)</div>
      <div class="wmp-card-save" style="background:${p.color}18;color:${p.color}">🎁 Save ${p.saved} — 1 Month FREE</div>
      <ul class="wmp-card-features">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
    </div>`;
  }).join('');
}

function updateBtns(){
  const p=PLANS[window._wmSelectedPlan];
  const waBtn=document.getElementById('wmWaBtn');
  const payBtn=document.getElementById('wmPayBtn');
  if(waBtn)waBtn.style.display='flex';
  if(payBtn&&p){payBtn.innerHTML=`<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg> Or pay directly via Razorpay — ${p.yearly_disp}/year`;}
}

window.wmConnectWhatsApp=function(){
  const p=PLANS[window._wmSelectedPlan];
  const msg=encodeURIComponent(`Hi Wisemedia! I'm interested in the *${p.name}* — ${p.yearly_disp}/year (1 Month FREE). Please help me get started.`);
  window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`,'_blank');
};

function startCountdown(){
  const deadline=getOrCreateDeadline();
  const el=document.getElementById('wmCountdown');
  if(!el)return;
  function tick(){const remaining=deadline-Date.now();el.textContent=formatCountdown(remaining);if(remaining>0)requestAnimationFrame(tick);else el.textContent='EXPIRED';}
  tick();
}

window.wmInitPay=function(){
  const plan=PLANS[window._wmSelectedPlan];
  if(!plan)return;
  const name=prompt('Your Name (for invoice):');if(!name)return;
  const email=prompt('Your Email:');if(!email)return;
  const phone=prompt('Your WhatsApp Number:');if(!phone)return;
  const amountPaise=plan.yearly*100;
  const options={
    key:RAZORPAY_KEY,amount:amountPaise,currency:'INR',
    name:COMPANY_NAME,description:`${plan.name} — 11 months (1 month FREE)`,
    image:COMPANY_LOGO,
    prefill:{name,email,contact:phone},
    notes:{plan:window._wmSelectedPlan,type:'annual',saving:plan.saved},
    theme:{color:plan.color},
    handler:function(response){wmPaymentSuccess(response,plan,{name,email,phone});},
    modal:{ondismiss:function(){console.log('Razorpay closed');}}
  };
  if(typeof Razorpay!=='undefined'){
    const rzp=new Razorpay(options);
    rzp.on('payment.failed',function(resp){alert('Payment failed: '+resp.error.description+'\nPlease try again or WhatsApp us at +91 96415 05151');});
    rzp.open();
  }else{
    const script=document.createElement('script');
    script.src='https://checkout.razorpay.com/v1/checkout.js';
    script.onload=function(){new Razorpay(options).open();};
    document.head.appendChild(script);
  }
};

async function wmPaymentSuccess(response,plan,customer){
  const SUPABASE_URL='https://hixdjpxemfdhgqvpphcp.supabase.co';
  const SUPABASE_KEY='sb_publishable_t3SxRGevQ7VIbkSs0_haGQ_AwmI9rio';
  const _validKey=SUPABASE_KEY&&SUPABASE_KEY.startsWith('eyJ');
  if(_validKey){try{await fetch(`${SUPABASE_URL}/rest/v1/payments`,{method:'POST',headers:{'Content-Type':'application/json','apikey':SUPABASE_KEY,'Authorization':`Bearer ${SUPABASE_KEY}`,'Prefer':'return=minimal'},body:JSON.stringify({razorpay_payment_id:response.razorpay_payment_id,plan:plan.name,amount:plan.yearly,currency:'INR',customer_name:customer.name,customer_email:customer.email,customer_phone:customer.phone,status:'paid',created_at:new Date().toISOString()})});}catch(e){console.warn('Payment log error:',e.message);}}
  document.getElementById('wm-popup').innerHTML=`
    <div style="padding:48px 32px;text-align:center">
      <div style="font-size:4rem;margin-bottom:16px">🎉</div>
      <h2 style="font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:800;color:#0A2463;margin-bottom:12px">Payment Successful!</h2>
      <p style="color:#4A5578;font-size:.95rem;line-height:1.7;margin-bottom:8px">Thank you <strong>${customer.name}</strong>! Your <strong>${plan.name}</strong> plan is now active.</p>
      <p style="color:#4A5578;font-size:.9rem;line-height:1.7;margin-bottom:4px">Payment ID: <code style="background:#f5f7fa;padding:2px 8px;border-radius:4px;font-size:.8rem">${response.razorpay_payment_id}</code></p>
      <p style="color:#4A5578;font-size:.9rem;margin-bottom:24px">A confirmation will be sent to <strong>${customer.email}</strong></p>
      <p style="color:#22C55E;font-weight:800;font-size:1rem;margin-bottom:24px">🎁 You saved ${plan.saved} — 1 full month FREE!</p>
      <a href="https://wa.me/${WA_NUMBER}?text=Hi! I just subscribed to ${encodeURIComponent(plan.name)}. Payment ID: ${response.razorpay_payment_id}" target="_blank"
        style="display:inline-block;background:#25D366;color:#fff;padding:12px 28px;border-radius:8px;font-weight:700;text-decoration:none;font-size:.9rem">
        💬 WhatsApp Us to Get Started
      </a>
      <br/><a onclick="wmPopupClose()" style="display:inline-block;margin-top:12px;font-size:.8rem;color:#aaa;cursor:pointer;text-decoration:underline">Close</a>
    </div>`;
}

window.wmPopupClose=function(){
  const overlay=document.getElementById('wm-popup-overlay');
  if(overlay){overlay.style.animation='wmFadeIn .2s ease reverse';setTimeout(()=>overlay.remove(),200);}
  localStorage.setItem('wm_popup_seen',Date.now());
};

function shouldShow(){
  // DESKTOP ONLY — skip on mobile (screen width < 768px)
  if(window.innerWidth<768)return false;
  const seen=localStorage.getItem('wm_popup_seen');
  if(!seen)return true;
  return(Date.now()-parseInt(seen))>24*60*60*1000;
}

function init(){
  if(!shouldShow())return;
  const rzpScript=document.createElement('script');
  rzpScript.src='https://checkout.razorpay.com/v1/checkout.js';
  rzpScript.async=true;
  document.head.appendChild(rzpScript);
  setTimeout(buildPopup,POPUP_DELAY);
  let shown=false;
  document.addEventListener('mouseleave',function(e){
    if(e.clientY<10&&!shown&&!document.getElementById('wm-popup-overlay')){shown=true;clearTimeout(window._wmTimer);buildPopup();}
  });
  window.addEventListener('scroll',function onScroll(){
    const pct=window.scrollY/(document.body.scrollHeight-window.innerHeight);
    if(pct>0.6&&!shown&&!document.getElementById('wm-popup-overlay')){shown=true;window.removeEventListener('scroll',onScroll);buildPopup();}
  },{passive:true});
}

if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
