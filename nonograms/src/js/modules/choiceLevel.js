import { CreateElement } from "./createElement.js";
import { namePicture } from './data.js' 
import { PaintPoint } from './paintPoint.js' 

export class ChoiceLevel {
  constructor(levels) {
    this.levels = levels;
    this.namаLevel;
    this.paintPoint = new PaintPoint(this.levels);
    this.choiceLevel();
    this.randomGame();
  }

  choiceLevel() {
    let objectLevels = this.levels;
    let level = 0;
		let paintPoint = this.paintPoint;
    const inputLevels = document.querySelectorAll(".input-level");
		const optionsPicture = document.querySelectorAll("option");
    const select = document.querySelector("select");

    inputLevels.forEach((el) => {
      el.onclick = function () {
      paintPoint.getTimerStopHasClickLevel();
      paintPoint.changecountRightPixel();

        inputLevels.forEach((el) => {
          el.removeAttribute('checked');
      })
        if (event.target.id == "easy") {
          level = 0;
          el.setAttribute('checked', 'true');
        } else if (event.target.id == "norm") {
          level = 1;
          el.setAttribute('checked', 'true');
        } else if (event.target.id == "hard") {
          level = 2;
          el.setAttribute('checked', 'true');
        }

        let blockTwo = document.querySelector(".block-two");
        blockTwo.remove();
        new CreateElement(objectLevels[level][0]);
				paintPoint.paintPointBlack();
				paintPoint.paintPointCross();
        paintPoint.showAnswer();
        paintPoint.restartGame();

				optionsPicture.forEach((el, ind) => {
					if (select && select.options.length > 0) {
						select.selectedIndex = 0;
					}
					el.innerText = namePicture[level][ind];
				})
      };
    });

    select.onchange = function () {
      paintPoint.getTimerStopHasClickLevel();
      paintPoint.changecountRightPixel();
      let value = select.value;
      let picture = select.selectedIndex;
			let blockTwo = document.querySelector(".block-two");
			blockTwo.remove();
      new CreateElement(objectLevels[level][picture]);
			paintPoint.paintPointBlack();
      paintPoint.paintPointCross();
      paintPoint.showAnswer();
      paintPoint.restartGame();
    };
  }

  randomGame() {
    const buttonRandom = document.querySelector('.button-random');
    const options = document.querySelectorAll("option");
    const inputLevels = document.querySelectorAll(".input-level");
    const select = document.querySelector("select");
    const optionsPicture = document.querySelectorAll("option");
    let paintPoint = this.paintPoint;
    let objectLevels = this.levels;

    buttonRandom.onclick = function() {
      paintPoint.gettimerStopHas();
      let blockTwo = document.querySelector(".block-two");
      blockTwo.remove();
    const level = Math.floor(Math.random() * 3);
    const picture = Math.floor(Math.random() * options.length);

    inputLevels.forEach((input, ind) => {
      if(input.checked) {
        input.checked = false;
      }
      if(ind === level) {
        input.checked = true;
      }
    })

    optionsPicture.forEach((el, ind) => {
      el.innerText = namePicture[level][ind];
    })

    select.selectedIndex = picture;

    new CreateElement(objectLevels[level][picture]);
    paintPoint.paintPointBlack();
    paintPoint.paintPointCross();
    paintPoint.showAnswer();
    paintPoint.restartGame();
    }
  }
}



