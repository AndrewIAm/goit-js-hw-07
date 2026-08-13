function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const inp = document.querySelector('#text-input');
const btn = document.querySelector('#apply-btn');
const outp = document.querySelector('#preview-box');

btn.addEventListener('click', doing);
function doing() {
  const input = inp.value.trim();
  if (!input) {
    console.log('Будь ласка, введіть текст!');
    return;
  }
  console.log(input);
  outp.textContent = input;
  inp.value = '';
  outp.style.backgroundColor = getRandomHexColor();
  outp.style.color = getRandomHexColor();
}

const noteInp = document.querySelector('#note-input');
const noteBtn = document.querySelector('#add-btn');
const noteOutp = document.querySelector('#notes-list');
const count = document.querySelector('#count');

noteBtn.addEventListener('click', addNote);
function addNote() {
  if (!noteInp.value.trim()) {
    console.log('Будь ласка, введіть текст нотатки!');
    return;
  }

  const noteItem = document.createElement('li');
  noteItem.textContent = noteInp.value.trim();
  noteOutp.appendChild(noteItem);
  noteInp.value = '';
  count.textContent = noteOutp.children.length;
}
