// ==========================================
// IMPORTA CSS
// ==========================================
import "./style.css";

// ==========================================
// IMPORTA PHASER 3
// ==========================================
import * as Phaser from "phaser";

// ==========================================
// IMPORTA CENAS
// ==========================================
import Menu from "./scenes/Menu.js";
import Game from "./scenes/Game.js";
import Pause from "./scenes/Pause.js";

// ==========================================
// CONFIGURAÇÃO DO JOGO
// ==========================================
const config = {
    type: Phaser.AUTO,

    width: 1280,
    height: 720,

    parent: "app",

    backgroundColor: "#1a1a1a",

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: [Menu, Game, Pause]
};

// ==========================================
// INICIA JOGO
// ==========================================
new Phaser.Game(config);