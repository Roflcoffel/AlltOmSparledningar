class Matning {
    constructor(x, y, hasBattery) {
        this.x = x,
        this.y = y,
        this.hasBattery = hasBattery,
        this.hitboxes = {
            likriktare: new Hitbox("likriktare", this.x-1, this.y-1, 152, 102),
            batteri: new Hitbox("batteri", this.x+50, this.y+130, 40, 40),
            matnigsmotstånd: new Hitbox("matnigsmotstånd", this.x+30, this.y+200, 30, 80),
            paralleldrosslar: new Hitbox("paralleldrosslar", this.x+10, this.y+300, 70, 60)
        }
    }

    Build() {
        this._DrawLikriktare(this.x, this.y, this.hasBattery)
        this._DrawMatningsmotstånd(this.x+40, this.y+200)
        this._DrawDrossel(this.x+20, this.y+310)
        line(this.x+30, this.y+300, this.x+68, this.y+300)
        this._DrawDrossel(this.x+50, this.y+310)
        line(this.x+30, this.y+360, this.x+60, this.y+360)
        line(this.x+45, this.y+360, this.x+45, this.y+400)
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

    ShowInfo() {
        for (const name in this.hitboxes) {
            const hitbox = this.hitboxes[name];
            if(hitbox.hover) {
                console.log("Clicked " + name)
                let element = document.getElementById(name + "-modal")
                element.hidden = !element.hidden 
            }
        }
    }

    _ResetStroke() {
        stroke(0)
        strokeWeight(2)
    }

    _DrawHover(hitbox_key, color) {
        this.hitboxes[hitbox_key].Draw(color)
    }

    _DrawLikriktare(x, y, hasBattery=true, scale=1) {
        let w = 150*scale
        let h = 100*scale

        //Private methods start with a "_"
        this._DrawHover("likriktare", color(122, 52, 202))
        rect(x,y,w,h)
        this._ResetStroke()
        strokeWeight(2)
        fill(0)
        noStroke()
        text("=",x+w-30,y+h)
        text("~",x+5,y+30)
        stroke(0)
        fill(255)
        line(x,y+h,x+w,y)

        // + and - lines
        line(x+20, y+h, x+20, y+240)
        line(x+w-20, y+h, x+w-20, y+500)

        if(hasBattery) {
            this._DrawBatteri(x+40,y+150)
        }
    }

    _DrawBatteri(x, y) {
        let padding = 18

        this._DrawHover("batteri", color(122, 52, 202))
        //Vertical Lines
        for (let i = 1; i < 3; i++) {
            line(x+(i*padding)+8,y-5,x+(i*padding)+8,y+8)   
            line(x+(i*padding),y-13,x+(i*padding),y+13)
        }
        //Horizontal Lines
        line(x+padding+10,y+1,x+padding+16,y+1)
        line(x-(1*padding),y+1,x+padding,y+1)
        line(x+(2*padding)+8,y+1,x+(5*padding),y+1)
        this._ResetStroke()
    }

    _DrawMatningsmotstånd(x, y, scale=1) {
        let w = 10*scale
        let h = 80*scale

        this._DrawHover("matnigsmotstånd", color(122, 52, 202))
        rect(x, y, w, h)
        this._ResetStroke()

        fill(0)
        triangle(x-8, y+(h/2)-5, x, y+(h/2), x-8, y+(h/2)+5)
        triangle(x+w+8, y+(h/5)-5, x+w, y+(h/5), x+w+8, y+(h/5)+5)
        triangle(x+w+8, y+h-(h/5)-5, x+w,y+h-(h/5), x+w+8, y+h-(h/5)+5)
        fill(255)

        line(x-8, y+(h/2), x-18, y+(h/2))
        line(x+w+8, y+(h/5), x+w+18, y+(h/5))
        line(x+w+8, y+h-(h/5), x+w+18, y+h-(h/5))
        line(x+w+18, y+(h/5), x+w+18, y+h+20)
    }

    _DrawDrossel(x, y, scale=1) {
        let w = 20*scale
        let h = 40*scale

        this._DrawHover("paralleldrosslar", color(122, 52, 202))
        fill(0)
        rect(x, y, w, h)
        fill(255)
        this._ResetStroke()

        line(x+(w/2),y-10,x+(w/2),y+h+10)
    }
}

