const p = document.getElementById('preview');
if (p) {
  const v = id => document.getElementById(id).value;
  const icon = n => `<i class="ic ic-${n}"></i>`;
  const render = () => {
    const state = v('state'), content = v('content');
    p.className = `btn ${v('size')} ${v('style')}` +
      (content === 'only-icon' ? ' only' : '') +
      (state === 'default' || state === 'disabled' ? '' : ' is-' + state);
    p.disabled = state === 'disabled';
    p.innerHTML = {
      'only-text': 'Отправить',
      'right-icon': 'Отправить' + icon('download'),
      'left-icon': icon('download') + 'Отправить',
      'only-icon': icon('plus')
    }[content];
    p.setAttribute('aria-label', content === 'only-icon' ? 'Добавить' : 'Отправить');
  };
  document.querySelectorAll('.panel select').forEach(s => s.addEventListener('change', render));
}
