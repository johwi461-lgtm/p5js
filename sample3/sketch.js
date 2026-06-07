let eyeOffset = 0;
let hatColorR = 200;
let hatColorG = 50;
let hatColorB = 50;
let faceX = 300;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  // 키보드 이동
  if (keyIsDown(LEFT_ARROW)) {
    faceX -= 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    faceX += 5;
  }

  // 마우스 따라 눈동자 움직임
  eyeOffset = map(mouseX, 0, width, -5, 5);

  // 얼굴
  fill(255, 220, 180);
  ellipse(faceX, 200, 200, 250);

  // 머리
  fill(50);
  arc(faceX, 150, 220, 180, PI, TWO_PI);

  // 눈 (왼쪽)
  fill(255);
  ellipse(faceX - 40, 180, 40, 25);
  fill(0);
  ellipse(faceX - 40 + eyeOffset, 180, 15, 15);

  // 눈 (오른쪽)
  fill(255);
  ellipse(faceX + 40, 180, 40, 25);
  fill(0);
  ellipse(faceX + 40 + eyeOffset, 180, 15, 15);

  // 안경
  noFill();
  stroke(0);
  rect(faceX - 60, 165, 40, 30);
  rect(faceX + 20, 165, 40, 30);
  line(faceX - 20, 180, faceX + 20, 180);

  // 코
  line(faceX, 190, faceX, 220);

  // 입 (움직임)
  noFill();
  let mouthMove = sin(frameCount * 0.1) * 10;
  arc(faceX, 240, 60, 40 + mouthMove, 0, PI);

  // 귀
  fill(255, 220, 180);
  ellipse(faceX - 100, 200, 30, 50);
  ellipse(faceX + 100, 200, 30, 50);

  // 목
  rect(faceX - 20, 260, 40, 40);

  // 몸
  fill(100, 150, 255);
  rect(faceX - 70, 300, 140, 100);

  // 모자
  fill(hatColorR, hatColorG, hatColorB);
  rect(faceX - 70, 90, 140, 40);
  arc(faceX, 90, 140, 80, PI, TWO_PI);
}

// 🔹 마우스 클릭 → 모자 색 변경
function mousePressed() {
  hatColorR = random(255);
  hatColorG = random(255);
  hatColorB = random(255);
}

// 🔹 GIF 저장 (S키)
function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('움직이는 캐릭터', 8);
  }
}