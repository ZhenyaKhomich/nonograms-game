export class CreateElement {
    levels = null;
    gameFieldCount = 0;
    // hintsTop = [];
    // hintsLeft = [];
    linesElement = 1;

  constructor(levels) {
    this.levels = levels;


    
    this.choiceLinesElement();
    this.createBlocks();
    this.createPicture(this.levels);
    this.createHintsLeft();
    // this.createGameField(this.levels);
    // this.createHintsLeft(this.hintsLeft);
  }

  choiceLinesElement() {
    if (this.levels.length === 1) {
      this.linesElement = 1;
    } else if (this.levels.length === 4) {
      this.linesElement = 2;
    } else if (this.levels.length === 9) {
      this.linesElement = 3;
    }
  }

  createPicture(levels) {
    let gameFields = document.querySelectorAll('.gameField');
    // let count = 0;
    
    for (let i = 0; i < levels.length; i++) {
      // let oneHintString = [];
      
      for (let t = 0; t < levels[i].length; t++) {
        if (Array.isArray(levels[i][t])) {
          this.createPicture(levels[i])
          break;
        }

        const point = document.createElement('div');
        point.classList.add('point');
        point.innerHTML = levels[i][t];

        // if (levels[i][t] === 1 && (t + 1) === levels[i].length) {
        //   count += 1;
        //   oneHintString.push(count);
        //   count = 0;
        // } else if (count === 0 && (t + 1) === levels[i].length && oneHintString.length < 1) {
        //   oneHintString.push(count);
        //   count = 0;
        // } else if (levels[i][t] === 1) {
        //   count += 1;
        // } else if (count !== 0) {
        //   oneHintString.push(count);
        //   count = 0;
        // }
      
        gameFields[this.gameFieldCount].append(point);
      }
      
      // this.hintsLeft.push(oneHintString);
    }
    ++this.gameFieldCount;
  }

  createHintsLeft() {
    let gameFields = document.querySelectorAll('.gameField');

    let count = 0;

    const lines = {
      line0: [],
      line1: [],
      line2: [],
      line3: [],
      line4: []
    }

    let line = 0;
    

  for(let i = 0; i < gameFields.length; i++) {


    for(let t = 0; t < gameFields[i].children.length; t++) {
      let value = gameFields[i].children[t].innerText;

      if(t >= 0 && t < 5) {
        line = 0;
      } else if(t >= 5 && t < 10) {
        line = 1;
      } else if(t >= 10 && t < 15) {
        line = 2;
      } else if(t >= 15 && t < 20) {
        line = 3;
      } else if(t >= 20 && t < 25) {
        line = 4;
      }


      
       if(value == 1 && t === 9) {
        ++count;
        lines[`line${line}`].push(count);
        count = 0;
      } else if(value == 1) {
        ++count;
      } else if(value == 0 && count > 0) {
        lines[`line${line}`].push(count);
        count = 0;
      }

    }
   
  }
  console.log(lines)

  }


  // if (levels[i][t] === 1 && (t + 1) === levels[i].length) {
    //           count += 1;
    //           oneHintString.push(count);
    //           count = 0;
    //         } else if (count === 0 && (t + 1) === levels[i].length && oneHintString.length < 1) {
    //           oneHintString.push(count);
    //           count = 0;
    //         } else if (levels[i][t] === 1) {
    //           count += 1;
    //         } else if (count !== 0) {
    //           oneHintString.push(count);
    //           count = 0;
    //         }

  createBlocks() {
    const container = document.createElement("div");
    container.classList.add("container");

    const blockOne = document.createElement("div");
    blockOne.classList.add("block-one");

    const levels = document.createElement("div");
    levels.classList.add("levels");
    ["easy", "norm", "hard"].forEach((level) => {
        const input = document.createElement("input");
        input.type = "radio";
        input.id = level;
        input.name = "level";

        const label = document.createElement("label");
        label.setAttribute("for", level);
        label.textContent = level.charAt(0).toUpperCase() + level.slice(1);

        levels.append(input, label);
    });

    const shablons = document.createElement("div");
    shablons.classList.add("shablons");
    const select = document.createElement("select");
    select.name = "shablon";
    ["Жираф", "Крокодил", "Часы", "Лук", "Стрела"].forEach((item) => {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        select.append(option);
    });

    shablons.append(select);

    const timer = document.createElement("div");
    timer.classList.add("timer");
    timer.textContent = "XX:XX";

    blockOne.append(levels, shablons, timer);

    const blockTwo = document.createElement("div");
    blockTwo.id = "block-two";
    blockTwo.classList.add("block-two");

    const blockTwoWrap = document.createElement("div");
    blockTwoWrap.classList.add("block-two-wrap");

    const blockTwoTop = document.createElement("div");
    blockTwoTop.classList.add("block-two-top");

    
    const emptyDiv = document.createElement("div");
    emptyDiv.classList.add("empty");

    // HintsTopBlocks
    for (let i = 0; i < this.linesElement; i++) {
        const hintsTopBlock = document.createElement("div");
        hintsTopBlock.classList.add("hintsTopBlock");

        const hintsTopElement = document.createElement("div");
        hintsTopElement.classList.add("hintsTopElement");

        for (let j = 0; j < 5; j++) {
            const hintsTopCol = document.createElement("div");
            hintsTopCol.classList.add("hintsTopCol");

            const hint1 = document.createElement("div");
            hint1.classList.add("hint");
            hint1.textContent = "2";

            const hint2 = document.createElement("div");
            hint2.classList.add("hint");
            hint2.textContent = "1";

            hintsTopCol.append(hint1, hint2);
            hintsTopElement.append(hintsTopCol);
        }

        hintsTopBlock.append(hintsTopElement);
        blockTwoTop.append(hintsTopBlock);
    }

    blockTwoTop.prepend(emptyDiv);

    const blockTwoBottom = document.createElement("div");
    blockTwoBottom.classList.add("block-two-bottom");

    // HintsLeftBlock
    const hintsLeftBlock = document.createElement("div");
    hintsLeftBlock.classList.add("hintsLeftBlock");

    for (let i = 0; i < this.linesElement; i++) {
        const hintsLeftElement = document.createElement("div");
        hintsLeftElement.classList.add("hintsleftElement");

        for (let j = 0; j < 2; j++) {
            const hintsLeftString = document.createElement("div");
            hintsLeftString.classList.add("hintsLeftString");

            [2, 1].forEach((num) => {
                const hint = document.createElement("div");
                hint.classList.add("hint");
                hint.textContent = num;
                hintsLeftString.append(hint);
            });

            hintsLeftElement.append(hintsLeftString);
        }
        hintsLeftBlock.append(hintsLeftElement);
    }

    // GameFieldBlock
    const gameFieldBlock = document.createElement("div");
    gameFieldBlock.classList.add("gameFieldBlock");

    for (let i = 0; i < this.linesElement; i++) {
        const linefield = document.createElement("div");
        linefield.classList.add("linefield");

        for (let j = 0; j < this.linesElement; j++) {
            const gameField = document.createElement("div");
            gameField.id = "gameField";
            gameField.classList.add("gameField");





              // for(let p = 0; p < this.levels.length; p++) {
              //   for(let y = 0; y < this.levels.length; y++) {
               
              //   const point = document.createElement("div");
              //   point.classList.add("point");
              //   point.innerText = this.levels[p][y];

              //   gameField.append(point);
              //   }
              // }
            

            // const point = document.createElement("div");
            // point.classList.add("point");

            // gameField.append(point);
            linefield.append(gameField);
        }

        gameFieldBlock.append(linefield);
    }

    blockTwoBottom.append(hintsLeftBlock, gameFieldBlock);
    blockTwoWrap.append(blockTwoTop, blockTwoBottom);
    blockTwo.append(blockTwoWrap);

    container.append(blockOne, blockTwo);
    document.body.append(container);
  }
}




// export class CreateElement {
//   blockTwo = document.getElementById('block-two');
//   gameFieldBlock = null;
//   blockTwoBottom = null;
//   levels = null;
//   hintsTop = [];
//   hintsLeft = [];
//   linesElement = 1;

//   constructor(levels) {
//     this.levels = levels;

//     this.choiceLinesElement()
//     this.createBlocks()
//     this.createGameField(this.levels);
//     this.createHintsLeft(this.hintsLeft);
//   }

//   choiceLinesElement() {
//     if (this.levels.length === 1) {
//       this.linesElement = 1;
//     } else if (this.levels.length === 4) {
//       this.linesElement = 2;
//     } else if (this.levels.length === 9) {
//       this.linesElement = 3;
//     }
//   }



//   createBlocks() {

//     this.blockTwoBottom = document.createElement('div');
//     this.blockTwoBottom.classList.add('block-two-bottom');

//     this.gameFieldBlock = document.createElement('div');
//     this.gameFieldBlock.classList.add('gameFielblock');
//   }

//   createGameField(levels) {

  
//     const allElenemtsLine = document.createElement('div');
//     allElenemtsLine.classList.add('lineElements');

//     const gameField = document.createElement('div');
//     gameField.classList.add('gameField');

//     let count = 0;

//     for (let i = 0; i < levels.length; i++) {
//       let oneHintString = [];
      
//       for (let t = 0; t < levels[i].length; t++) {
//         if (Array.isArray(levels[i][t])) {
//           this.createGameField(levels[i])
//           break;
//         }

//         let point = document.createElement('div');
//         point.classList.add('point');
//         point.innerHTML = levels[i][t];

//         if (levels[i][t] === 1 && (t + 1) === levels[i].length) {
//           count += 1;
//           oneHintString.push(count);
//           count = 0;
//         } else if (count === 0 && (t + 1) === levels[i].length && oneHintString.length < 1) {
//           oneHintString.push(count);
//           count = 0;
//         } else if (levels[i][t] === 1) {
//           count += 1;
//         } else if (count !== 0) {
//           oneHintString.push(count);
//           count = 0;
//         }



//         gameField.append(point);
//         allElenemtsLine.append(gameField);

        


//         this.gameFieldBlock.append(allElenemtsLine);

//         this.blockTwoBottom.append(this.gameFieldBlock);
//         this.blockTwo.append(this.blockTwoBottom);
//       }
//       this.hintsLeft.push(oneHintString);
//     }
//     console.log(allElenemtsLine)
//   }

//   createHintsLeft(levels) {
//     const hintsLeft = document.createElement('div');
//     hintsLeft.classList.add('hintsLeft');

//     for (let i = 0; i < levels.length; i++) {
//       let hintsLeftString = document.createElement('div');
//       hintsLeftString.classList.add('hintsLeftString');

//       for (let t = 0; t < levels[i].length; t++) {
//         if (Array.isArray(levels[i][t])) {
//           this.createHintsLeft(levels[i])
//           break;
//         }

//         let hint = document.createElement('div');
//         hint.classList.add('hint');
//         hint.innerHTML = levels[i][t];

//         hintsLeftString.append(hint);
//         hintsLeft.append(hintsLeftString);
//         this.blockTwoBottom.prepend(hintsLeft);
//         this.blockTwo.append(this.blockTwoBottom)
//       }
//     }
//   }
// }