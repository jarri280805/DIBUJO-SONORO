let drawing = [];
let isDrawing = false;

function setup() {
    let canvas = createCanvas(600, 400);
    canvas.parent('canvas-container');
    background(255);
}

function mousePressed() {
    isDrawing = true;
    drawing.push([]);
}

function mouseReleased() {
    isDrawing = false;
}

function draw() {
    if (isDrawing && mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        drawing[drawing.length - 1].push({ x: mouseX, y: mouseY });
    }
    background(255);
    stroke(0);
    strokeWeight(2);
    noFill();
    for (let path of drawing) {
        beginShape();
        for (let pt of path) {
            vertex(pt.x, pt.y);
        }
        endShape();
    }
}

document.getElementById('play-sound').addEventListener('click', () => {
    if (drawing.length === 0) return;
    // Reproducir sonido según el dibujo
    let synth = new Tone.Synth().toDestination();
    let now = Tone.now();
    for (let path of drawing) {
        for (let pt of path) {
            // Mapear la posición Y a una nota MIDI
            let midi = Math.floor(map(pt.y, 0, height, 72, 48)); // C5 a C3
            let freq = Tone.Frequency(midi, "midi").toFrequency();
            synth.triggerAttackRelease(freq, 0.1, now);
            now += 0.12;
        }
    }
});

// Utilidad de p5.js para mapear valores
function map(value, start1, stop1, start2, stop2) {
    return start2 + (stop2 - start2) * ((value - start1) / (stop1 - start1));
}
