class Upptag {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.hitboxes = {
            "relä": new Hitbox("relä", this.x-50, this.y, 100, 100),
            "motstånd": new Hitbox("motstånd", this.x-60, this.y+120, 30, 100),
            "drosslar": new Hitbox("seriedrosslar", this.x-90, this.y+240, 40, 125)
        }
    }
    
    Build() {
        this.DrawSäkerhetsrelä(this.x, this.y+50)
        this.DrawMotstånd(this.x-50, this.y+130)
        this.DrawDrossel(this.x-80, this.y+250)
        this.DrawDrossel(this.x-80, this.y+310)
        line(this.x-70, this.y+165, this.x-70, this.y+400)
    }

    DetectHitbox() {
        for (const name in this.hitboxes) {
            const hitbox = this.hitboxes[name];
            hitbox.Update()
        }
    }

    Debug() {
        for (const name in this.hitboxes) {
            const hitbox = this.hitboxes[name];
            hitbox.Debug()
        }
    }

    DrawSäkerhetsrelä(x, y, scale=1) {
        let d = 100
        circle(x, y, d)

        strokeWeight(4)
        line(x-30, y, x+20, y)
        strokeWeight(2)
        fill(0)
        triangle(x+20, y-10, x+40, y, x+20, y+10)
        fill(255)

        line(x-(d/2)-20, y, x-(d/2)-20, y+115)
        line(x+(d/2)+20, y, x+(d/2)+20, y+450)

        line(x-(d/2)-20, y, x-(d/2), y)
        line(x+(d/2), y, x+(d/2)+20, y)
    }

    //Parallel och Seriemotstånd
    DrawMotstånd(x, y, scale=1) {
        let w = 10*scale
        let h = 80*scale
        rect(x, y, w, h)

        fill(0)
        triangle(x-8, y+(h/5)-5, x, y+(h/5), x-8, y+(h/5)+5)
        triangle(x-8, y+h-(h/5)-5, x,y+h-(h/5), x-8, y+h-(h/5)+5)
        triangle(x+w+8, y+(h/5)-5, x+w, y+(h/5), x+w+8, y+(h/5)+5)
        
        fill(255)
        line(x, y+(h/5), x-20, y+(h/5))
        line(x+w+8, y+(h/5), x+w+18, y+(h/5))
        line(x, y+h-(h/5), x-20, y+h-(h/5))
        line(x+w+18, y+(h/5), x+w+110, y+(h/5))
    }

    DrawDrossel(x, y, scale=1) {
        let w = 20*scale
        let h = 40*scale

        fill(0)
        rect(x, y, w, h)
        fill(255)

        line(x+(w/2),y-10,x+(w/2),y+h+10)
    }
}

