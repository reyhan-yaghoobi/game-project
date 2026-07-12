import Player from "@/classes/Player.js";
import Obstacle from "@/classes/Obstacle.js";
import Shot from "@/classes/Shot.js";
import Fuel from "@/classes/Fuel.js";

export default class GameEngine {
    constructor(canvas) {
        this.canvas = canvas
        this.ctx = canvas.getContext("2d")
        const startX = (this.canvas.width / 2) - 20;
        const startY = this.canvas.height - 50;

        this.player = new Player(startX, startY)
        this.keys = {}
        this.setupKeyboard()

        this.obstacle = []
        this.shots = []

        this.maxLives = 3
        this.lives = this.maxLives
        this.isStop = false
        this.isGameOver = false

        this.isStarted = false;

        this.fuelSystem = new Fuel()
        this.fuels = []

    }

    spawnFuel() {
        const fuelWidth = 30
        const randomX = Math.random() * (this.canvas.width - fuelWidth)
        const randomSpeed = 2 + Math.random() * 3
        const newFuel = new Obstacle(randomX, -30, randomSpeed, "blue")
        this.fuels.push(newFuel)
    }

    spawnObstacle() {
        const obstacleWidth = 30
        const randomX = Math.random() * (this.canvas.width - obstacleWidth)
        const randoSpeed = 2 + Math.random() * 3
        const newObstacle = new Obstacle(randomX, -30, randoSpeed)
        this.obstacle.push(newObstacle)
    }

    spawnShot() {
        const shotX = this.player.x + (this.player.width / 2) - 2.5
        const shotY = this.player.y - 10

        const newShot = new Shot(shotX, shotY)
        this.shots.push(newShot)
    }

    setKeyBoardValue(event, value) {
        switch (event.key) {
            case "ArrowDown":
                this.keys["ArrowDown"] = value
                break;
            case "ArrowUp":
                this.keys["ArrowUp"] = value
                break;
            case "ArrowLeft":
                this.keys["ArrowLeft"] = value
                break;
            case "ArrowRight":
                this.keys["ArrowRight"] = value
                break;
            default:
                return;
        }
    }

    setupKeyboard() {
        window.addEventListener("keydown", (event) => {
            this.setKeyBoardValue(event, true)
        })

        window.addEventListener("keyup", (event) => {
            this.setKeyBoardValue(event, false)
        })
    }

    loseLife() {
        // console.log("lives1=" + this.lives)
        if (this.isGameOver || this.isStop) {
            return
        }
        this.lives--
        console.log("lives2=" + this.lives)

        if (this.lives <= 0) {
            this.lives = 0
            this.handleGameOver()
            return
        }

        this.setStop()
    }


    handleGameOver() {
        this.isGameOver = true

        setTimeout(() => {
            this.resetGame()
        }, 1000)
    }


    setStop() {
        this.isStop = true

        setTimeout(() => {
            this.isStop = false
        }, 1000)
    }

    update() {
        if (!this.isStarted || this.isGameOver) {
            return;
        }

        if (this.keys["ArrowDown"]) {
            this.player.moveDown()
        }

        if (this.keys["ArrowUp"]) {
            this.player.moveUp()
        }

        if (this.keys["ArrowLeft"]) {
            this.player.moveLeft()
        }

        if (this.keys["ArrowRight"]) {
            this.player.moveRight()
        }

        for (let i = 0; i < this.obstacle.length; i++) {
            let obstacle = this.obstacle[i]
            obstacle.update()
            if (this.checkCollision(this.player, obstacle)) {
                this.loseLife();
                return
            }
        }


        for (let i = 0; i < this.shots.length; i++) {
            let shot = this.shots[i]
            shot.update()
        }

        for (let i = this.shots.length - 1; i >= 0; i--) {
            let shot = this.shots[i]
            for (let j = this.obstacle.length - 1; j >= 0; j--) {
                let obstacle = this.obstacle[j]
                if (this.checkCollision(shot, obstacle)) {
                    this.obstacle.splice(j, 1)
                    this.shots.splice(i, 1)
                    break;
                }
            }
        }
        for (let i = this.fuels.length - 1; i >= 0; i--) {
            let fuel = this.fuels[i]
            fuel.update()

            for (let j = this.shots.length - 1; j >= 0; j--) {
                let shot = this.shots[j]
                if (this.checkCollision(shot, fuel)) {
                    this.fuelSystem.addFuel()
                    this.fuels.splice(i, 1)
                    this.shots.splice(j, 1)
                    break;
                }
            }
        }

    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
        this.player.draw(this.ctx)
        for (let i = 0; i < this.obstacle.length; i++) {
            this.obstacle[i].draw(this.ctx)
        }
        for (let i = 0; i < this.shots.length; i++) {
            this.shots[i].draw(this.ctx)
        }
        for (let i = 0; i < this.fuels.length; i++) {
            this.fuels[i].draw(this.ctx);
        }

    }


    checkCollision(rect1, rect2) {
        return (
            rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y
        );
    }

    resetGame() {
        alert("شما باختید!")
        clearInterval(this.timer)
        clearInterval(this.timerShots)
        clearInterval(this.fuelTimer)
        clearInterval(this.fuelSpawnTimer)

        this.lives = this.maxLives
        this.isStop = false
        this.isGameOver = false
        this.isStarted = true
        this.keys = {}
        this.obstacle = []
        this.shots = []
        this.fuels = []
        this.fuelSystem.reset()
        this.player.x = (this.canvas.width / 2) - 20
        this.player.y = this.canvas.height - 50;

        this.timer = setInterval(() => {
            this.spawnObstacle();
        }, 1500);

        this.timerShots = setInterval(() => {
            this.spawnShot()
        }, 500)

        this.fuelTimer = setInterval(() => {
            if (!this.isGameOver && !this.isStop && this.isStarted) {
                this.fuelSystem.decrease()
                console.log("start")
                if (this.fuelSystem.currentFuel <= 0) {
                    this.handleGameOver()
                }
            }
        }, 1000)

        this.fuelSpawnTimer = setInterval(() => {
            if (!this.isGameOver && !this.isStop && this.isStarted) {
                this.spawnFuel()
            }
        }, 4000)
    }


    start() {
        if (this.isStarted) return

        this.isStarted = true
        this.timer = setInterval(() => {
            this.spawnObstacle()
        }, 1500)

        this.timerShots = setInterval(() => {
            this.spawnShot()
        }, 500)

        this.fuelTimer = setInterval(() => {
            if (!this.isGameOver && !this.isStop && this.isStarted) {
                this.fuelSystem.decrease()
                console.log(this.fuelSystem.currentFuel)
                if (this.fuelSystem.currentFuel <= 0) {
                    this.handleGameOver()
                }
            }
        }, 1000)


        this.fuelSpawnTimer = setInterval(() => {
            if (!this.isGameOver && !this.isStop && this.isStarted) {
                this.spawnFuel()
            }
        }, 4000)
        const loop = () => {
            this.update()
            this.draw()
            setTimeout(loop, 15)
        }
        loop()

    }

    getFuelValue() {
        return this.fuelSystem.currentFuel;
    }
}