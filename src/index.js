'use strict'

/**
 * @param {number} winnerRating - рейтинг победителя
 * @param {number} loserRating - рейтинг проигравшего
 * @returns {number} новый рейтинг победителя
 */
function newRate(winnerRating, loserRating) {

  if (winnerRating < 0 || loserRating < 0){

    return 0;

  } 

  if (winnerRating === 0){

    return Number(loserRating.toFixed(1));

  } else if (loserRating === 0) {

    return Number(winnerRating.toFixed(1));

  }

  const difference = winnerRating - loserRating;
  let newRating;

  if (difference >= 0) {

    if (difference <= 2) {

      newRating = winnerRating + 2;

    }else if (difference < 20) {

      newRating = winnerRating + 1;

    } 
    else {

      newRating = winnerRating;

    } 

  } else {

    const bonus = (loserRating - winnerRating + 5) / 3;
    newRating = winnerRating + bonus;
  }

  return Number(newRating.toFixed(1));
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