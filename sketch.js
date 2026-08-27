function setup() {
  createCanvas(600, 600);
   angleMode(DEGREES);
}
function draw() {
 background(255);
  noStroke();
  push();
  translate(width / 2, height / 2);
  push();
textAlign(CENTER, CENTER);
textSize(32);
textStyle(BOLD);
fill(46, 87, 41);
noStroke();
text("Happy Onam", 0, -280);
pop();
  fill(45, 86, 40);
  circle(0,0,450);
  for(let i=0;i<120;i++){
    rotate(3)
    fill(232, 130, 168);
    circle(200,24,10);
    fill(218, 60, 120);
    circle(200,24,5);
    fill(73, 179, 57)
    circle(188,22,9)
    fill(247, 197, 72);
    circle(0,0,360)
    
  }
   fill(247, 197, 72);
   circle(0,0,360)
   for(let i=0;i<12;i++){
     rotate(30)
     fill(235, 85, 5);
     noStroke();
     triangle(0,-182,-45,-75,45,-75)
     circle(0,-170,20)

  rotate(15);
  fill(218, 24, 132);
  circle(0,-145,9)
  fill(244, 194, 190);
  circle(0,-129,15);
  circle(0,-170,20)
   }
  fill(255,255,255);
  circle(0,0,196);
  for(let i=0;i<8;i++){
    rotate(45)
    if(i%2===0){
      fill(155, 100, 180);
    }
    else{
        fill(247, 197, 72); 
    }
    triangle(0,90,-90,-50,90,-50)
  }
  fill(247, 250, 170);
  circle(0,0,135);
  for(let i=0;i<8;i++){
    rotate(36);
    fill(178, 1, 4);
    ellipse(0,0,-140,40);
  }
  drawDotTexture(0, 0, 30, 6, 400, color(219, 222, 42), 6); 
  drawOuterFlower(0, 0, 210, 24, 22);
  pop();
}

function drawSmallFlower(x, y, size) {
  push();
  translate(x, y); 
  for (let i = 0; i < 6; i++) {
    push();
    rotate(60 * i); 
    fill(255, 190, 210, 220);
    ellipse(0, -size * 0.4, size * 0.5, size * 0.3);
    pop();
  }
  fill(255, 220, 100);
  ellipse(0, 0, size * 0.3, size * 0.3);
   
  pop();
}
function drawOuterFlower(cx, cy, ringRadius, flowerCount, flowerSize) {
  for (let i = 0; i < flowerCount; i++) {
    let angle = 360 / flowerCount * i;
    let x = cx + cos(angle) * ringRadius;
    let y = cy + sin(angle) * ringRadius;
    drawSmallFlower(x, y, flowerSize);
     

  }
}
function drawDotTexture(cx, cy, innerRadius, outerRadius, dotCount, dotColor, dotSize) {
  push();
  translate(cx, cy);
  noStroke();
  fill(dotColor);
  for (let i = 0; i < dotCount; i++) {
    let angle = random(360);                          
    let r = random(innerRadius, outerRadius);
    let x = cos(angle) * r;
    let y = sin(angle) * r;
    ellipse(x, y, dotSize, dotSize);
  }
  pop();
}










