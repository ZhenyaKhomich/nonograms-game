import { CreateElement } from "./createElement.js";


export class StartGame {
	levels = null;

	constructor(levels) {
		this.levels = levels;

		this.createBlockOne()
		console.log(this.levels)

    new CreateElement(this.levels[0][0]);

	}

	createBlockOne() {
		const container = document.createElement("div");
    container.classList.add("container");

    const blockOne = document.createElement("div");
    blockOne.classList.add("block-one");

    const blockOneLeft = document.createElement("div");
    blockOneLeft.classList.add("block-one-left");

    const levels = document.createElement("div");
    levels.classList.add("levels");
    ["easy", "norm", "hard"].forEach((level) => {
      const input = document.createElement("input");
      input.type = "radio";
      input.id = level;
      input.name = "level";
      input.classList.add('input-level');
      if(level === 'easy') {
        input.setAttribute('checked', 'true');
      }

      const label = document.createElement("label");
      label.setAttribute("for", level);
      label.textContent = level.charAt(0).toUpperCase() + level.slice(1);

      levels.append(input, label);
    });

    const shablons = document.createElement("div");
    shablons.classList.add("shablons");
    const select = document.createElement("select");
    select.name = "shablon";
		let a = 0;
    ["Жираф", "Крокодил", "Часы", "Лук", "Фонтан"].forEach((item) => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
			option.setAttribute('picture', a);
			a++;
      select.append(option);
    });

    shablons.append(select);

    const timer = document.createElement("div");
    timer.classList.add("timer");
    timer.textContent = "XX:XX";

    blockOneLeft.append(levels, shablons, timer);
    blockOne.append(blockOneLeft);

    const blockOneRight = document.createElement("div");
    blockOneRight.classList.add("block-one-right");

    const buttonRestart = document.createElement("button");
    buttonRestart.classList.add("button");
    buttonRestart.classList.add("button-restart");
    buttonRestart.innerText = 'Restart';

    const buttonSave = document.createElement("button");
    buttonSave.classList.add("button");
    buttonSave.classList.add("button-save");
    buttonSave.innerText = 'Save game';

    const buttonContinue = document.createElement("button");
    buttonContinue.classList.add("button");
    buttonContinue.classList.add("button-continue");
    buttonContinue.innerText = 'Continue game';

    blockOneRight.append(buttonRestart, buttonSave, buttonContinue);
    blockOne.append(blockOneRight);

		container.append(blockOne);
    document.body.append(container);
	}
}