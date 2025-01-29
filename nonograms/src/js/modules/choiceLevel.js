import { CreateElement } from "./createElement.js";
import { namePicture } from './data.js' 
import { PaintPoint } from './paintPoint.js' 

export class ChoiceLevel {
  constructor(levels) {
    this.levels = levels;
    this.paintPoint = new PaintPoint();
    this.choiceLevel();
    this.randomGame();
    
    // this.paintPointBlack();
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
        if (event.target.id == "easy") {
          level = 0;
        } else if (event.target.id == "norm") {
          level = 1;
        } else if (event.target.id == "hard") {
          level = 2;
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
			// console.log(select)
      let value = select.value;
			
      // let picture = 0;
      let picture = select.selectedIndex;

      // optionsPicture.forEach((el) => {
      //   if (el.value == value) {
      //     picture = el.getAttribute("picture");
      //   }
      // });
			let blockTwo = document.querySelector(".block-two");
			blockTwo.remove();
      new CreateElement(objectLevels[level][picture]);
      console.log(objectLevels[level][picture])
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

    

// console.log(picture)
// console.log(level)
// console.log(options.length)
    new CreateElement(objectLevels[level][picture]);
    paintPoint.paintPointBlack();
    paintPoint.paintPointCross();
    paintPoint.showAnswer();
    paintPoint.restartGame();
    }
    
  }

	
}



