import { CreateElement } from "./createElement.js";
import { namePicture } from './data.js' 

export class ChoiceLevel {
  constructor(levels) {
    this.levels = levels;
    this.choiceLevel();
    // this.level = 0;
  }

  choiceLevel() {
    let objectLevels = this.levels;
    let level = 0;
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

				optionsPicture.forEach((el, ind) => {
					el.innerText = namePicture[level][ind];
				})
      };
    });

    select.onchange = function () {
      let value = select.value;
      let picture = 0;

      optionsPicture.forEach((el) => {
        if (el.value == value) {
					
          picture = el.getAttribute("picture");
        }
      });
			let blockTwo = document.querySelector(".block-two");
			blockTwo.remove();
      new CreateElement(objectLevels[level][picture]);
    };
  }
}


