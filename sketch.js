let font_size = 42
let matning, upptag

function preload() {}

function setup() {
    createCanvas(windowWidth, windowHeight)
    //background(255)

    textFont('Roboto');
    textSize(font_size);

    matning = new Matning(600,200)
    upptag = new Upptag(1200,200)
}

function draw() {
    background(250,250,250)

    strokeWeight(2)

    matning.Build()
    upptag.Build()

    rails(0, height-350)

    matning.DetectHitbox()
    upptag.DetectHitbox()
}

function mouseClicked() {
    matning.ShowInfo()
}

// Räl och isolering
function rails(x, y) {
    strokeWeight(4)
    line(x, height/2+140, x+width, height/2+140)
    line(x, height/2+240, x+width, height/2+240)
    strokeWeight(2)

    //Isolering
    line(x+500, y-10, x+520, y-10)
    line(x+510, y-10, x+510, y+10)

    line(x+width-520, y-10, x+width-500, y-10)
    line(x+width-510, y-10, x+width-510, y+10)
}