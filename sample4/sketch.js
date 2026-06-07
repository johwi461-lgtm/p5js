function setup() {
  createCanvas(600, 400);
  noStroke();
}

function draw() {
  background(240);

  
  fill(200, 220, 255);
  rect(0, 0, 600, 200);

  fill(255, 220, 200);
  rect(0, 200, 600, 200);

  
  let t = frameCount * 0.03;

  
  let centerSize = 150 + sin(t) * 30;

  colorMode(RGB);
  let c1 = color(255, 100, 100);
  let c2 = color(255, 255, 100);
  let centerColor = lerpColor(c1, c2, (sin(t) + 1) / 2);

  fill(centerColor);
  stroke(0);
  strokeWeight(2);
  ellipse(300, 200, centerSize, centerSize);

  
  noStroke();
  fill(100, 150, 255);
  let leftY = 150 + sin(t * 2) * 30;
  ellipse(150, leftY, 100, 100);

  
  fill(100, 255, 180);
  let rightX = 450 + cos(t * 2) * 40;
  let rightSize = 120 + sin(t * 3) * 20;
  ellipse(rightX, 250, rightSize, rightSize);

  fill(255, random(200,255), 100);
  rect(100, 300, 80, 50);

  fill(180, 100, random(200,255));
  rect(400, 50, 100, 60);

  fill(255, 150, 0);
  triangle(
    300,
    50 + sin(t * 2) * 20,
    250,
    150,
    350,
    150
  );

  fill(0, 200, 150);
  triangle(
    200,
    350,
    150 + cos(t * 2) * 20,
    250,
    250,
    250
  );

  fill(150, 0, 200);
  triangle(
    500,
    300,
    450,
    200,
    550 + sin(t * 2) * 20,
    200
  );
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('움직이는 추상화', 5);
  }
}
