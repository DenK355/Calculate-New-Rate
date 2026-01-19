'use strict'

/**
 * Рассчитывает новый рейтинг победителя после встречи с соперником.
 *
 * @param {number} winnerRating - рейтинг победителя
 * @param {number} loserRating - рейтинг проигравшего
 * @returns {number} Новый рейтинг победителя (округлён до десятых)
 */
 function calculateWinnerRating(winnerRating, loserRating) {
    // Защита от некорректного ввода
    if (
      typeof winnerRating !== 'number' ||
      typeof loserRating !== 'number' ||
      winnerRating < 0 ||
      loserRating < 0
    ) {
      return 0;
    }
  
    // Особые правила
    if (winnerRating === 0) {
      return roundToTenth(loserRating);
    }
  
    if (loserRating === 0) {
      return roundToTenth(winnerRating);
    }
  
    let bonus = 0;
  
    if (winnerRating >= loserRating) {
      const diff = winnerRating - loserRating;
  
      if (diff <= 2) {
        bonus = 2;
      } else if (diff < 20) {
        bonus = 1;
      } else {
        bonus = 0;
      }
    } else {
      bonus = (loserRating - winnerRating + 5) / 3;
    }
  
    return roundToTenth(winnerRating + bonus);
  }
  
  /**
   * Округляет число до десятых
   *
   * @param {number} value
   * @returns {number}
   */
  function roundToTenth(value) {
    return Math.round(value * 10) / 10;
  }

  calculateWinnerRating(10, 10);