import { CreateElement } from "./createElement.js";
import { namePicture } from "./data.js";
export class PaintPoint {
  levels = document.querySelectorAll(".input-level");
  points = document.querySelectorAll(".point");
  soundButton = document.querySelector(".button-sound-img");
  lightBtn = document.querySelector(".light");
  select = document.querySelector("select");
  options = document.querySelectorAll("option");
  audio = document.querySelector("audio");
  audioWin = document.querySelector(".audioWin");
  sound = true;
  countPixelPicture = 0;
  countRightPixel = 0;
  timerStopHasclickLevel = false;
  timerStartHas = false;
  timerStopHas = false;
  level = "easy";
  seconds = 0;
  results = [
    ["-//-", "-//-", "-//-"],
    ["-//-", "-//-", "-//-"],
    ["-//-", "-//-", "-//-"],
    ["-//-", "-//-", "-//-"],
    ["-//-", "-//-", "-//-"],
  ];

  constructor(levels, nameLevel) {
    this.levelsObj = levels;

    this.getResultsLocalStorage();
    this.paintPointBlack();
    this.paintPointCross();
    this.showAnswer();
    this.restartGame();
    this.saveGame();
    this.continueGame();
    this.showResultsTable();
    this.stopSound();
    this.lightFild();
  }

  gettimerStopHas() {
    this.timerStopHas = true;
    setTimeout(function () {
      this.timerStopHas = false;
    }, 1);
  }

  getTimerStopHasClickLevel() {

    console.log(this.seconds)
    if(this.seconds > 0) {
      this.timerStopHasclickLevel = true;
    }
  }

  getResultsLocalStorage() {
    if (localStorage.getItem("results")) {
      this.results = JSON.parse(localStorage.getItem("results"));
    }
  }

  changecountRightPixel() {
    this.countRightPixel = 0;
  }

  paintPointBlack() {
    this.countPixelPicture = 0;
    this.points = document.querySelectorAll(".point");
    let returnResult = this.returnResult;

    this.points.forEach((point) => {
      if (point.getAttribute("num") == 1) {
        ++this.countPixelPicture;
      }

      point.onclick = aaa.bind(this);

      function aaa() {
        if (this.sound) {
          this.audio.play();
        }

        if (!this.timerStartHas) {
          this.timer();
          this.timerStartHas = true;
        }

        if (point.classList.value == "point black") {
          point.classList.remove("black");
          if (point.getAttribute("num") == 1) {
            --this.countRightPixel;
          } else {
            ++this.countRightPixel;
          }
        } else if (point.classList.value == "point cross") {
          return;
        } else {
          point.classList.add("black");
          if (point.getAttribute("num") == 1) {
            ++this.countRightPixel;
          } else {
            --this.countRightPixel;
          }
        }
        console.log(this.countRightPixel);
        console.log(this.countPixelPicture);
        this.returnResult(
          this.countPixelPicture,
          this.countRightPixel,
          this.seconds,
          this.select
        );
      }
    });
  }

  returnResult(col, colRight, seconds, select, timerStopHas) {
    if (col === colRight) {
      const result = [];
      let select = document.querySelector("select");

      let level = null;
      let picture = this.select.options[select.selectedIndex].text;

      this.levels = document.querySelectorAll(".input-level");

      Array.from(this.levels).forEach((el) => {
        if (el.getAttribute("checked") === "true") {
          level = el.getAttribute("id");
        }
      });

      this.results.shift();
      console.log(this.results)

      result.push(this.seconds);
      result.push(level);
      result.push(picture);
      this.results.push(result);

      localStorage.setItem("results", JSON.stringify(this.results));

      const modalDark = document.querySelector(".darkModal");
      const modalWindow = document.querySelector(".modalWindow");
      const modalText = document.querySelector(".modalText");
      const closeImg = document.querySelector(".close");
      modalDark.style.display = "flex";
      modalWindow.style.display = "flex";
      modalText.innerHTML = `Great!! You have solved the nonogram in ${seconds} seconds!`;
      this.timerStopHas = true;
      this.audioWin.play();
      this.showResultsTable();


      closeImg.onclick = function () {
        modalDark.style.display = "none";
        modalWindow.style.display = "none";
      };
    }
  }

  paintPointCross() {
    let points = document.querySelectorAll(".point");
    let audio = this.audio;
    let sound = this.sound;
    if (sound) {
      audio.play().catch(error => console.error("Ошибка воспроизведения:", error));
    }
    points.forEach((point) => {
      point.oncontextmenu = function (event) {
        event.preventDefault();
        if (sound) {
          audio.play();
        }
        if (point.classList.value == "point black") {
          return;
        } else {
          point.classList.toggle("cross");
        }
      };
    });
  }

  showAnswer() {
    const buttonAnswer = document.querySelector(".button-answer");
    let points = document.querySelectorAll(".point");

    buttonAnswer.onclick = aaa.bind(this);

    function aaa() {
      if (this.timerStartHas) {
        this.timerStopHas = true;
        this.timerStartHas = false;
      }
      points.forEach((point) => {
        point.classList.remove("black");
        if (point.getAttribute("num") == 1) {
          point.classList.add("black");
        }
      });
    }
  }

  restartGame() {
    const buttonRestart = document.querySelector(".button-restart");
    this.points = document.querySelectorAll(".point");

    buttonRestart.onclick = aaa.bind(this);

    function aaa() {
      if (this.timerStartHas) {
        this.timerStopHas = true;
        this.timerStartHas = false;
      }

      this.points.forEach((point) => {
        point.classList.remove("black");
        this.countRightPixel = 0;
      });
    }
  }

  timer(sec = null) {
    const timer = document.querySelector(".timer");

    let s = "00";
    let m = "00";

    if (sec) {
      m = Math.round(sec / 60);
      s = (sec % 60) - 1;
    }

    let timerId = setInterval(() => {
      s++;
      if (s === 60) {
        s = 0;
        m++;

        if (m < 10) {
          m = "0" + m;
        }
      }

      if (s < 10) {
        s = "0" + s;
      }

      this.timerStopHas = this.timerStopHas;

      if (this.timerStopHas) {
        clearInterval(timerId);
        s = "00";
        m = "00";
        this.timerStopHas = false;
        this.timerStartHas = false;
      }

      if (this.timerStopHasclickLevel) {
        console.log(this.timerStopHasclickLevel);
        clearInterval(timerId);
        s = "00";
        m = "00";
        this.timerStopHasclickLevel = false;
        this.timerStartHas = false;
        this.paintPointBlack();
      }

      this.seconds = Math.round(+m * 60 + +s);
      timer.innerHTML = `${m}:${s}`;
    }, 1000);
  }

  saveGame() {
    const buttonSave = document.querySelector(".button-save");

    buttonSave.onclick = aaa.bind(this);

    function aaa() {
      const arrPoints = [];

      if (this.timerStartHas) {
        this.timerStopHas = true;
        this.timerStartHas = false;
      }

      this.points = document.querySelectorAll(".point");
      this.select = document.querySelector("select");
      this.levels = document.querySelectorAll(".input-level");

      let level = null;
      Array.from(this.levels).forEach((el) => {
        if (el.getAttribute("checked") === "true") {
          if (el.getAttribute("id") == "easy") {
            level = 0;
          } else if (el.getAttribute("id") == "norm") {
            level = 1;
          } else if (el.getAttribute("id") == "hard") {
            level = 2;
          }
        }
      });

      const picture = this.select.selectedIndex;

      this.points.forEach((point) => {
        if (point.classList.value === "point black") {
          arrPoints.push(1);
        } else {
          arrPoints.push(0);
        }
      });

      const seconds = this.seconds;

      const objDate = {
        level: level,
        picture: picture,
        points: arrPoints,
        seconds: seconds,
        count: this.countRightPixel,
      };

      localStorage.setItem("lastGame", JSON.stringify(objDate));
    }
  }

  continueGame() {
    const buttonSave = document.querySelector(".button-continue");

    buttonSave.onclick = aaa.bind(this);

    async function aaa() {
      const objData = await JSON.parse(localStorage.getItem("lastGame"));
      console.log(objData);
      this.timerStopHasclickLevel = false;
      this.countRightPixel = objData.count;

      let blockTwo = document.querySelector(".block-two");
      blockTwo.remove();
      new CreateElement(this.levelsObj[objData.level][objData.picture]);

      this.levels = document.querySelectorAll(".input-level");

      this.levels.forEach((el, ind) => {
        console.log(objData.level);
        if (ind == +objData.level) {
          el.checked = true;
        } else {
          el.checked = false;
        }
      });

      this.options.forEach((el, ind) => {
        el.innerText = namePicture[objData.level][ind];
      });

      this.select = document.querySelector("select");
      this.select.selectedIndex = +objData.picture;

      this.points = document.querySelectorAll(".point");

      for (let i = 0; i < objData.points.length; i++) {
        if (objData.points[i] == 1) {
          this.points[i].classList.add("black");
        }
      }

      this.paintPointBlack();

      if (!this.timerStartHas) {
        this.timer(objData.seconds);
        this.timerStartHas = true;
      }
    }
  }

  showResultsTable() {
    this.getResultsLocalStorage();
    const lines = document.querySelectorAll(".scoreLine");
    const results =  structuredClone(this.results);

    results.sort((a, b) => a[0] - b[0]);

    lines.forEach((line, ind) => {
      if (ind === 0) {
      } else {
        let m;
        let s;

        if (results[ind - 1][0] === "-//-") {
          m = "00";
          s = "00";
        } else {
          m = Math.round(results[ind - 1][0] / 60);
          s = results[ind - 1][0] % 60;

          if (m < 10) {
            m = "0" + m;
          }

          if (s < 10) {
            s = "0" + s;
            if (s === "0-1") {
              s = "00";
            }
          }
        }

        line.innerHTML = `<div class="scoreLineNumber">${ind}</div>
        <div class="scoreLineTimer">${m}:${s}</div>
        <div class="scoreLineLevel">${results[ind - 1][1]}</div>
        <div class="scoreLinePicture">${results[ind - 1][2]}</div>`;
      }
    });
  }

  stopSound() {
    this.soundButton.onclick = aaa.bind(this);

    function aaa() {
      if (this.soundButton.classList == "button button-sound-img") {
        this.soundButton.classList.add("inactive");
        this.sound = false;
        this.paintPointCross();
      } else {
        this.soundButton.classList.remove("inactive");
        this.sound = true;
        this.paintPointCross();
      }
    }
  }

  lightFild() {
    this.lightBtn.onclick = aaa.bind(this);

    function aaa() {
      if (this.lightBtn.classList == "button light") {
        this.lightBtn.classList.add("inactive");
        document.querySelector('.container').classList.add("dark");
      } else {
        this.lightBtn.classList.remove("inactive");
        document.querySelector('.container').classList.remove("dark");
      }
    }
  }
}
