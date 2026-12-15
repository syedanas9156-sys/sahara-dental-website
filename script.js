const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.textContent = isOpen ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('whatsappForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = document.getElementById('patientName').value.trim();
  const phone = document.getElementById('patientPhone').value.trim();
  const care = document.getElementById('careType').value;
  const date = document.getElementById('visitDate').value || 'Not specified';
  const message = document.getElementById('patientMessage').value.trim() || 'No additional message';
  const text = `Hello Sahara Complete Dental Care, I would like to make an appointment / enquiry.\n\nName: ${name}\nMobile: ${phone}\nEnquiry: ${care}\nPreferred date: ${date}\nMessage: ${message}`;
  window.open(`https://wa.me/917249776477?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});
