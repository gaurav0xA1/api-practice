// JavaScript file ready for search functionality implementation

const searchInput = document.getElementById('searchInput');
const cardsContainer = document.getElementById('cardsContainer');
const allCards = document.querySelectorAll('.card');
const emojiDisplay = document.getElementById('emojiDisplay');

// Add your search functionality here
searchInput.addEventListener('input', function() {
    console.log(searchInput.value);

    allCards.forEach(function(card){
        console.log(card.textContent);
        if(card.textContent.toLowerCase().includes(searchInput.value.toLowerCase())){
            console.log('same');
            emojiDisplay.textContent = '✅';
        }
        else{
            console.log('not same');
            emojiDisplay.textContent = '❌';

        }
    });
});