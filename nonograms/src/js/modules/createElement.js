export class CreateElement {
  blockTwo = document.getElementById('block-two');
  levels = null;
  hintsTop = [];
  hintsLeft = [];

  constructor(levels) {
    this.levels = levels;

    this.createGameField(this.levels);
    this.createHintsLeft(this.hintsLeft);

  }

  createGameField(levels) {
    
    const gameField = document.createElement('div');
    gameField.classList.add('gameField');

    let count = 0;

    for (let i = 0; i < levels.length; i++) {
      let oneHintString = [];
      for (let t = 0; t < levels[i].length; t++) {
        if (Array.isArray(levels[i][t])) {
          this.createGameField(levels[i])
          break;
        }
        let point = document.createElement('div');
        point.classList.add('point');
        point.innerHTML = levels[i][t];

        if (levels[i][t] === 1 && (t + 1) === levels[i].length) {
          count += 1;
          oneHintString.push(count);
          count = 0;
        } else  if (count === 0 && (t + 1) === levels[i].length && oneHintString.length < 1) {
          oneHintString.push(count);
          count = 0;
        } else if (levels[i][t] === 1) {
          count += 1;
        } else if (count !== 0) {
          oneHintString.push(count);
          count = 0;
        }

        gameField.append(point);
        this.blockTwo.append(gameField)
      }
      this.hintsLeft.push(oneHintString);
      console.log(this.hintsLeft)
    }
  }

  createHintsLeft(levels) {
    const hintsLeft = document.createElement('div');
    hintsLeft.classList.add('hintsLeft');
    console.log(levels)

    for (let i = 0; i < levels.length; i++) {
      let hintsLeftString = document.createElement('div');
      hintsLeftString.classList.add('hintsLeftString');

      for (let t = 0; t < levels[i].length; t++) {
        if (Array.isArray(levels[i][t])) {
          this.createHintsLeft(levels[i])
          break;
        }

        let hint = document.createElement('div');
        hint.classList.add('hint');
        hint.innerHTML = levels[i][t];

        hintsLeftString.append(hint);
        hintsLeft.append(hintsLeftString);
        this.blockTwo.append(hintsLeft)
        console.log(this.blockTwo)
      }
    }

  }
}