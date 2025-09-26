let drawing = [];
let isDrawing = false;
let synth;
let instrumentalAudio;

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('canvas-container');
    background(0);
    synth = new Tone.Synth().toDestination();
    instrumentalAudio = document.getElementById('instrumental-audio');
    document.getElementById('clear-canvas').addEventListener('click', () => {
        drawing = [];
        background(0);
    });
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

function mousePressed() {
    isDrawing = true;
    drawing.push([]);
    // Reproducir instrumental
    if (instrumentalAudio) {
        instrumentalAudio.play();
    }
}

function mouseReleased() {
    isDrawing = false;
    // Pausar instrumental
    if (instrumentalAudio) {
        instrumentalAudio.pause();
        instrumentalAudio.currentTime = 0;
    }
}

function draw() {
    background(0);
    if (isDrawing && drawing.length > 0 && mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        drawing[drawing.length - 1].push({ x: mouseX, y: mouseY });
    }
    // Dibujar estrellas en cada punto
    for (let path of drawing) {
        for (let pt of path) {
            drawStar(pt.x, pt.y, 8, 20, 5);
        }
    }
}

// Función para dibujar una estrella en p5.js
function drawStar(x, y, radius1, radius2, npoints) {
    let angle = TWO_PI / npoints;
    let halfAngle = angle / 2.0;
    fill(255);
    noStroke();
    beginShape();
    for (let a = 0; a < TWO_PI; a += angle) {
        let sx = x + cos(a) * radius2;
        let sy = y + sin(a) * radius2;
        vertex(sx, sy);
        sx = x + cos(a + halfAngle) * radius1;
        sy = y + sin(a + halfAngle) * radius1;
        vertex(sx, sy);
    }
    endShape(CLOSE);
}

// Utilidad de p5.js para mapear valores
function map(value, start1, stop1, start2, stop2) {
    return start2 + (stop2 - start2) * ((value - start1) / (stop1 - start1));
}