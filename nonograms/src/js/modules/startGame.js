import { CreateElement } from "./createElement.js";

export class StartGame {
	levels = null;

	constructor(levels) {
		this.levels = levels;

    new CreateElement(this.levels[0][0]);

	}



}