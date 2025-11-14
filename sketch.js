let croSource = "cro.png";
let sunflowerSource = "sunflower.png"
let cloudSource = "cloud.png"
let spaceSource = "space.png";
let sunriseSource = "sunrise.png";
let fogSource = "fog.png";
let moonSource = "moon.png";

let hero1;

let gravity = 0.5;
let groundY = 550

let boundL = 0;
let boundR = 600;

let platforms = [];
let platforms2 = [];
let platforms3 = [];
let scene = 0;


// let up = false;
// let down = false;
// let left = false;
// let right = false;

function preload(){
  protag = loadImage(croSource);
  sunflower = loadImage(sunflowerSource);
  cloud = loadImage(cloudSource);
  space = loadImage(spaceSource);
  sunrise = loadImage(sunriseSource);
  fog = loadImage(fogSource);
  moon = loadImage(moonSource);
}

function setup() {
  createCanvas(600, 600);
  hero1=new Hero();
  //scene 0
  platforms.push(new Platform(150,300,100,50));
  //platforms.push(new Platform(350,300,100,50));
  platforms.push(new Platform(400,200,100,50));
  platforms.push(new Platform(250,100,100,50));
  platforms.push(new Platform(350,400,100,50));
  platforms.push(new Platform(200,500,100,50));
  
  //scene 1
  platforms2.push(new Platform(500,450,100,50));
  platforms2.push(new Platform(175,400,100,50));
  platforms2.push(new Platform(-50,265,100,50));
  platforms2.push(new Platform(200,250,100,50));
  platforms2.push(new Platform(550,300,100,50));
  platforms2.push(new Platform(550,165,100,50));
  platforms2.push(new Platform(450,100,100,50));
  
  //scene 2
  platforms3.push(new Platform(100,450,100,50));
  platforms3.push(new Platform(150,400,100,50));
  platforms3.push(new Platform(200,350,100,50));
  platforms3.push(new Platform(250,300,100,50));
  platforms3.push(new Platform(300,250,100,50));
  platforms3.push(new Platform(350,200,100,50));
  
  platforms3.push(new Platform(250,100,100,50));
  //platforms3.push(new Platform(150,450,50,25));
  //platforms3.push(new Platform(450,100,100,50));
  
  
}

function draw() {
  if(scene == 0){
    background(220);
    image(sunrise, -75,-75,750,750)
    

  fill("green");
  rect(0, groundY, width, height - groundY);
    
    image(sunflower, 0,500,50,50);
    image(sunflower, 50,500,50,50);
    image(sunflower, 100,500,50,50);
    image(sunflower, 450,500,50,50);
    image(sunflower, 350,500,50,50);
    image(sunflower, 400,500,50,50);
    image(sunflower, 500,500,50,50);
    image(sunflower, 550,500,50,50);
    
  
  
  for(let p of platforms){
    p.display();
  }
  
  
  hero1.display();
  hero1.update();
  }
  
  if(scene == 1){
    background(100);
    image(fog, -75,-75,750,750)
    
    fill("gray");
    rect(0, groundY, width, height - groundY);
    
    for(let p of platforms2){
    p.display();
  }
    hero1.display();
    hero1.update();
  }
  
  if(scene == 2){
    image(space, -75,-75,750,750)
    push();
    imageMode(CENTER);
    image(moon, width/2, 50, 200,200);
    pop();
    
    fill("black");
    rect(0, groundY, width, height - groundY);
    
    for(let p of platforms3){
    p.display();
  }
    hero1.display();
    hero1.update();
    
  }
  
  
  if(scene == 3){
    image(space, -75,-75,750,750)
    push();
    imageMode(CENTER);
    image(moon, width/2, height/2, 400,400);
    image(protag, width/2, 80, 50,50)
    textAlign(CENTER);
    textStyle(BOLD);
    fill("black");
    text("You win, cro", width/2, height/2)
    pop();
    
    
    
    
  }
  
}

class Hero{
  constructor(){
    this.x=width/2;
    this.y=height;
    this.size=25;
    this.speed=5;
    this.velY = 0;
    this.jumpForce = -12;
    this.onGround = false;
    
    this.img = protag;
    this.flip = 1;
    
    this.alive = true;
  }
  display(){
    push();
    translate(this.x, this.y-10)
    scale(this.flip, 1);
    imageMode(CENTER);
    image(this.img, 0,0,this.size*2, this.size*2);
    pop();


  }
  update(){
    if(keyIsDown(65)) {
      this.x -= this.speed;
      this.flip = 1;
    }
    if(keyIsDown(68)) {
      this.x += this.speed; 
      this.flip = -1;
    }
    
    this.velY += gravity;
    
    this.y += this.velY;
    
    
    this.onGround = false;
    if(scene == 0){
        for (let p of platforms) {

        if (this.x + this.size / 2 > p.x && this.x - this.size / 2 < p.x + p.w && this.y + this.size / 2 >= p.y && this.y + this.size / 2 <= p.y + this.velY + 1 && this.velY >= 0) {

          this.y = p.y - this.size / 2;
          this.velY = 0;
          this.onGround = true;
        }
      }
    }
    if(scene == 1){
      for (let p of platforms2) {

        if (this.x + this.size / 2 > p.x && this.x - this.size / 2 < p.x + p.w && this.y + this.size / 2 >= p.y && this.y + this.size / 2 <= p.y + this.velY + 1 && this.velY >= 0) {

          this.y = p.y - this.size / 2;
          this.velY = 0;
          this.onGround = true;
        }
      }
      
    }
    
    if(scene == 2){
      for (let p of platforms3) {

        if (this.x + this.size / 2 > p.x && this.x - this.size / 2 < p.x + p.w && this.y + this.size / 2 >= p.y && this.y + this.size / 2 <= p.y + this.velY + 1 && this.velY >= 0) {

          this.y = p.y - this.size / 2;
          this.velY = 0;
          this.onGround = true;
        }
      }
      
    }
    
    
    
    if(this.y + this.size / 2 >= groundY){
      this.y = groundY - this.size / 2;
      this.velY = 0;
      this.onGround = true;
      
    }
    
    //stops from going off the screen on the left and right
    if(this.x - this.size / 2 < boundL){
      this.x = boundL + this.size / 2;
    }
    if(this.x + this.size / 2 > boundR){
      this.x = boundR - this.size / 2;
    }
    
    
    if(keyIsDown(87) && this.onGround){
      this.velY = this.jumpForce;
      
    }
    
    
    
    
    //scene switch
    if(this.y < 0){
        
      scene++;
      this.y = groundY;
      
    }
    
  }
}

class Platform {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  display() {
    fill("blue");
    noStroke();
    //rect(this.x, this.y, this.w, this.h);
    image(cloud, this.x,this.y-20,this.w,this.h);
  }
}


