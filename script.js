/* Blossom — script.js
   Handles navigation between pages, form submissions, and dynamic customization logic.
*/

document.addEventListener('DOMContentLoaded', () => {
  // Page elements
  const pages = Array.from(document.querySelectorAll('.page'));
  const showPage = id => {
    pages.forEach(p => p.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    window.scrollTo({top:0,behavior:'smooth'});
  };

  // Utility to get current booking category stored in memory
  const appState = { bookingCategory: '' };

  // Header buttons
  document.getElementById('btn-signup').addEventListener('click', () => showPage('page2'));
  document.getElementById('signup-cta').addEventListener('click', () => showPage('page2'));
  document.getElementById('nav-home').addEventListener('click', () => showPage('page1'));
  document.getElementById('to-home').addEventListener('click', () => showPage('page1'));
  document.getElementById('explore-cta').addEventListener('click', () => showPage('page3'));

  // Page1 back-to-home just in case
  document.getElementById('back-to-home')?.addEventListener('click', () => showPage('page1'));

  // PAGE 2 — Info form submit -> page3
  const infoForm = document.getElementById('info-form');
  infoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Basic validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    if (!name || !email || !phone) {
      alert('Please complete all fields to continue.');
      return;
    }
    // Could store user info to appState if needed
    appState.user = { name, email, phone };
    showPage('page3');
  });

  // PAGE 3 -> Continue to booking (page4)
  document.getElementById('to-booking').addEventListener('click', () => showPage('page4'));
  document.getElementById('to-page2').addEventListener('click', () => showPage('page2'));

  // PAGE 4 -> Booking form to page5
  const bookingForm = document.getElementById('booking-form');
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = document.getElementById('booking-category').value;
    appState.bookingCategory = cat;
    // store other fields if needed
    appState.prefDate = document.getElementById('pref-date').value;
    appState.budget = document.getElementById('budget').value;
    if (!cat) { alert('Please select a category.'); return; }
    // Configure customization options based on category
    configureCustomization(cat);
    showPage('page5');
  });
  document.getElementById('back-to-events').addEventListener('click', () => showPage('page3'));

  // PAGE 5 - customization logic
  const colorOptions = Array.from(document.querySelectorAll('.color-swatch'));
  let chosenColor = '';
  colorOptions.forEach(s => s.addEventListener('click', (e) => {
    colorOptions.forEach(x => x.classList.remove('active'));
    s.classList.add('active');
    chosenColor = s.dataset.color;
  }));

  // Show/hide decoration options depending on category
  function configureCustomization(category) {
    const decorateBox = document.getElementById('decoration-checkboxes');
    // Reset
    decorateBox.innerHTML = '';
    const createCheckbox = (val, label) => {
      const lab = document.createElement('label');
      lab.className = 'checkbox';
      lab.innerHTML = `<input type="checkbox" value="${val}"> ${label}`;
      return lab;
    };

    // For Birthday / Anniversary: Color Theme + Flowers option
    if (/Birthday|Anniversary/i.test(category)){
      decorateBox.appendChild(createCheckbox('flowers','Flowers'));
      decorateBox.appendChild(createCheckbox('lights','Special Lights'));
      decorateBox.appendChild(createCheckbox('photo-booth','Photo Booth'));
      decorateBox.appendChild(createCheckbox('table-decor','Music'));
    }
    // For Festival / Wedding: Color Theme only (add lights)
    else if (/Festival|Wedding/i.test(category)){
      decorateBox.appendChild(createCheckbox('lights','Special Lights'));
      decorateBox.appendChild(createCheckbox('traditional-decor','Traditional Decor'));
    }
    // Social Gatherings: Balloon option
    else if (/Social/i.test(category)){
      decorateBox.appendChild(createCheckbox('balloons','Balloons'));
      decorateBox.appendChild(createCheckbox('music','Live Music'));
    }
    // Other categories: some defaults
    else{
      decorateBox.appendChild(createCheckbox('basic-decor','Basic Decor'));
      decorateBox.appendChild(createCheckbox('catering','Catering'));
    }
  }

  // Save customization and go to partners (page6)
  const customizeForm = document.getElementById('customize-form');
  customizeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const checked = Array.from(document.querySelectorAll('#decoration-checkboxes input:checked')).map(i=>i.value);
    appState.custom = {
      color: chosenColor || null,
      decorations: checked,
      request: document.getElementById('custom-req').value.trim()
    };
    showPage('page6');
  });
  document.getElementById('back-to-booking').addEventListener('click', () => showPage('page4'));

  // PAGE 6 -> continue to thank you
  document.getElementById('to-thanks').addEventListener('click', () => showPage('page7'));
  document.getElementById('back-to-custom').addEventListener('click', () => showPage('page5'));

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Small accessibility: keyboard navigation for color swatches
  colorOptions.forEach((el, i) => {
    el.setAttribute('tabindex','0');
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') el.click(); });
  });

  // Initialize: set homepage active
  showPage('page1');

  // Optional: if user arrives via URL hash like #page4
  const hash = window.location.hash.replace('#','');
  if (hash && document.getElementById(hash)) showPage(hash);
});