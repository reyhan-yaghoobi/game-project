export default class Shot {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.speed = 8
        this.width = 5
        this.height = 10
    }

    update() {
        this.y -= this.speed
    }

    draw(ctx) {
        ctx.fillStyle = "black"
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}