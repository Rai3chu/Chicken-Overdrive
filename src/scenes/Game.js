import * as Phaser from "phaser";
import GridSystem from "../systems/GridSystem.js";

export default class Game extends Phaser.Scene {

    constructor() {
        super("Game");
    }

    create() {

        // fundo do jogo
        this.cameras.main.setBackgroundColor("#101010");

        // =====================================
        // CRIA GRID
        // =====================================
        this.grid = new GridSystem(this);
        this.grid.create();

        // =====================================
        // BOTÃO PAUSE
        // =====================================
        const pauseBtn = this.add.text(1160, 20, "PAUSE", {
            fontSize: "26px",
            color: "#ffffff",
            backgroundColor: "#aa0000",
            padding: {
                x: 15,
                y: 8
            }
        });

        pauseBtn.setInteractive({ useHandCursor: true });

        pauseBtn.on("pointerdown", () => {

            // pausa jogo
            this.scene.pause();

            // abre tela pause
            this.scene.launch("Pause");

        });
    }
}