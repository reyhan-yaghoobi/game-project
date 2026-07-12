export default class Fuel {
    constructor() {
        this.maxFuel = 10
        this.currentFuel = 10
    }

    decrease() {
        this.currentFuel -= 1

        if (this.currentFuel < 0) {
            this.currentFuel = 0
        }
    }

    addFuel() {
        this.currentFuel += 5
        if (this.currentFuel > this.maxFuel) {
            this.currentFuel = this.maxFuel
        }
    }

    reset() {
        this.currentFuel = this.maxFuel
    }
}