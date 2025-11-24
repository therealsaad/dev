document.addEventListener('DOMContentLoaded', function() {
    const html = document.documentElement;
  
    /* Language Toggle */
    function setLang(lang) {
      document.querySelectorAll('[data-en]').forEach(el => el.textContent = el.getAttribute('data-' + lang));
      if(lang === 'ar') {
        html.setAttribute('dir','rtl'); html.lang='ar';
        document.querySelectorAll('.lang-btn').forEach(b=>b.classList.remove('active'));
        document.querySelectorAll('#arBtn,#arBtnTop').forEach(b=>b?.classList.add('active'));
      } else {
        html.setAttribute('dir','ltr'); html.lang='en';
        document.querySelectorAll('.lang-btn').forEach(b=>b.classList.remove('active'));
        document.querySelectorAll('#enBtn,#enBtnTop').forEach(b=>b?.classList.add('active'));
      }
    }
    ['enBtn','arBtn','enBtnTop','arBtnTop'].forEach(id=>{
      const el=document.getElementById(id); if(el) el.addEventListener('click',()=>setLang(id.includes('en')?'en':'ar'));
    });
    setLang('en');
  
    /* Pillars / Tabs */
    const pillarBtns = document.querySelectorAll('.pillar-btn');
    const panels = document.querySelectorAll('.pillar-panel');
    pillarBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        pillarBtns.forEach(b=>b.classList.remove('active'));
        panels.forEach(p=>p.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById(btn.dataset.target);
        if(panel) panel.classList.add('active');
      });
    });
  
    /* Mobile Menu */
    const menuToggle = document.getElementById('menuToggle');
    if(menuToggle){
      menuToggle.addEventListener('click', ()=>{
        const navLeft = document.querySelector('.nav-left');
        if(!navLeft) return;
        const isOpen = navLeft.style.display==='flex';
        navLeft.style.display = isOpen ? 'none' : 'flex';
        navLeft.style.flexDirection = 'column';
        navLeft.style.background='rgba(0,0,0,0.08)';
        navLeft.style.position='absolute';
        navLeft.style.top='64px';
        navLeft.style.left='12px';
        navLeft.style.padding='10px';
        navLeft.style.borderRadius='8px';
        menuToggle.setAttribute('aria-expanded', !isOpen);
      });
    }
  
    /* Simple Entrance Animations */
    window.addEventListener('load', ()=>{
      document.querySelectorAll('.hero-content, .section, .site-footer').forEach((el,i)=>{
        el.style.opacity=0;
        setTimeout(()=>{
          el.style.transition='opacity 600ms ease, transform 600ms ease';
          el.style.opacity=1;
          el.style.transform='translateY(0)';
        }, 150*i);
      });
    });
  
    /* Contact Form Demo */
    document.querySelectorAll('.contact-form').forEach(form=>{
      form.addEventListener('submit', e=>{
        e.preventDefault();
        alert('Thanks — demo submit');
        form.reset();
      });
    });
  
  });
  // Sustainability fade-in animation
window.addEventListener('load', ()=>{
    document.querySelectorAll('.big-tile, .card, .partner-box').forEach((el,i)=>{
      el.style.opacity=0;
      setTimeout(()=>{
        el.style.transition='opacity 600ms ease, transform 600ms ease';
        el.style.opacity=1;
        el.style.transform='translateY(0)';
      }, 100*i);
    });
  });
  