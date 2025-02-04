import { CreateElement } from "./createElement.js";
export class StartGame {
	levels = null;

	constructor(levels) {
		this.levels = levels;
		this.createBlockOne()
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
    ['Жираф','Сердце', 'Верблюд','Часы','Фонтан'].forEach((item) => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
			option.setAttribute('picture', a);
			a++;
      select.append(option);
    });

    

    const timer = document.createElement("div");
    timer.classList.add("timer");
    timer.textContent = "00:00";

    shablons.append(select, timer);
    
    blockOneLeft.append(levels, shablons);
    blockOne.append(blockOneLeft);

    const blockOneRight = document.createElement("div");
    blockOneRight.classList.add("block-one-right");

    const buttonRestart = document.createElement("button");
    buttonRestart.classList.add("button");
    buttonRestart.classList.add("button-restart");
    buttonRestart.innerText = 'Reset game';

    const buttonSave = document.createElement("button");
    buttonSave.classList.add("button");
    buttonSave.classList.add("button-save");
    buttonSave.innerText = 'Save game';

    const buttonContinue = document.createElement("button");
    buttonContinue.classList.add("button");
    buttonContinue.classList.add("button-continue");
    buttonContinue.innerText = 'Continue game';

    const buttonAnswer = document.createElement("button");
    buttonAnswer.classList.add("button");
    buttonAnswer.classList.add("button-answer");
    buttonAnswer.innerText = 'Show picture';

    const buttonRandom = document.createElement("button");
    buttonRandom.classList.add("button");
    buttonRandom.classList.add("button-random");
    buttonRandom.innerText = 'Random game';


    const smallBTN = document.createElement("div");
    smallBTN.classList.add("smallBTN");
    
    const buttonSoundImg = document.createElement("img");
    buttonSoundImg.classList.add("button");
    buttonSoundImg.classList.add("button-sound-img");
    buttonSoundImg.setAttribute('src', './assets/images/sound.png');

    const colorFild = document.createElement("img");
    colorFild.classList.add("button");
    colorFild.classList.add("light");
    colorFild.setAttribute('src', './assets/images/lamp.png');

    blockOneRight.append(buttonRestart, buttonSave, buttonContinue, buttonAnswer, buttonRandom);

    blockOne.append(blockOneRight);
    smallBTN.append(buttonSoundImg, colorFild);
    blockOne.append(smallBTN);

		container.append(blockOne);
    document.body.append(container);
	}
}