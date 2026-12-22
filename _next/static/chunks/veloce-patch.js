(function(){
  function labels(){
    var ts=document.querySelectorAll('table');
    for(var i=0;i<ts.length;i++){
      var t=ts[i];
      var ths=[].slice.call(t.querySelectorAll('thead th')).map(function(th){return (th.textContent||'').trim();});
      if(!ths.length) continue;
      var rows=t.querySelectorAll('tbody tr');
      for(var r=0;r<rows.length;r++){
        var cells=rows[r].children;
        for(var c=0;c<cells.length;c++){
          if(!cells[c].hasAttribute('data-label')&&ths[c]) cells[c].setAttribute('data-label',ths[c]);
        }
      }
    }
  }
  labels(); window.addEventListener('load',labels);
  var nt=setInterval(labels,250),k=0; setTimeout(function(){clearInterval(nt);},8000);

  function fix(){
    var imgs=document.images;
    for(var i=0;i<imgs.length;i++){
      var s=imgs[i].getAttribute('src')||'';
      var m=s.match(/\/cars\/([a-z0-9-]+)\/(\d+)\.webp$/);
      if(m){ imgs[i].setAttribute('src','/veloce/cars/'+m[1]+'/'+m[2]+'-800.webp'); }
    }
  }
  fix(); window.addEventListener('load',fix);
  var n=0,t=setInterval(function(){fix();if(++n>40)clearInterval(t);},250);

  /* copy fixes that React hydration otherwise restores */
  function copyfix(){
    var map=[['Click any day to see its bookings.','Select any day to see its bookings.'],['with source and licence recorded in the manifest.','with every photographer and licence listed on the image credits page.'],['The address and phone number are demo data for this build.','The address, phone, WhatsApp and email shown here are placeholders for a demo build and do not connect.']];if(document.documentElement.getAttribute('dir')==='rtl'){map=map.concat([['Executive Luxury','فخامة تنفيذية'],['Grand Touring','سيارات سياحية'],['Limited Edition','إصدارات محدودة']]);}
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
    var n;
    while((n=w.nextNode())){
      for(var i=0;i<map.length;i++){ if(n.nodeValue&&n.nodeValue.indexOf(map[i][0])>-1){ n.nodeValue=n.nodeValue.replace(map[i][0],map[i][1]); } }
    }
  }
  copyfix(); window.addEventListener('load',copyfix);
  function stripCredits(){
    var ps=document.querySelectorAll('p');
    for(var i=0;i<ps.length;i++){
      var t=(ps[i].textContent||'').trim();
      if(t.indexOf('Photo:')===0||t.indexOf('Photo :')===0){ ps[i].parentNode.removeChild(ps[i]); }
    }
  }
  function credits(){
    var f=document.querySelector('footer'); if(!f) return;
    if(f.querySelector('[data-vc]')) return;
    var a=document.createElement('a');
    a.href='/veloce/credits/'; a.setAttribute('data-vc','1');
    a.textContent=(document.documentElement.getAttribute('dir')==='rtl')?'حقوق الصور':'Image credits';
    a.style.cssText='display:inline-flex;align-items:center;min-height:44px;margin-top:14px;color:rgba(255,255,255,.55);font-size:11px;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.18)';
    var host=f.querySelector('.shell')||f; host.appendChild(a);
  }
  stripCredits(); credits(); window.addEventListener('load',function(){stripCredits();credits();});
  function isRtl(){ return document.documentElement.getAttribute('dir')==='rtl'; }
  function inertContacts(){
    var as=document.querySelectorAll('a[href^="tel:"],a[href*="wa.me"],a[href^="mailto:"],a[data-demo-link]');
    for(var i=0;i<as.length;i++){
      var a=as[i];
      if(a.getAttribute('data-inert')==='1') continue;
      a.removeAttribute('href');
      a.setAttribute('data-inert','1');
      a.setAttribute('role','button');
      a.setAttribute('aria-disabled','true');
      a.style.cursor='default';a.style.textDecoration='none';a.style.opacity='.85';
      a.title=isRtl()?'عنصر عرض في نسخة تجريبية':'Placeholder contact detail on a demo build';
      a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();});
    }
  }
  function demoNotice(){
    var f=document.querySelector('footer'); if(!f) return;
    if(f.querySelector('[data-demo-note]')) return;
    var p=document.createElement('p'); p.setAttribute('data-demo-note','1');
    p.textContent=isRtl()
      ? 'نسخة تجريبية: أرقام الهاتف وواتساب والبريد المعروضة هنا عناصر عرض فقط، ولا تتصل بأحد.'
      : 'Demo build: the phone, WhatsApp and email shown on this site are placeholders and do not connect.';
    p.style.cssText='max-width:46ch;margin-top:10px;color:rgba(255,255,255,.45);font-size:11px;line-height:1.5';
    var host=f.querySelector('.shell')||f; host.appendChild(p);
  }
  inertContacts(); demoNotice();
  window.addEventListener('load',function(){inertContacts();demoNotice();});
  var inN=0,it=setInterval(function(){inertContacts();demoNotice();if(++inN>40)clearInterval(it);},250);

  var sn=0,st=setInterval(function(){stripCredits();credits();if(++sn>40)clearInterval(st);},250);

  var cn=0,ct=setInterval(function(){copyfix();if(++cn>40)clearInterval(ct);},250);
})();

/* ---- mobile menu: dependency-free, works with or without React ---- */
(function(){
  function isAr(){ return document.documentElement.getAttribute('dir')==='rtl'; }
  function L(){ return isAr()
    ? {menu:'القائمة', close:'إغلاق', call:'اتصل بنا', wa:'واتساب', lang:'English'}
    : {menu:'Menu', close:'Close', call:'Call us', wa:'WhatsApp', lang:'العربية'}; }
  var css=[
    '.vm-ov{position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .18s ease}',
    '.vm-ov[data-open="1"]{opacity:1;pointer-events:auto}',
    '.vm-panel{position:fixed;z-index:9999;inset:0;background:#08080a;padding:18px 18px 28px;transform:translateY(-102%);transition:transform .22s ease;height:100dvh;overflow:auto;-webkit-overflow-scrolling:touch}',
    '.vm-panel[data-open="1"]{transform:translateY(0)}',
    '.vm-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px}',
    '.vm-brand{font:600 13px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#fff}',
    '.vm-close{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;background:none;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer}',
    '.vm-list{list-style:none;margin:8px 0 0;padding:0}',
    '.vm-list a{display:flex;align-items:center;min-height:48px;padding:0 2px;color:#fff;text-decoration:none;font:500 15px/1.2 ui-sans-serif,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,.10)}',
    '.vm-list a[data-active="true"]{color:#E32636}',
    '.vm-acts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}',
    '.vm-acts a{min-height:48px;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;font:600 12px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.10em;text-transform:uppercase;border:1px solid rgba(255,255,255,.28);color:#fff}',
    '.vm-acts a.vm-wa{background:#E32636;border-color:#E32636}',
    '.vm-cta{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:10px;background:#fff;color:#08080a;text-decoration:none;font:600 12px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.10em;text-transform:uppercase}',
    '.vm-lang{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:10px;color:rgba(255,255,255,.75);text-decoration:none;font:500 12px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;border:1px solid rgba(255,255,255,.14)}'
  ].join('');
  function ensure(){
    var hdr=document.querySelector('header.site-header');
    if(!hdr) return;
    if(!document.getElementById('vm-style')){
      var st=document.createElement('style'); st.id='vm-style'; st.textContent=css; document.head.appendChild(st);
    }
    var btn=hdr.querySelector('button[aria-label="Open menu"]');
    if(!btn) return;
    if(btn.getAttribute('data-vm')==='1') return;
    var fresh=btn.cloneNode(true);
    fresh.setAttribute('data-vm','1');
    fresh.setAttribute('aria-expanded','false');
    fresh.setAttribute('aria-controls','vm-panel');
    fresh.setAttribute('aria-label',L().menu);
    fresh.style.minWidth='44px'; fresh.style.minHeight='44px';
    fresh.style.display='inline-flex'; fresh.style.alignItems='center'; fresh.style.justifyContent='center';
    btn.parentNode.replaceChild(fresh,btn);

    var ov=document.createElement('div'); ov.className='vm-ov'; ov.id='vm-ov';
    var panel=document.createElement('div'); panel.className='vm-panel'; panel.id='vm-panel';
    panel.setAttribute('role','dialog'); panel.setAttribute('aria-modal','true'); panel.setAttribute('aria-label',L().menu);

    var txt=L();
    var html='<div class="vm-top"><span class="vm-brand">VELOCE</span>'+
      '<button class="vm-close" type="button" aria-label="'+txt.close+'">&times;</button></div><ul class="vm-list">';
    var links=hdr.querySelectorAll('nav a');
    for(var i=0;i<links.length;i++){
      var a=links[i];
      html+='<li><a href="'+a.getAttribute('href')+'" data-active="'+(a.getAttribute('data-active')||'false')+'">'+a.textContent.trim()+'</a></li>';
    }
    html+='</ul><div class="vm-acts">'+
      '<a class="vm-call" data-demo-link="1" role="button" aria-disabled="true">'+txt.call+'</a>'+
      '<a class="vm-wa" data-demo-link="1" role="button" aria-disabled="true">'+txt.wa+'</a></div>';
    var cta=hdr.querySelector('a.btn');
    if(cta) html+='<a class="vm-cta" href="'+cta.getAttribute('href')+'">'+cta.textContent.trim()+'</a>';
    var lang=hdr.querySelector('a[aria-label="Switch language"]');
    if(lang) html+='<a class="vm-lang" href="'+lang.getAttribute('href')+'">'+txt.lang+'</a>';
    panel.innerHTML=html;

    document.body.appendChild(ov); document.body.appendChild(panel);

    function open(){
      ov.setAttribute('data-open','1'); panel.setAttribute('data-open','1');
      fresh.setAttribute('aria-expanded','true');
      document.documentElement.style.overflow='hidden';
      var first=panel.querySelector('a,button'); if(first&&first.focus) first.focus();
    }
    function close(){
      ov.setAttribute('data-open','0'); panel.setAttribute('data-open','0');
      fresh.setAttribute('aria-expanded','false');
      document.documentElement.style.overflow='';
    }
    fresh.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation();
      (panel.getAttribute('data-open')==='1')?close():open(); });
    ov.addEventListener('click',close);
    panel.querySelector('.vm-close').addEventListener('click',close);
    var anchors=panel.querySelectorAll('a');
    for(var j=0;j<anchors.length;j++) anchors[j].addEventListener('click',close);
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  }
  ensure();
  document.addEventListener('DOMContentLoaded',ensure);
  window.addEventListener('load',ensure);
  var n=0,t=setInterval(function(){ensure();if(++n>40)clearInterval(t);},250);
})();
