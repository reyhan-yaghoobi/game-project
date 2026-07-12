export default class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 50;
        this.move = 5

        this.image = new Image();
        this.image.src = "/images/plane.jpg";
        this.loaded = false;
        this.image.onload = () => {
            this.loaded = true;
            console.log("plane loaded OK:", this.image.src);
        }
    }

    draw(ctx) {
        ctx.fillStyle = "#3498db";
        if (this.loaded) {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        }
    }

    moveLeft() {
        if (this.x > 0) {
            this.x -= this.move
        }
    }

    moveRight() {
        if (this.x + this.width < 600) {
            this.x += this.move;
        }
    }

    moveUp() {
        if (this.y > 0) {
            this.y -= this.move;
        }
    }

    moveDown() {
        if (this.y + this.height < 500) {
            this.y += this.move;
        }
    }
}