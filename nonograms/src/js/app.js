import { StartGame } from "./modules/startGame.js";
import { levels } from './modules/data.js'
import { ChoiceLevel } from "./modules/choiceLevel.js";
// import { ChoiceLevel} from './modules/choiceLevel.js'

class App {
  levels = null;
  
  constructor(levels) {
    this.levels = levels;
    new StartGame(levels);
    new ChoiceLevel(levels);
  }

}

(new App(levels));

