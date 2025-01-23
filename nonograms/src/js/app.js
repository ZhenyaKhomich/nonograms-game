import { StartGame } from "./modules/startGame.js";
import { levels } from './modules/data.js'

class App {
  levels = null;
  
  constructor(levels) {
    this.levels = levels;
    new StartGame(levels);
  }

}

(new App(levels));

