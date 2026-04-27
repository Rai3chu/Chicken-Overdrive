import * as Phaser from "phaser";

export default class Pause extends Phaser.Scene {

    constructor() {
        super("Pause");
    }

    create() {

        // fundo escuro transparente
        this.add.rectangle(
            640,
            360,
            1280,
            720,
            0x000000,
            0.7
        );

        // título
        this.add.text(550, 180, "PAUSADO", {
            fontSize: "42px",
            color: "#ffffff"
        });

        // =====================================
        // VOLTAR AO JOGO
        // =====================================
        const resumeBtn = this.add.text(480, 320, "VOLTAR AO JOGO", {
            fontSize: "30px",
            color: "#ffffff",
            backgroundColor: "#008800",
            padding: {
                x: 20,
                y: 10
            }
        });

        resumeBtn.setInteractive({ useHandCursor: true });

        resumeBtn.on("pointerdown", () => {

            // fecha pause
            this.scene.stop();

            // retorna game
            this.scene.resume("Game");

        });

        // =====================================
        // VOLTAR MENU
        // =====================================
        const menuBtn = this.add.text(500, 430, "VOLTAR AO MENU", {
            fontSize: "30px",
            color: "#ffffff",
            backgroundColor: "#0044aa",
            padding: {
                x: 20,
                y: 10
            }
        });

        menuBtn.setInteractive({ useHandCursor: true });

        menuBtn.on("pointerdown", () => {

            // fecha pause
            this.scene.stop();

            // fecha game
            this.scene.stop("Game");

            // abre menu
            this.scene.start("Menu");

        });
    }
}