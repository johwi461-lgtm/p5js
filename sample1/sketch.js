function setup() {
  createCanvas(600, 400);
  background(240);

  // 큰 배경 사각형
  fill(200, 220, 255);
  noStroke();
  rect(0, 0, 600, 200);

  fill(255, 220, 200);
  rect(0, 200, 600, 200);

  // 중앙 원
  fill(255, 100, 100);
  stroke(0);
  strokeWeight(2);
  ellipse(300, 200, 150, 150);

  // 왼쪽 원
  fill(100, 150, 255);
  noStroke();
  ellipse(150, 150, 100, 100);

  // 오른쪽 원
  fill(100, 255, 180);
  ellipse(450, 250, 120, 120);

  // 사각형들
  fill(255, 255, 100);
  rect(100, 300, 80, 50);

  fill(180, 100, 255);
  rect(400, 50, 100, 60);

  // 삼각형
  fill(255, 150, 0);
  triangle(300, 50, 250, 150, 350, 150);

  fill(0, 200, 150);
  triangle(200, 350, 150, 250, 250, 250);

  fill(150, 0, 200);
  triangle(500, 300, 450, 200, 550, 200);
}

function draw() {
  // 비워둠 (정적 작품)
}