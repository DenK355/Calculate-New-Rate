'use strict'

/**
 * @param {number} winnerRating - рейтинг победителя
 * @param {number} loserRating - рейтинг проигравшего
 * @returns {number} новый рейтинг победителя
 */
 function newRate(winnerRating, loserRating) {

  // неверный ввод
  if (winnerRating < 0 || loserRating < 0) {
    return NaN;
  }

  if (winnerRating === 0) {
    return Number(loserRating.toFixed(1));
  }

  if (loserRating === 0) {
    return Number(winnerRating.toFixed(1));
  }

  const diff = winnerRating - loserRating;

  if (diff >= 0) {
    const result =
      diff <= 2 ? winnerRating + 2 :
      diff < 20 ? winnerRating + 1 :
      winnerRating;

    return Number(result.toFixed(1));
  }

  const result = winnerRating + (loserRating - winnerRating + 5) / 3;
  return Number(result.toFixed(1));
}

console.log(newRate(130, 110)); 
console.log(newRate(110, 120)); 
console.log(newRate(90, 105)); 
console.log(newRate(160, 100)); 
console.log(newRate(130, 180)); 
console.log(newRate(0, 0)); 
console.log(newRate(-105, -100)); 
console.log(newRate(0, 110)); 
console.log(newRate(100, 0)); 