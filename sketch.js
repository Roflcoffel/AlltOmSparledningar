let font_size = 42

function preload() {}

function setup() {
    createCanvas(1280, 720)
    //background(255)

    textFont('Roboto');
    textSize(font_size);
}

function draw() {
    background(222,222,222)

    text("Hello World", width/2-128, height/2-100)

    fill(200,0,0)
    circle(width/2-25,height/2-25,50)
}

function update() {

}
