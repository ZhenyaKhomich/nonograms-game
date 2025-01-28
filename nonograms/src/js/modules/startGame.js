import { CreateElement } from "./createElement.js";


export class StartGame {
	levels = null;

	constructor(levels) {
		this.levels = levels;

		this.createBlockOne()
		// console.log(this.levels)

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

    shablons.append(select);

    const timer = document.createElement("div");
    timer.classList.add("timer");
    timer.textContent = "XX:XX";

    const details = document.createElement("details");
    details.classList.add("details");

    const summary = document.createElement("summary");
    summary.classList.add("summary");
    summary.innerText = 'Score';

    details.append(summary);

    for(let i = 0; i < 5; i++) {
      const scoreLine = document.createElement("div");
      scoreLine.classList.add("scoreLine");
  
      const scoreLineNumber = document.createElement("div");
      scoreLineNumber.classList.add("scoreLineNumber");
      scoreLineNumber.innerHTML = '1'
  
      const scoreLineName = document.createElement("div");
      scoreLineName.classList.add("scoreLineName");
      scoreLineName.innerHTML = '2'
  
      const scoreLineLevel = document.createElement("div");
      scoreLineLevel.classList.add("scoreLineLevel");
      scoreLineLevel.innerHTML = '3'
  
      const scoreLineTimer = document.createElement("div");
      scoreLineTimer.classList.add("scoreLineTimer");
      scoreLineTimer.innerHTML = '4'

      if(i === 0) {
        scoreLineNumber.innerHTML = 'Num';
        scoreLineName.innerHTML = 'Picture';
        scoreLineLevel.innerHTML = 'Level';
        scoreLineTimer.innerHTML = 'Time'
      }

      scoreLine.append(scoreLineNumber, scoreLineName, scoreLineLevel, scoreLineTimer);
      details.append(scoreLine);

    }




    
    blockOneLeft.append(levels, shablons, timer, details);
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

    const buttonAnswer = document.createElement("button");
    buttonAnswer.classList.add("button");
    buttonAnswer.classList.add("button-answer");
    buttonAnswer.innerText = 'Answer game';

    const buttonRandom = document.createElement("button");
    buttonRandom.classList.add("button");
    buttonRandom.classList.add("button-random");
    buttonRandom.innerText = 'Random game';

    blockOneRight.append(buttonRestart, buttonSave, buttonContinue, buttonAnswer, buttonRandom);
    blockOne.append(blockOneRight);

		container.append(blockOne);
    document.body.append(container);
	}
}