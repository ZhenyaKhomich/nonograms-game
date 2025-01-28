export class PaintPoint {
  countPixelPicture = 0;
  countRightPixel = 0;
  
  constructor() {
    this.paintPointBlack();
    this.paintPointCross();
    this.showAnswer();
  }

  paintPointBlack() {
    let points = document.querySelectorAll(".point");
    let countRightPixel = 0;
    let countPixelPicture = 0;
    let returnResult = this.returnResult

    points.forEach((point) => {
      if (point.getAttribute("num") == 1) {
        ++countPixelPicture;
      }

      point.onclick = function () {
        if (point.classList.value == "point black") {
          point.classList.remove("black");
          if (point.getAttribute("num") == 1) {
            --countRightPixel;
          } else {
            ++countRightPixel;
          }
        } else if(point.classList.value == "point cross") {
          return;
        }else {
          point.classList.add("black");
          if (point.getAttribute("num") == 1) {
            ++countRightPixel;
          } else {
            --countRightPixel;
          }
        }
        console.log(countRightPixel);
        returnResult(countPixelPicture, countRightPixel);
      };
    });

    this.countPixelPicture = countPixelPicture;
    this.countRightPixel = countRightPixel;
  }

  returnResult(col, colRight) {
    if(col === colRight) {
      alert('You win!!!')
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

    buttonAnswer.onclick = function() {
     points.forEach((point) => {
      point.classList.remove("black");
      if (point.getAttribute("num") == 1) {
        point.classList.add("black");
      }
     })
    }
  }



}
