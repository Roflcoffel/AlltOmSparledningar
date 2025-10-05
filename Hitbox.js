class Hitbox {
    constructor(name, x, y, w, h) {
        this.name = name
        this.x = x,
        this.y = y,
        this.w = w,
        this.h = h
    }

    Debug() {
        stroke(255,0,0)
        rect(this.x, this.y, this.w, this.h)
        stroke(0)
    }

    //Detect mouse click
}