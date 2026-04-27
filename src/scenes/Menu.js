import * as Phaser from "phaser";

export default class Menu extends Phaser.Scene {

    constructor() {
        super("Menu");
    }

    create() {

        // fundo
        this.cameras.main.setBackgroundColor("#202020");

        // título
        this.add.text(430, 170, "Chicken Overdrive", {
            fontSize: "48px",
            color: "#ffffff"
        });

        // botão iniciar
        const startBtn = this.add.text(520, 340, "INICIAR JOGO", {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#009933",
            padding: {
                x: 20,
                y: 10
            }
        });

        startBtn.setInteractive({ useHandCursor: true });

        startBtn.on("pointerdown", () => {

            // troca para cena Game
            this.scene.start("Game");

        });
    }
}