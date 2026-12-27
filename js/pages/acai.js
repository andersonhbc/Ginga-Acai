/* What is açaí: pronounces "açaí" with a pt-BR speech synthesis voice. */
window.Ginga = window.Ginga || {};

Ginga.initPage = () => {
  const { $, replay } = Ginga.utils;
  const button = $('[data-say-acai]');

  button.addEventListener('click', () => {
    replay(button, 'is-playing');
    if (!('speechSynthesis' in window)) return;
    const speech = new SpeechSynthesisUtterance('açaí');
    speech.lang = 'pt-BR';
    speech.rate = 0.75;
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
  });
};
