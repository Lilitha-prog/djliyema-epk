// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile menu
function openMenu() { document.getElementById('mobileNav').classList.add('open'); }
function closeMenu() { document.getElementById('mobileNav').classList.remove('open'); }

// Scroll fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

const bookingEndpoint = '/api/bookings';
const bookingEmail = 'liyemamorgweni7@gmail.com';

function buildBookingPayload(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function openMailFallback(data) {
  const fallbackName = data.name || 'Website Visitor';
  const subject = encodeURIComponent('Booking Enquiry from ' + fallbackName);
  const body = encodeURIComponent([
    'Name: ' + (data.name || ''),
    'Email: ' + (data.email || ''),
    'Phone: ' + (data.phone || ''),
    'Event Type: ' + (data.eventType || ''),
    'Event Date & Location: ' + (data.eventDetails || ''),
    '',
    data.message || ''
  ].join('\n'));
  window.location.href = 'mailto:' + bookingEmail + '?subject=' + subject + '&body=' + body;
}

async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submit = form.querySelector('.btn-submit');
  const status = document.getElementById('formStatus');
  const data = buildBookingPayload(form);

  status.className = 'form-status';
  status.textContent = 'Sending enquiry...';
  submit.disabled = true;

  try {
    const res = await fetch(bookingEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) throw new Error('Booking endpoint unavailable');

    status.className = 'form-status success';
    status.textContent = 'Thanks. Your booking enquiry has been sent.';
    form.reset();
  } catch (err) {
    status.className = 'form-status error';
    status.textContent = 'Opening email fallback to complete the enquiry.';
    openMailFallback(data);
  } finally {
    submit.disabled = false;
  }
}