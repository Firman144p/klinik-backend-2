// Script for doctor card expand/close and animation
// Author: Copilot

document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.doctor-card');
  let expandedCard = null;

  function closeAllCards() {
    cards.forEach(card => card.classList.remove('expanded'));
    expandedCard = null;
  }

  cards.forEach(card => {
    card.addEventListener('click', function (e) {
      // Prevent bubbling to container
      e.stopPropagation();
      if (expandedCard === card) {
        card.classList.remove('expanded');
        expandedCard = null;
      } else {
        closeAllCards();
        card.classList.add('expanded');
        expandedCard = card;
      }
    });
    // Hover scale effect
    card.addEventListener('mouseenter', function () {
      card.classList.add('hovered');
    });
    card.addEventListener('mouseleave', function () {
      card.classList.remove('hovered');
    });
  });

  // Click outside to close
  document.addEventListener('click', function (e) {
    if (expandedCard && !expandedCard.contains(e.target)) {
      closeAllCards();
    }
  });
});
