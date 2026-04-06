// ── WISEMEDIA LEAD CAPTURE POPUP ──────────────────────────────
(function(){
  const DELAY = 40000;
  const STORAGE_KEY = 'wm_lead_seen';
  
  function alreadySeen(){
    const t = localStorage.getItem(STORAGE_KEY);
    return t && (Date.now() - parseInt(t)) < 72*60*60*1000;
  }
  
  function buildLeadPopup(){
    if(document.getElementById('wm-lead-overlay')) return;
    if(alreadySeen()) return;
    if(document.getElementById('wm-popup-overlay')) return;
    
    const overlay = document.createElement('div');
    overlay.id = 'wm-lead-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(5,10,30,.7);z-index:99998;display:flex;align-items:center;justify-content:center;padding:16px;animation:wmFadeIn .3s ease';
    overlay.innerHTML = \`
      <div style="background:#fff;border-radius:20px;max-width:440px;width:100%;padding:32px 28px;position:relative;animation:wmSlideUp .35s cubic-bezier(.34,1.56,.64,1)">
        <button onclick="document.getElementById('wm-lead-overlay').remove();localStorage.setItem('wm_lead_seen',Date.now())" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;background:#f5f5f5;border:none;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center;color:#666">✕</button>
        <div style="text-align:center;margin-bottom:20px">
          <div style="display:inline-block;background:#fff3cd;color:#856404;font-size:11px;font-weight:700;padding:4px 14px;border-radius:100px;text-transform:uppercase;letter-spacing:.06em;margin-bottom:12px">Free Offer</div>
          <h3 style="font-size:1.3rem;font-weight:800;color:#0A2463;margin-bottom:8px;line-height:1.3">Get a FREE Website Audit<br/>for Your Business</h3>
          <p style="font-size:13px;color:#666;line-height:1.6">We'll review your online presence and tell you exactly what's stopping you from getting more customers — <strong>100% free, no obligation.</strong></p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <input id="wm-lead-name" type="text" placeholder="Your Name *" style="padding:12px 16px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:14px;outline:none;transition:border .2s" onfocus="this.style.borderColor='#0A2463'" onblur="this.style.borderColor='#e0e0e0'"/>
          <input id="wm-lead-phone" type="tel" placeholder="WhatsApp Number *" style="padding:12px 16px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:14px;outline:none;transition:border .2s" onfocus="this.style.borderColor='#0A2463'" onblur="this.style.borderColor='#e0e0e0'"/>
          <input id="wm-lead-email" type="email" placeholder="Email Address" style="padding:12px 16px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:14px;outline:none;transition:border .2s" onfocus="this.style.borderColor='#0A2463'" onblur="this.style.borderColor='#e0e0e0'"/>
          <button onclick="wmSubmitLead()" style="background:#0A2463;color:#fff;padding:13px;border:none;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;margin-top:4px">Get My Free Audit →</button>
        </div>
        <div id="wm-lead-success" style="display:none;text-align:center;padding:16px 0">
          <div style="font-size:28px;margin-bottom:8px">✅</div>
          <div style="font-weight:700;color:#0A2463;font-size:15px">Thank you!</div>
          <div style="font-size:13px;color:#666;margin-top:4px">We'll contact you within 24 hours.</div>
        </div>
        <p style="font-size:11px;color:#aaa;text-align:center;margin-top:12px">No spam. Unsubscribe anytime.</p>
      </div>
    \`;
    document.body.appendChild(overlay);
  }
  
  window.wmSubmitLead = async function(){
    const name = document.getElementById('wm-lead-name').value.trim();
    const phone = document.getElementById('wm-lead-phone').value.trim();
    const email = document.getElementById('wm-lead-email').value.trim();
    if(!name || !phone){ alert('Please enter your name and phone number'); return; }
    
    const SUPA_URL = 'https://hixdjpxemfdhgqvpphcp.supabase.co';
    const SUPA_KEY = 'sb_publishable_t3SxRGevQ7VIbkSs0_haGQ_AwmI9rio';
    
    try {
      await fetch(SUPA_URL + '/rest/v1/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPA_KEY,
          'Authorization': 'Bearer ' + SUPA_KEY,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({ name, phone, email, source: 'free_audit_popup', status: 'new', created_at: new Date().toISOString() })
      });
    } catch(e){ console.error(e); }
    
    document.getElementById('wm-lead-success').style.display = 'block';
    document.querySelector('#wm-lead-overlay input, #wm-lead-overlay button:last-of-type').closest('div').style.display = 'none';
    localStorage.setItem('wm_lead_seen', Date.now());
    setTimeout(() => { const o = document.getElementById('wm-lead-overlay'); if(o) o.remove(); }, 3000);
  };
  
  // Trigger after delay
  if(!alreadySeen()){
    setTimeout(buildLeadPopup, DELAY);
    // Mobile: trigger on scroll back up after going 40% down
    let lastY = 0;
    window.addEventListener('scroll', function(){
      const y = window.scrollY;
      const pct = y / (document.body.scrollHeight - window.innerHeight);
      if(pct > 0.4 && y < lastY && !document.getElementById('wm-lead-overlay')){
        buildLeadPopup();
      }
      lastY = y;
    }, {passive:true});
  }
})();