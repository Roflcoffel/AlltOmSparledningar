class Hitbox {
    constructor(name, x, y, w, h) {
        this.name = name
        this.x = x,
        this.y = y,
        this.w = w,
        this.h = h,
        this.hover = false
    }

    Debug() {
        stroke(255,0,0)
        rect(this.x, this.y, this.w, this.h)
        stroke(0)
    }

    Update() {
        this.hover = (mouseX > this.x && mouseX < this.x+this.w && mouseY > this.y && mouseY < this.y+this.h)
    }

    Draw(color) {
        if(this.hover) {
            stroke(color)
            strokeWeight(4)   
        }
    }
}