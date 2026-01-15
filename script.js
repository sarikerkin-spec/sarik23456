// script.js
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('go-to-services');
  
  if (btn) {
    btn.addEventListener('click', () => {
      window.location.href = 'server.html';
    });
  }
});

// script.js — добавь в конец
document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.step');
  const cards = document.querySelectorAll('.res-card');

  steps.forEach(step => {
    step.addEventListener('mouseenter', () => {
      const res = step.dataset.res;
      
      steps.forEach(s => s.classList.remove('active'));
      cards.forEach(c => c.classList.remove('active'));
      
      step.classList.add('active');
      document.querySelector(`.res-card[data-res="${res}"]`).classList.add('active');
    });
  });

  // По умолчанию активен первый
  steps[0].classList.add('active');
  cards[0].classList.add('active');
});

// Аккордеон FAQ
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    
    // Закрываем все открытые
    document.querySelectorAll('.faq-item.active').forEach(el => {
      if (el !== item) el.classList.remove('active');
      el.querySelector('.faq-icon').textContent = '+';
    });
    
    // Открываем/закрываем текущий
    item.classList.toggle('active');
    const icon = question.querySelector('.faq-icon');
    icon.textContent = item.classList.contains('active') ? '–' : '+';
  });
});