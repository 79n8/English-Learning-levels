function checkAnswer(button, correct) {
  const buttons = document.querySelectorAll('.answer');
  buttons.forEach(btn => btn.disabled = true);

  if (correct) {
    button.classList.add('correct');
  } else {
    button.classList.add('wrong');
  }
}

function showTranslation() {
  const translation = document.getElementById('translation');
  translation.style.display = 'block';
  translation.innerHTML = 'الجواب الصحيح يعني: أنا أقرأ كتابًا.';
}
