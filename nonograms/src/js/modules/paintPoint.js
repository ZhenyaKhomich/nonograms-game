export class PaintPoint {
  countPixelPicture = 0;
  countRightPixel = 0;
  timerStartHas = false;
  timerStopHas = false;
  seconds = 0;
  a = false;
  
  constructor() {
    this.paintPointBlack();
    this.paintPointCross();
    this.showAnswer();
    this.restartGame();
  }

  paintPointBlack() {
    this.countPixelPicture = 0;
    let points = document.querySelectorAll(".point");
    // let countRightPixel = this.countPixelPicture;
    // let countPixelPicture = this.countRightPixel;
    let returnResult = this.returnResult

    points.forEach((point) => {
      if (point.getAttribute("num") == 1) {
        ++this.countPixelPicture;
      }

      point.onclick = aaa.bind(this);
      
      function aaa() {

        if(!this.timerStartHas) {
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
        } else if(point.classList.value == "point cross") {
          return;
        }else {
          point.classList.add("black");
          if (point.getAttribute("num") == 1) {
            ++this.countRightPixel;
          } else {
            --this.countRightPixel;
          }
        }
        console.log(this.countRightPixel);
        console.log( this.countPixelPicture);
        if(this.countPixelPicture === this.countRightPixel) {
          console.log(1233455678899)
        }
        returnResult(this.countPixelPicture, this.countRightPixel);
      };
    });

    // this.countPixelPicture = countPixelPicture;
    // this.countRightPixel = countRightPixel;
  }

  returnResult(col, colRight) {
    if(col === colRight) {
      const modalDark = document.querySelector('.darkModal');
      const modalWindow = document.querySelector('.modalWindow');
      const closeImg = document.querySelector('.close');
      modalDark.style.display = 'flex';
      modalWindow.style.display = 'flex';

      closeImg.onclick = function () {
        // darkModal.remove();
        // modalWindow.remove();
        modalDark.style.display = 'none';
        modalWindow.style.display = 'none';
      };
    }
  }

  paintPointCross() {
    let points = document.querySelectorAll(".point");
    points.forEach((point) => {
    
      point.oncontextmenu = function (event) {
        event.preventDefault();
        if(point.classList.value == "point black") {
          return;
        } else {
          point.classList.toggle('cross');
        }
      };
    });
  }

  showAnswer() {
    const buttonAnswer = document.querySelector('.button-answer');
    let points = document.querySelectorAll(".point");

    buttonAnswer.onclick = aaa.bind(this);

    function aaa() {
      if(this.timerStartHas) {
        this.timerStopHas = true;
        this.timerStartHas = false;
      }
      points.forEach((point) => {
      point.classList.remove("black");
      if (point.getAttribute("num") == 1) {
        point.classList.add("black");
      }
    })
    }
  }

  restartGame() {
    const buttonRestart = document.querySelector('.button-restart');
    let points = document.querySelectorAll(".point");
    
    buttonRestart.onclick = aaa.bind(this);
    
    function aaa () {
      if(this.timerStartHas) {
        this.timerStopHas = true;
        this.timerStartHas = false;
      }
     
      points.forEach((point) => {
      point.classList.remove("black");
      this.countRightPixel = 0;
    })
    }
  }

  timer() {
    const timer = document.querySelector('.timer');
    let s = '00';
    let m = '00';
    
    let timerId = setInterval(() => {
      s++;
      if( s === 60) {
        s = 0;
        m++;

        if(m < 10) {
          m = '0' + m;
        }
      }

      if(s < 10) {
        s = '0' + s;
      }

      if(this.timerStopHas) {
        clearInterval(timerId);
        this.seconds = Math.round((m * 60) + s - 1);
        console.log(this.seconds);
        s = '00';
        m = '00';
        this.timerStopHas = false;
        this.timerStartHas = false;
      }

      timer.innerHTML = `${m}:${s}`
      console.log(timer.innerHTML);
    },1000);
  }
}
