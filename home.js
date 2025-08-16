// Toggle translation between English and Arabic
const translateBtn = document.getElementById('translateBtn');
const introParagraph = document.querySelector('#intro p');
let isEnglish = true;

translateBtn.addEventListener('click', () => {
  if (isEnglish) {
    introParagraph.textContent = introParagraph.getAttribute('data-ar');
    isEnglish = false;
  } else {
    introParagraph.textContent = introParagraph.getAttribute('data-en');
    isEnglish = true;
  }
});

// Show/hide video section on Watch Video button click
const watchVideoBtn = document.getElementById('watchVideoBtn');
const videoSection = document.getElementById('videoSection');

watchVideoBtn.addEventListener('click', () => {
  if (videoSection.classList.contains('hidden')) {
    videoSection.classList.remove('hidden');
    watchVideoBtn.textContent = 'Hide Video';
  } else {
    videoSection.classList.add('hidden');
    watchVideoBtn.textContent = 'Watch Video';
  }
});