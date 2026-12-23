const find = selector => document.querySelector(selector);
const note = find('#moment');
const message = find('#status');
const key = 'delight.note.v1';
function updateNote(action) {
  try {
    if (action === 'save') {
      if (!note.value.trim()) {
        message.textContent = 'Write a moment first.';
        note.focus();
        return;
      }
      localStorage.setItem(key, note.value);
    }
    if (action === 'delete') localStorage.removeItem(key);
    note.value = localStorage.getItem(key) || '';
    find('#save').hidden = false;
    find('#clear').hidden = !note.value;
    message.textContent = note.value ? 'Saved in this browser only.' :
      action === 'delete' ? 'Note deleted.' : 'Your note stays in this browser when you save it.';
  } catch {
    message.textContent = 'Storage unavailable. Copy your note before leaving.';
  }
}
updateNote('load');
note.oninput = () => message.textContent = 'Unsaved changes.';
find('#save').onclick = () => updateNote('save');
find('#clear').onclick = () => updateNote('delete');

// Compare the medieval and modern spellings.
const gh = find('#gh');
gh.hidden = false;
gh.onclick = () => {
  const letters = find('#letters');
  letters.hidden = !letters.hidden;
  gh.textContent = letters.hidden ? 'Restore “gh”' : 'Remove “gh”';
  find('#history').textContent = letters.hidden ?
    'Delit was an English spelling around 1200.' : 'The silent “gh” arrived in the 1500s.';
};

// Each tile stays in the same keyboard position when its letter changes.
let word = [...'delight'];
let selected = -1;
const tiles = find('#tiles');
tiles.textContent = '';
const buttons = word.map((_, i) => {
  const button = document.createElement('button');
  button.onclick = () => {
    if (selected === -1) selected = i;
    else {
      [word[selected],word[i]] = [word[i],word[selected]];
      selected = -1;
    }
    render();
  };
  tiles.append(button);
  return button;
});
function render() {
  buttons.forEach((button,i) => {
    button.textContent = word[i];
    button.setAttribute('aria-pressed',String(selected === i));
    button.setAttribute('aria-label',word[i] + ', position ' + (i+1));
  });
  find('#result').textContent = selected !== -1 ?
    word[selected] + ' selected. Pick another letter to swap.' :
    word.join('') === 'lighted' ? 'Lighted! Seven letters, two words. The sun lighted the room.' :
    word.join('') + ' · Choose two letters to swap them.';
}
find('#controls').hidden = false;
find('#mix').onclick = () => {
  for (let i=word.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [word[i],word[j]] = [word[j],word[i]];
  }
  selected = -1;
  render();
};
function setWord(value) {
  word = [...value];
  selected = -1;
  render();
}
find('#solve').onclick = () => setWord('lighted');
find('#reset').onclick = () => setWord('delight');
render();
