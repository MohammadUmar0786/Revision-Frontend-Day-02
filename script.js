const quotes = [
  "Small steps taken daily lead to big results.",
  "Consistency beats motivation every time.",
  "Learn the rules, then break them the right way.",
  "Progress matters more than perfection.",
  "Your future self will thank you for today’s effort.",
  "Mistakes are proof that you are trying.",
  "Focus on improvement, not comparison.",
  "Discipline is choosing what you want most over what you want now.",
  "Great things take time, stay patient.",
  "Show up every day, even when it feels hard."
];

const button = document.querySelector('button');
const para = document.querySelector('p');

button.addEventListener('click',()=>{

    // Random quotes:
    const index = Math.floor(Math.random()*quotes.length);
    para.innerText = quotes[index];

    // Random BgColor (Based On RGB):
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);

    document.body.style.backgroundColor = `rgb(${r}, ${g},${b})`; // rgb is a string, not a fn or method, that's why written in this way(Need to re)
    para.style.color = `rgb(${r}, ${g},${b})`;

})
