const form = document.getElementById('card-form');
const topicInput = document.querySelector('#topic');
const descInput = document.querySelector('#description');
const cardsContainer = document.getElementById('cards-container');
const adviceContainer = document.getElementById('advice-container');


async function getMotivationalAdvice() {
    try {
        const response = await fetch('https://api.adviceslip.com/advice');
        
        if (!response.ok) throw new Error('Erro na conexão');

        const data = await response.json();
        adviceContainer.innerText = `💡 "${data.slip.advice}"`;
    } catch (error) {
        console.error('Erro ao buscar conselho:', error);
        adviceContainer.innerText = '💡 O sucesso é a soma de pequenos esforços repetidos dia após dia.';
    }
}

// Carregar conselho ao iniciar
window.addEventListener('load', getMotivationalAdvice);


form.addEventListener('submit', function(event) {
    event.preventDefault();

    const topicValue = topicInput.value;
    const descValue = descInput.value;

    if (topicValue.trim() === '' || descValue.trim() === '') {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    createCard(topicValue, descValue);
    
    form.reset();
    topicInput.focus();
});

function createCard(title, text) {
    const card = document.createElement('article');
    card.classList.add('study-card');

    
    card.innerHTML = `
        <h3>${title}</h3>
        <p>${text}</p>
        <button class="delete-btn">Remover</button>
    `;

    card.querySelector('.delete-btn').addEventListener('click', function() {
        card.remove();
    });

    cardsContainer.appendChild(card);
}