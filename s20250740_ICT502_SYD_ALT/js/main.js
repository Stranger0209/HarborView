/* reveal on scroll */
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, {threshold: 0.15});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

/* Mobile nav */
const btn = document.querySelector('.nav-toggle');
const navEl = document.getElementById('primary-nav');
if(btn){
  btn.addEventListener('click', ()=>{
    const expanded = btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded', String(!expanded));
    navEl.classList.toggle('open');
  });
}

/* Appointment form */
const appt = document.getElementById('appt-form');
if(appt){
  appt.addEventListener('submit', (e)=>{
    e.preventDefault();
    const status = appt.querySelector('.form-status');
    const ids = ['name','email','phone','date'];
    for(const id of ids){
      const el = appt.querySelector('#'+id);
      if(!el || !el.value){
        status.textContent = 'Please fill all required fields.';
        status.style.color = '#b00020';
        return;
      }
    }
    status.textContent = 'Thanks! We will confirm your request.';
    status.style.color = '#1e4fc7';
    appt.reset();
  });
}

/* Contact form with EmailJS fallback */
const contact = document.getElementById('contact-form');
if(contact){
  contact.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const status = contact.querySelector('.form-status');
    const name = document.getElementById('cname').value.trim();
    const email = document.getElementById('cemail').value.trim();
    const message = document.getElementById('cmessage').value.trim();
    if(!name || !email || !message){
      status.textContent = 'Please complete all fields.';
      status.style.color = '#b00020';
      return;
    }
    status.textContent = 'Sending...';

    const EMAILJS_PUBLIC_KEY = '';
    const SERVICE_ID = '';
    const TEMPLATE_ID = '';

    if(EMAILJS_PUBLIC_KEY && SERVICE_ID && TEMPLATE_ID && window.emailjs){
      try{
        emailjs.init(EMAILJS_PUBLIC_KEY);
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
          from_name: name, reply_to: email, message: message
        });
        status.textContent = 'Email sent!';
        status.style.color = '#1e4fc7';
        contact.reset();
      }catch(err){
        console.error(err);
        status.textContent = 'Could not send via EmailJS. Opening your email app...';
        status.style.color = '#b00020';
        window.location.href = `mailto:care@harborview.example?subject=Website%20Enquiry&body=${encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")")}`;
      }
    }else{
      window.location.href = `mailto:care@harborview.example?subject=Website%20Enquiry&body=${encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")")}`;
      status.textContent = 'Opening your email app...';
    }
  });
}
