export class CreateElement {
  levels = null;
  gameFieldCount = 0;

  hintsTop = [];
  hintsLeft = {};
  linesElement = 1;

  constructor(levels) {
    this.levels = levels;

    this.choiceLinesElement();
    this.createBlocks();
    this.createPicture(this.levels);
    this.createHintsLeft();
    this.createHintsTop(this.levels);
    this.createModalWindow();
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
    let gameFields = document.querySelectorAll(".gameField");

    for (let i = 0; i < levels.length; i++) {
      for (let t = 0; t < levels[i].length; t++) {
        if (Array.isArray(levels[i][t])) {
          this.createPicture(levels[i]);
          break;
        }

        const point = document.createElement("div");
        point.classList.add("point");
        point.setAttribute("num", levels[i][t]);
        gameFields[this.gameFieldCount].append(point);
      }
    }
    ++this.gameFieldCount;
  }

  createHintsLeft() {
    const gameFields = document.querySelectorAll(".gameField");
    const linefield = document.querySelectorAll(".linefield");

    let lines = {};
    let lineCol = 0;

    for (let i = 0; i < 5 * linefield.length; i++) {
      lines[`line${i}`] = [];
    }

    for (let i = 0; i < gameFields.length; i++) {
      for (let t = 0; t < gameFields[i].children.length; t++) {
        let value = gameFields[i].children[t].getAttribute("num");

        if (linefield.length <= i) {
          lineCol = 5;
        }

        if (linefield.length * 2 <= i) {
          lineCol = 10;
        }

        let line = Math.floor(t / 5) + lineCol;

        lines[`line${line}`].push(value);
      }
    }

    this.hintsLeft = lines;

    this.sortEmptyValues(this.hintsLeft);

    const hintsLeftString = document.querySelectorAll(".hintsLeftString");

    this.addHints(hintsLeftString, this.hintsLeft);
  }

  createHintsTop() {
    const gameFields = document.querySelectorAll(".gameField");
    const linefield = document.querySelectorAll(".linefield");

    let lines = {};
    let col = 0;
    let colCols = 1;
    let addStr = 0;

    if (this.levels.length == 4) {
      colCols = 2;
    } else if (this.levels.length == 9) {
      colCols = 3;
    }

    for (let i = 0; i < 5 * linefield.length; i++) {
      lines[`line${i}`] = [];
    }

    if (colCols === 1) {
      for (let i = 0; i < this.levels.length; i++) {
        for (let k = 0; k < this.levels.length; k++) {
          lines[`line${col + addStr}`].push(this.levels[k][col]);
        }
        col++;
      }
    } else {
      for (let r = 0; r < this.levels.length; r++) {
        col = 0;
        for (let i = 0; i < this.levels[r].length; i++) {
          if (colCols === 3) {
            if (r === 0 || r === 3 || r === 6) {
              addStr = 0;
            } else if (r === 1 || r === 4 || r === 7) {
              addStr = 5;
            } else if (r === 2 || r === 5 || r === 8) {
              addStr = 10;
            }
          } else if (colCols === 2) {
            if (r === 1 || r === 3) {
              addStr = 5;
            } else {
              addStr = 0;
            }
          }

          for (let k = 0; k < this.levels[r].length; k++) {
            lines[`line${col + addStr}`].push(this.levels[r][k][col]);
          }
          col++;
        }
      }
    }
    this.hintsTop = lines;

    this.sortEmptyValues(this.hintsTop);

    const hintsTopCol = document.querySelectorAll(".hintsTopCol");

    this.addHints(hintsTopCol, this.hintsTop);
  }

  sortEmptyValues(arr) {
    for (let line in arr) {
      let col = 0;
      let a = [];
      let colLines = arr[line].length;
      for (let i = 0; i < line.length; i++) {
        for (let k = 0; k < arr[line].length; k++) {
          if (arr[line][k] == 0 && col > 0) {
            a.push(col);
            col = 0;
          } else if (arr[line][k] == 1) {
            col += 1;
            if (k + 1 == colLines) {
              a.push(col);
              col = 0;
            }
          }
        }
        arr[line] = a;
      }
    }
  }

  addHints(block, arr) {
    for (let i = 0; i < block.length; i++) {
      if (arr[`line${i}`].length === 0) {
        const hint = document.createElement("div");
        hint.classList.add("hint");
        hint.textContent = "";
        block[i].append(hint);
      } else {
        for (let k = 0; k < arr[`line${i}`].length; k++) {
          const hint = document.createElement("div");
          hint.classList.add("hint");
          hint.textContent = arr[`line${i}`][k];
          block[i].append(hint);
        }
      }
    }
  }

  createBlocks() {

    const container = document.querySelector(".container");

    const blockTwo = document.createElement("div");
    blockTwo.id = "block-two";
    blockTwo.classList.add("block-two");

    const blockTwoWrap = document.createElement("div");
    blockTwoWrap.classList.add("block-two-wrap");

    const blockTwoTop = document.createElement("div");
    blockTwoTop.classList.add("block-two-top");

    const emptyDiv = document.createElement("div");
    emptyDiv.classList.add("empty");

    const details = document.createElement("details");
    details.classList.add("details");

    const summary = document.createElement("summary");
    summary.classList.add("summary");
    summary.innerText = 'Score';

    details.append(summary);

    for(let i = 0; i <= 5; i++) {
      const scoreLine = document.createElement("div");
      scoreLine.classList.add("scoreLine");
  
      const scoreLineNumber = document.createElement("div");
      scoreLineNumber.classList.add("scoreLineNumber");
      scoreLineNumber.innerHTML = i;
  
      const scoreLineName = document.createElement("div");
      scoreLineName.classList.add("scoreLineTimer");
      scoreLineName.innerHTML = '00:00'
  
      const scoreLineLevel = document.createElement("div");
      scoreLineLevel.classList.add("scoreLineLevel");
      scoreLineLevel.innerHTML = '-//-'
  
      const scoreLineTimer = document.createElement("div");
      scoreLineTimer.classList.add("scoreLinePicture");
      scoreLineTimer.innerHTML = '-//-'

      if(i === 0) {
        scoreLineNumber.innerHTML = 'Num';
        scoreLineName.innerHTML = 'Time';
        scoreLineLevel.innerHTML = 'Level';
        scoreLineTimer.innerHTML = 'Picture'
      }

      scoreLine.append(scoreLineNumber, scoreLineName, scoreLineLevel, scoreLineTimer);
      details.append(scoreLine);
    }

    emptyDiv.append(details)

    for (let i = 0; i < this.linesElement; i++) {
      const hintsTopBlock = document.createElement("div");
      hintsTopBlock.classList.add("hintsTopBlock");

      const hintsTopElement = document.createElement("div");
      hintsTopElement.classList.add("hintsTopElement");

      for (let j = 0; j < 5; j++) {
        const hintsTopCol = document.createElement("div");
        hintsTopCol.classList.add("hintsTopCol");

        hintsTopElement.append(hintsTopCol);
      }

      hintsTopBlock.append(hintsTopElement);
      blockTwoTop.append(hintsTopBlock);
    }

    blockTwoTop.prepend(emptyDiv);

    const blockTwoBottom = document.createElement("div");
    blockTwoBottom.classList.add("block-two-bottom");

    const hintsLeftBlock = document.createElement("div");
    hintsLeftBlock.classList.add("hintsLeftBlock");

    for (let i = 0; i < this.linesElement; i++) {
      const hintsLeftElement = document.createElement("div");
      hintsLeftElement.classList.add("hintsleftElement");

      for (let j = 0; j < 5; j++) {
        const hintsLeftString = document.createElement("div");
        hintsLeftString.classList.add("hintsLeftString");

        hintsLeftElement.append(hintsLeftString);
      }
      hintsLeftBlock.append(hintsLeftElement);
    }

    const gameFieldBlock = document.createElement("div");
    gameFieldBlock.classList.add("gameFieldBlock");

    for (let i = 0; i < this.linesElement; i++) {
      const linefield = document.createElement("div");
      linefield.classList.add("linefield");

      for (let j = 0; j < this.linesElement; j++) {
        const gameField = document.createElement("div");
        gameField.id = "gameField";
        gameField.classList.add("gameField");
        linefield.append(gameField);
      }

      gameFieldBlock.append(linefield);
    }

    blockTwoBottom.append(hintsLeftBlock, gameFieldBlock);
    blockTwoWrap.append(blockTwoTop, blockTwoBottom);
    blockTwo.append(blockTwoWrap);

    container.append(blockTwo);
    document.body.append(container);
  }

  createModalWindow() {
    const darkModal = document.createElement("div");
    darkModal.classList.add("darkModal");

    const modalWindow = document.createElement("div");
    modalWindow.classList.add("modalWindow");

    const close = document.createElement("div");
    close.classList.add("close");

    const closeImg = document.createElement("img");
    closeImg.setAttribute("src", "assets/images/close.png");
    closeImg.setAttribute("alt", "close");

    close.appendChild(closeImg);

    const modalText = document.createElement("div");
    modalText.classList.add("modalText");

    modalWindow.appendChild(close);
    modalWindow.appendChild(modalText);

    document.body.appendChild(darkModal);
    document.body.appendChild(modalWindow);

    const audio = document.createElement("audio");
    audio.setAttribute("src", "assets/audio/but.mp3");

    const audioWin = document.createElement("audio");
    audioWin.classList.add("audioWin");
    audioWin.setAttribute("src", "assets/audio/win.mp3");

    document.body.append(audio, audioWin);
  }
}
