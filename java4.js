```javascript
console.log('Blog SENAI carregado com sucesso!');

const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0px)';
  });
});

const searchInput = document.querySelector('.search-box input');

searchInput.addEventListener('keyup', () => {
  console.log('Pesquisando:', searchInput.value);
});
```
