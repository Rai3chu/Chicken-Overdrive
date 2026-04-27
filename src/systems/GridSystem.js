export default class GridSystem {

    constructor(scene) {

        this.scene = scene;

        // =============================
        // GRID 3x8
        // =============================
        this.rows = 3;
        this.cols = 8;

        // células largas
        this.cellWidth = 105;
        this.cellHeight = 90;
    }

    create() {

        this.graphics = this.scene.add.graphics();

        // largura total
        const gridWidth =
            this.cols * this.cellWidth;

        const gridHeight =
            this.rows * this.cellHeight;

        // direita
        this.startX =
            this.scene.scale.width -
            gridWidth;

        // centro vertical
        this.startY =
            (this.scene.scale.height -
            gridHeight) / 2;

        this.drawGrid();
    }

    drawGrid() {

        this.graphics.clear();

        this.graphics.lineStyle(
            3,
            0xffffff,
            1
        );

        for (let row = 0; row < this.rows; row++) {

            for (let col = 0; col < this.cols; col++) {

                const x =
                    this.startX +
                    col * this.cellWidth;

                const y =
                    this.startY +
                    row * this.cellHeight;

                this.graphics.strokeRect(
                    x,
                    y,
                    this.cellWidth,
                    this.cellHeight
                );
            }
        }
    }
}