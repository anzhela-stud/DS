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
    const counter = document.getElementById('counter');
    counter.disabled = content === 'only-icon';
    if (counter.checked && !counter.disabled) {
      const n = '<span class="counter">1</span>';
      p.innerHTML = content === 'left-icon'
        ? icon('download') + 'Отправить' + n
        : 'Отправить' + n + (content === 'right-icon' ? icon('download') : '');
    }
    content === 'only-icon' ? p.setAttribute('aria-label', 'Добавить') : p.removeAttribute('aria-label');
  };
  document.getElementById('counter').addEventListener('change', render);
  document.querySelectorAll('.panel select').forEach(select => {
    select.addEventListener('change', render);
    dropdown(select);
  });
  render();
}

// Выпадающий список по макету: открытие, набор текста, выбор мышью и клавиатурой
function dropdown(select) {
  const box = select.parentElement;
  const input = document.createElement('input');
  const list = document.createElement('ul');
  const options = [...select.options];
  let items = [], cur = -1;
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-expanded', 'false');
  input.autocomplete = 'off';
  list.setAttribute('role', 'listbox');
  box.append(input, list);
  const current = () => select.options[select.selectedIndex].text;
  input.value = current();

  const draw = query => {
    items = options.filter(o => o.text.toLowerCase().startsWith(query.toLowerCase()));
    cur = query && items.length ? 0 : -1;
    list.replaceChildren(...items.map(o => {
      const li = document.createElement('li');
      const b = document.createElement('b');
      b.textContent = o.text.slice(0, query.length);
      li.append(b, o.text.slice(query.length));
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', o.selected);
      li.onmousedown = e => { e.preventDefault(); choose(o); };
      return li;
    }));
    mark();
  };
  const mark = () => [...list.children].forEach((li, i) => li.classList.toggle('cur', i === cur));
  const toggle = open => {
    box.classList.toggle('open', open);
    input.setAttribute('aria-expanded', open);
  };
  const open = () => { draw(''); toggle(true); input.select(); };
  const close = () => { toggle(false); input.value = current(); };
  const choose = o => {
    select.value = o.value;
    select.dispatchEvent(new Event('change'));
    close();
  };

  input.onclick = open;
  input.onblur = close;
  input.oninput = () => { draw(input.value); toggle(true); };
  input.onkeydown = e => {
    const isOpen = box.classList.contains('open');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) open();
      cur = Math.max(0, Math.min(items.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1)));
      mark();
      list.children[cur]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      isOpen && items[cur] ? choose(items[cur]) : open();
    } else if (e.key === 'Escape') {
      close();
    }
  };
}
