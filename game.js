//12/15
/*~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */
function flr(a){
    return Math.floor(a);
}
function abs(a){
    return Math.abs(a);
}
function sign(a){
    return Math.sign(a);
}


/*~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');//叫出繪圖的工具
const tintCanvas = document.createElement('canvas');
const tintCtx = tintCanvas.getContext('2d');//圖片染色用
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let TILE_SIZE = flr(canvas.height / 10); // 取整 比較不會出現小數要取概數導致的誤差
canvas.style.backgroundSize = `${TILE_SIZE}px ${TILE_SIZE}px` /*-要換成駝峰式*/ 


/*~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */
let alive = true;

const map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];
const ROWS = map.length;
const COLS = map[0].length;

const player = {
    col: 1,           
    row: 1,           
    px: 1 * TILE_SIZE,
    py: 1 * TILE_SIZE,
    targetPx: 1 * TILE_SIZE,
    targetPy: 1 * TILE_SIZE,
    Dx:0,
    Dy:0,
    nextdx:0,
    nextdy:0,
    isMoving: false,    
    speed: 0.35*TILE_SIZE,
    hpMax:100,
    hp:100,
    dhp:100,
    hurt:false,
    ht:0,
    point:0,
    time:0
};

const box ={
    bT:180,
    bc:[],
    br:[],
    bt:[],
    bi:[]
}



const camera = {
    cx: 1 * TILE_SIZE,
    cy: 1 * TILE_SIZE,
    sp:0.1
};

let gt = 0;


/*~~~~~~~~~~~~~~~~圖片載入~~~~~~~~~~~~~~~~~~*/ 
function loadImg(src){
    const img = new Image();
    img.src = src;
    return img;
}
const spriteImg = {
    splayer:loadImg("./Image/player.png"),
    sbackground: loadImg("./Image/background.png"),
    sbox: loadImg("./Image/box.png"),
    senemy: loadImg("./Image/enemy.png"),
    sbeam: loadImg("./Image/beam.png"),
    sloot: loadImg("./Image/loot.png")
}
class images{
    constructor(simg,sx,sy,sw,sh){
        this.simg = simg;
        this.sx = sx;
        this.sy = sy;
        this.sw = sw;
        this.sh = sh;
    }
    draw(x,y){
        ctx.drawImage(this.simg,this.sx,this.sy,this.sw,this.sh,x,y,TILE_SIZE,TILE_SIZE);
    }

    rdraw(x,y,deg){
        ctx.save();
        ctx.translate(x + TILE_SIZE/2,y + TILE_SIZE/2);
        ctx.rotate(deg * Math.PI/180);
        ctx.drawImage(this.simg,this.sx,this.sy,this.sw,this.sh,-TILE_SIZE/2,-TILE_SIZE/2,TILE_SIZE,TILE_SIZE);
        ctx.restore();
    }
}
const img = {
    player:{
        idle:[[],[]],
        hurti: [],
        move:[],
        hurtm:[],
        tail:[[],[]]
    },
    road:[],
    wall: loadImg("./Image/wall.png"),
    box:[[],[],[]],
    enemy:{
        idle:[[],[]],
        move:[],
        tail:[[],[]],
        beam:[]
    },
    money:[],
    apple:[[],[]]
};
function pushpic(){
    //road
    for(let i=0;i<4;i++){
        img.road.push(new images(spriteImg.sbackground,i*16,0,16,16));
    }
    //player idle
    for(let i=0;i<2;i++){
        for(let j=0;j<4;j++){
            img.player.idle[i].push(new images(spriteImg.splayer,j*16,i*16,16,16));
        }
    }
    //player hurt
    for(let i=0;i<4;i++){
        img.player.hurti.push(new images(spriteImg.splayer,i*16,7*16,16,16));
    }
    //player move
    for(let i=0;i<4;i++){
        img.player.move.push(new images(spriteImg.splayer,i*16,4*16,16,16));
    }
    //player tail
    for(let i=0;i<2;i++){
        for(let j=0;j<4;j++){
            img.player.tail[i].push(new images(spriteImg.splayer,j*16,(i+5)*16,16,16));
        }
    }
    //player hurt move
    for(let i=0;i<4;i++){
        img.player.hurtm.push(new images(spriteImg.splayer,i*16,8*16,16,16));
    }
    //box
    img.box[0].push(new images(spriteImg.sbox,0,0,36,36));
    for(let i=1;i<3;i++){
        img.box[1].push(new images(spriteImg.sbox,i*36,0,36,36));
    }
    for(let i=3;i<5;i++){
        img.box[2].push(new images(spriteImg.sbox,i*36,0,36,36));
    }

    //enemy
    for(let i=0;i<2;i++){
        for(let j=0;j<4;j++){
            img.enemy.idle[i].push(new images(spriteImg.senemy,j*16,i*16,16,16));
        }
    }

    for(let i=0;i<4;i++){
        img.enemy.move.push(new images(spriteImg.senemy,i*16,2*16,16,16));
    }

    for(let i=0;i<2;i++){
        for(let j=0;j<4;j++){
            img.enemy.tail[i].push(new images(spriteImg.senemy,j*16,(i+3)*16,16,16));
        }
    }
    
    for(let i=0;i<3;i++){
        img.enemy.beam.push(new images(spriteImg.sbeam,i*16,0,16,16));
    }
    //loot
    for(let i=0;i<5;i++){
        img.money.push(new images(spriteImg.sloot,i*16,0,16,16));
    }
    
    for(let i=0;i<2;i++){
        img.apple[0].push(new images(spriteImg.sloot,i*16,16,16,16));
    }
    for(let i=2;i<4;i++){
        img.apple[1].push(new images(spriteImg.sloot,i*16,16,16,16));
    }

}
pushpic();


/*~~~~~~~~~~~~~~角色動作~~~~~~~~~~~~~~~~~~~ */
function tileNow(x){
    return flr(x/TILE_SIZE + 0.5);
}
function calculateDestination(dx, dy) {
    if (player.isMoving) {
        player.nextdx=dx;
        player.nextdy=dy;
        return;
    }

    player.col = tileNow(player.px);
    player.row = tileNow(player.py);
    let nextCol = player.col;
    let nextRow = player.row;
    
    player.Dx=dx;
    player.Dy=dy;

    while (map[nextRow + dy][nextCol + dx] ===0) {
        nextCol += dx;  
        nextRow += dy;
    }
    
    if (nextCol !== player.col || nextRow !== player.row) {
        player.col = nextCol;
        player.row = nextRow;
        player.targetPx = player.col * TILE_SIZE;
        player.targetPy = player.row * TILE_SIZE;
        player.isMoving = true;
    }
    else{
        player.px = player.col * TILE_SIZE;
        player.py = player.row * TILE_SIZE;
    }
}

function placeBox(){
    player.isMoving = false;
    const cb = tileNow(player.px);
    const rb = tileNow(player.py);
    const Dx = player.Dx;
    const Dy = player.Dy;
    
    const hasEnemy = enemies.some(e => tileNow(e.px) === cb+Dx*3 && tileNow(e.py) === rb+Dy*3);
    const hasLoot = loots.some(l => l.xr === cb+Dx*3 && l.yr === rb+Dy*3);

    if (map[rb+Dy]?.[cb+Dx] === 0 && map[rb+Dy*2]?.[cb+Dx*2] === 0 && map[rb+Dy*3]?.[cb+Dx*3] === 0){
        if(!(hasEnemy||hasLoot)){                //?.可以避免map[]爆掉之後下一個[]找不到
            map[rb+Dy*3][cb+Dx*3] = box.bc.length+10; //10(含)以後都是box
            box.bc.push(cb+Dx*3);
            box.br.push(rb+Dy*3);
            box.bt.push(0);
            box.bi.push(0);
        }
    }

    calculateDestination(Dx,Dy);
    for (const e of enemies){
        if (e.isMoving){
            e.isMoving = false;
            e.enemyDestination();
        }
    }
}

function playerHurt(damage){
    player.hp -= damage;
    player.hp = Math.max(0,player.hp);
    player.hurt = true;
}

/*~~~~~~~~~~~~~~敵人~~~~~~~~~~~~~~~~~~~ */
class Enemy {
    constructor(col,row,speed,color,hpMax,cd,damage,At = 60){
        this.col = col;
        this.row = row;
        this.px = col * TILE_SIZE;
        this.py = row * TILE_SIZE;
        this.targetPx = col * TILE_SIZE;
        this.targetPy = row * TILE_SIZE;
        this.Dx = 0;
        this.Dy = 0;
        this.isMoving = false;
        this.speed = speed;        
        this.color = color;
        this.hpMax = hpMax;
        this.hp = hpMax;
        this.hurt = false;
        this.time = 0;
        this.cd = cd;
        this.ct = 0;
        this.At = At;
        this.at = At + 30 + 1;
        this.damage = damage;
    }
    
    enemyDestination(){
        if (this.isMoving) {
            return;
        }

        this.targetPx =player.px;
        this.targetPy =player.py;
        this.col = tileNow(this.px);
        this.row = tileNow(this.py);

        let nextCol = this.col;
        let nextRow = this.row;
        player.col = tileNow(player.px);
        player.row = tileNow(player.py);

        const depc = player.col - this.col;
        const depr = player.row - this.row;


        if(abs(depc)>abs(depr) && map[this.row][this.col + sign(depc)] === 0){
            this.Dx = sign(depc);
            this.Dy = 0;
        }
        else if(map[this.row + sign(depr)][this.col] === 0){
            this.Dx = 0;
            this.Dy = sign(depr);
        }
        else if(map[this.row][this.col - sign(depc)] === 0){
            this.Dx = -sign(depc);
            this.Dy = 0;
        }
        else if(map[this.row - sign(depr)][this.col] === 0){
            this.Dx = 0;
            this.Dy = -sign(depr);
        }
        else{
            return;
        }

        const dx = this.Dx;
        const dy = this.Dy;

        while (map[nextRow + dy][nextCol + dx] ===0 && sign(dx)*sign(player.col-nextCol)+sign(dy)*sign(player.row-nextRow) > 0) {
            nextCol += dx;  
            nextRow += dy;
        }

        if (nextCol !== this.col || nextRow !== this.row) {
            this.col = nextCol;
            this.row = nextRow;
            this.targetPx = this.col * TILE_SIZE;
            this.targetPy = this.row * TILE_SIZE;
            this.isMoving = true;
        }
        else{
            this.px = this.col * TILE_SIZE;
            this.py = this.row * TILE_SIZE;
        }
    }

    enemyAttack(c,r,dx,dy){
        let j = 1;
        while (map[r + dy * j][c + dx * j] === 0) { 
            const b = (tileNow(player.px) == c + dx * j) && (tileNow(player.py) == r + dy * j) && !player.hurt;
            if(b){
                playerHurt(this.damage);
                break;
            }
        j++;
        }
    }

    enemyUpdate(){
        if (this.isMoving) {
            const diffX = this.targetPx - this.px;
            const diffY = this.targetPy - this.py;

            const distance = abs(diffX) + abs(diffY);

            if (distance <= this.speed) {
                this.px = this.targetPx;
                this.py = this.targetPy;
                this.ct = 0;
                this.at = 0;
                this.isMoving = false;    
            } 
            else {
                this.px += (diffX / distance) * this.speed;
                this.py += (diffY / distance) * this.speed;
            }
        }
        if(!this.isMoving && this.cd < this.ct){
            this.enemyDestination();
        }
        else if(this.at > this.At + 30){
            this.ct ++;
        }
        else{
            this.at ++;
        }
    }

    drawEnemy(){
        const Dx = this.Dx;
        const Dy = this.Dy;
        const d = Dx + 2*Dy;
        const arr=[2,-2,-1,1]
        const direction = d === 0 ? 0 : arr.indexOf(d);

        if(this.isMoving){
            img.enemy.move[direction].draw(this.px,this.py);

            const distanceHasMoved = () => { //不能用function(因為不知道this是誰可能會報錯)
                let k = 0;
                let c = tileNow(this.px);
                let r = tileNow(this.py);
                while(map[r - Dy][c - Dx] ===0){
                    c -= Dx;  
                    r -= Dy;
                    k += 1;
                }
                return k;
            }
            if(distanceHasMoved()==2){
                img.enemy.tail[1][direction].draw(this.px-TILE_SIZE*Dx,this.py-TILE_SIZE*Dy);
            }
            if(distanceHasMoved()>2){
                img.enemy.tail[1][direction].draw(this.px-TILE_SIZE*Dx*2,this.py-TILE_SIZE*Dy*2);
                img.enemy.tail[0][direction].draw(this.px-TILE_SIZE*Dx,this.py-TILE_SIZE*Dy);
            }

        }
        else{
            const T = 60;
            this.time %= T;
            img.enemy.idle[flr(2*this.time/T)][direction].draw(this.px,this.py);
            this.time ++;
        }
    }
    drawBeam(){
        const c = tileNow(this.px);
        const r = tileNow(this.py);

        const dirs =[ 
            [ 1, 0,  0], 
            [ 0, 1, 90],
            [-1, 0,180], 
            [ 0,-1,270] 
        ];

        if(this.at > 0 && this.at < 30){
            ctx.fillStyle = this.color;
            for (const [dx, dy, deg] of dirs) { 
                let i = 1;
                while (map[r + dy * i][c + dx * i] === 0) { 
                    const X = (c + dx * i) * TILE_SIZE; 
                    const Y = (r + dy * i) * TILE_SIZE; 
                    ctx.save();
                    ctx.translate(X + TILE_SIZE/2,Y + TILE_SIZE/2);
                    ctx.rotate(deg * Math.PI/180);
                    ctx.globalAlpha = 0.1;
                    ctx.fillRect(-TILE_SIZE/2,-TILE_SIZE/2,TILE_SIZE,TILE_SIZE)
                    ctx.globalAlpha = 0.2;
                    ctx.fillRect(-TILE_SIZE/2,-TILE_SIZE/2 * this.at / 30,TILE_SIZE,TILE_SIZE * this.at / 30)
                    ctx.restore();
                    i++; 
                } 
            } 
            ctx.globalAlpha = 1;
        }
        if(this.At + 30 > this.at && this.at > 30){
            for (const [dx, dy, deg] of dirs) { 
                let i = 1;

                this.enemyAttack(c,r,dx,dy);

                while (map[r + dy * i][c + dx * i] === 0) { 
                    const X = (c + dx * i) * TILE_SIZE; 
                    const Y = (r + dy * i) * TILE_SIZE;if (map[r + dy * (i + 1)][c + dx * (i + 1)] !== 0) { 
                        img.enemy.beam[2].rdraw(X, Y, deg); 
                    } 
                    else if (i === 1) { 
                        img.enemy.beam[0].rdraw(X, Y, deg);  
                    } else { 
                        img.enemy.beam[1].rdraw(X, Y, deg);  
                    } 
                    i++; 
                } 
            } 
        }
    }
}
const enemies = [];
enemies.push(new Enemy(COLS-2,ROWS-2,0.35*TILE_SIZE,'#db3442',100,30,5,60));
enemies.push(new Enemy(COLS-3,ROWS-3,0.35*TILE_SIZE,'#4234db',100,60,5,60));

function drop(){
    while(true){
        xr=flr(Math.random() * COLS );
        yr=flr(Math.random() * ROWS );
        if (map[yr][xr] === 0){
            enemies.push(new Enemy(xr,yr,0.35*TILE_SIZE,'#34db3f',100,600,60,1));
            return;
        }
    }
}


/*~~~~~~~~~~~~~~~~~掉落物(還不能用)~~~~~~~~~~~~~~~~ */
class Loot{
    constructor(xr,yr,kind){
        this.xr = xr;
        this.yr = yr;
        this.kind = kind;
    }

    drawLoot(){
        if(this.kind == 0) img.money[flr(5*(gt % 12)/12)].draw(this.xr * TILE_SIZE,this.yr * TILE_SIZE);
        else if(this.kind == 1) img.apple[0][flr(2*(gt % 60)/60)].draw(this.xr * TILE_SIZE,this.yr * TILE_SIZE);
        else if(this.kind == 2) img.apple[1][flr(2*(gt % 60)/60)].draw(this.xr * TILE_SIZE,this.yr * TILE_SIZE);
        else return;
    }

    getLoot(){
        if(this.kind == 0) {
            player.point += 1;
        }
        else if(this.kind == 1) {
            player.hp = Math.min(player.hpMax, player.hp + 30);
        }
        else if(this.kind == 2) {
            player.hp = Math.min(player.hpMax, player.hp + 50);
        }
        loots.splice(loots.indexOf(this), 1);
    }


}
const loots = [];

function dropLoot(){
    const T = 300;
    if(loots.length < 15 && gt % T == 0){
        while(true){
            const xr = flr(Math.random() * COLS);
            const yr = flr(Math.random() * ROWS);
            const pm = 80, pa = 15, pga = 5;//金幣 蘋果 金蘋果的機率
            const rn = Math.random() * (pm + pa + pga);
            const k = (rn >= pga) ? (rn >= (pa + pga)) ? 0 : 1 : 2;
            const hasLoot = loots.some(l => l.xr === xr && l.yr === yr);//奇怪語法 我也不太懂

            if (map[yr][xr] === 0 && !hasLoot){
                loots.push(new Loot(xr,yr,k));
                return;
            }
        }
    }
}



/*~~~~~~~~~~~~~~畫面更新~~~~~~~~~~~~~~~~~~~ */
function playerUpdate(){
    if (player.isMoving) {
        const diffX = player.targetPx - player.px;
        const diffY = player.targetPy - player.py;
        
        const distance = abs(diffX) + abs(diffY);
        
        if (distance <= player.speed) {
            player.px = player.targetPx;
            player.py = player.targetPy;
            player.isMoving = false;
            
        } 
        else {
            player.px += (diffX / distance) * player.speed;
            player.py += (diffY / distance) * player.speed;
        }
    }
    if(!player.isMoving){
        if(player.nextdx !== 0 || player.nextdy !== 0){
            calculateDestination(player.nextdx, player.nextdy);
            player.nextdx=0;
            player.nextdy=0;
        }
    }
    if(player.hurt){
        player.ht ++;
        if(player.ht > 35) {
            player.ht = 0;
            player.hurt = false;
        }
    }
    for (let i = loots.length - 1; i > -1; i--) {
        const l = loots[i];
        if (l.xr === tileNow(player.px) && l.yr === tileNow(player.py)) {
            l.getLoot();
        }
    }
}

function boxUpdate(){
    for (let i = box.bt.length - 1; i >= 0; i--) {
        box.bt[i]++;
        if (box.bt[i] > box.bT){
            map[box.br[i]][box.bc[i]] = 0;
            box.bc.splice(i, 1);
            box.br.splice(i, 1);
            box.bi.splice(i, 1);
            box.bt.splice(i, 1);
            if(player.isMoving) calculateDestination(player.Dx,player.Dy);
            //enemyDestination(enemy.Dx, enemy.Dy);
        } 
        else if (box.bt[i] > box.bT - 30) box.bi[i] = 2;
        else if (box.bt[i] > box.bT - 60) box.bi[i] = 1;
    }
    for (let j = 0; j < box.bc.length; j++) map[box.br[j]][box.bc[j]] = j + 10;
}


function update(){
    if(alive){
        playerUpdate();
        boxUpdate();
        for (const e of enemies) e.enemyUpdate();
        dropLoot();
        gt++;
    }
}

function die(){
    if(player.hp <= 0) alive = false;
}



/*~~~~~~~~~~~~~~~~~渲染?~~~~~~~~~~~~~~~~ */
function cameraMove(){
    const dcpx=player.px-camera.cx;
    const dcpy=player.py-camera.cy;
    camera.cx += dcpx * camera.sp;
    camera.cy += dcpy * camera.sp;
    const cameraX = camera.cx - (canvas.width / 2);
    const cameraY = camera.cy - (canvas.height / 2);
    ctx.save(); // 儲存當前畫布狀態
    ctx.translate(-cameraX, -cameraY); 
} 
function drawBackground(picture){
    const pattern = ctx.createPattern(picture,"repeat");
    const startX = camera.cx - canvas.width / 2;
    const startY = camera.cy - canvas.height / 2;
    const scaleTimes= TILE_SIZE/picture.naturalWidth;
    pattern.setTransform(new DOMMatrix().scale(scaleTimes,scaleTimes));
    ctx.fillStyle = pattern;
    ctx.fillRect(startX, startY, canvas.width, canvas.height);
}
function drawMap(){
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (map[r][c] === 1) {
                ctx.drawImage(img.wall,c*TILE_SIZE, r*TILE_SIZE,TILE_SIZE,TILE_SIZE)
            }
             else {
                const roadIndex = (r+c) % img.road.length;
                img.road[roadIndex].draw(c*TILE_SIZE, r*TILE_SIZE);
                ctx.strokeStyle = '#146704';
                ctx.strokeRect(c*TILE_SIZE, r*TILE_SIZE, TILE_SIZE, TILE_SIZE);
            }
            if (map[r][c] >= 10) {
                const bI1 = map[r][c] - 10;
                const T = 15;
                const bI2 = flr(img.box[box.bi[bI1]].length * (box.bt[bI1] % T) / T);
                img.box[box.bi[bI1]][bI2].draw(c*TILE_SIZE, r*TILE_SIZE);
            }
        }
    }
}
function drawPlayer(){
    const Dx = player.Dx;
    const Dy = player.Dy;
    const d = Dx + 2*Dy;
    const arr=[2,-2,-1,1]
    const direction = d === 0 ? 0 : arr.indexOf(d);

    if(player.isMoving){
        if(player.hurt) img.player.hurtm[direction].draw(player.px,player.py);
        else img.player.move[direction].draw(player.px,player.py);
        
        function distanceHasMoved(){
            let k = 0;
            let c = tileNow(player.px);
            let r = tileNow(player.py);
            while(map[r - Dy][c - Dx] ===0){
                c -= Dx;  
                r -= Dy;
                k += 1;
            }
            return k;
        }
        if(distanceHasMoved()==2){
            img.player.tail[0][direction].draw(player.px-TILE_SIZE*Dx,player.py-TILE_SIZE*Dy);
        }
        if(distanceHasMoved()>2){
            img.player.tail[0][direction].draw(player.px-TILE_SIZE*Dx*2,player.py-TILE_SIZE*Dy*2);
            img.player.tail[1][direction].draw(player.px-TILE_SIZE*Dx,player.py-TILE_SIZE*Dy);
        }

    }
    else if(player.hurt){
        img.player.hurti[direction].draw(player.px,player.py);
    }
    else{
        const T = 60;
        player.time %= T;
        img.player.idle[flr(2*player.time/T)][direction].draw(player.px,player.py);
        player.time ++;
    }
}
function word(){
    ctx.font = '24px Silkscreen';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`hp:${player.hp}`,205,65);
    ctx.fillText(`POINT:${player.point}`,300,65);
}
function drawHp(x,y,w,h) {
    if (player.dhp > player.hp) {
        player.dhp -= 1;
        if (player.dhp < player.hp) player.dhp = player.hp;
    } 
    else {
        player.dhp = player.hp;
    }

    const R = Math.max(0, player.hp / player.hpMax);
    const dR = Math.max(0, player.dhp / player.hpMax);

    ctx.fillStyle = '#000000a2';
    ctx.fillRect(x,y,w,h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x,y,w * dR,h);

    if (R > 0.5) ctx.fillStyle = '#2ecc71';
    else if (R > 0.25) ctx.fillStyle = '#f1c40f';
    else ctx.fillStyle = '#e74c3c';
    ctx.fillRect(x,y,w * R,h);

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(x,y,w,h);
}
function drawDie(){
    if(alive) return;
    ctx.fillStyle = '#000000'
    ctx.globalAlpha = 0.5;
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.globalAlpha = 1;
    
    ctx.font = '144px Silkscreen';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`GAMEOVER`,canvas.width/2,canvas.height/2-30);
    ctx.font = '72px Silkscreen';
    ctx.fillText(`POINT:${player.point}`,canvas.width/2,canvas.height/2+80);
    ctx.font = '36px Silkscreen';
    ctx.fillText(`PRESS TO RESTART`,canvas.width/2,canvas.height/2+150);
    ctx.textAlign = 'left';
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    cameraMove();
    ctx.imageSmoothingEnabled = false;//取消模糊
    drawBackground(img.wall);
    drawMap();
    for (const l of loots) l.drawLoot();
    for (const e of enemies){
        e.drawBeam();
        e.drawEnemy();
    }
    drawPlayer();
    ctx.restore();
    drawHp(50,50,150,15);
    word();
    drawDie();
}


/*~~~~~~~~~~~~~~~~遊戲迴圈~~~~~~~~~~~~~~~~~ */
function gameLoop() {
    die();
    update();
    draw();
    requestAnimationFrame(gameLoop);
}



function resizeCanvas() {
    const oldTileSize = TILE_SIZE;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    TILE_SIZE = flr(canvas.height / 10);
    canvas.style.backgroundSize = `${TILE_SIZE}px ${TILE_SIZE}px`;

    if (oldTileSize > 0) {
        const scale = TILE_SIZE / oldTileSize;

        player.px *= scale;
        player.py *= scale;
        player.targetPx *= scale;
        player.targetPy *= scale;
        player.speed = 0.35 * TILE_SIZE;

        for (const e of enemies) {
            e.px *= scale;
            e.py *= scale;
            e.targetPx *= scale;
            e.targetPy *= scale;
            e.speed *= scale;
        }

        camera.cx *= scale;
        camera.cy *= scale;
    }
}


/*~~~~~~~~~~~~~~~~~事件監聽~~~~~~~~~~~~~~~~ */
window.addEventListener('keydown', (e) => {
    // 防止網頁滑動
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].indexOf(e.code) > -1) {
        e.preventDefault();
    }
    let dx = 0, dy = 0;
    if (e.code === 'ArrowUp' ||e.code === 'KeyW') dy = -1;
    else if (e.code === 'ArrowDown' ||e.code === 'KeyS') dy = 1;
    else if (e.code === 'ArrowLeft' ||e.code === 'KeyA') dx = -1;
    else if (e.code === 'ArrowRight' ||e.code === 'KeyD') dx = 1;
    if (dx !== 0 || dy !== 0) {
        calculateDestination(dx, dy);
    }
    if (e.code ==="Space" && player.isMoving){
        placeBox();
    }
});
window.addEventListener('click', () => {
    if (player.isMoving) placeBox();
});

window.addEventListener('keydown', () => {
    if (!alive) location.reload();
});
window.addEventListener('click', () => {
    if (!alive) location.reload();
});
window.addEventListener('resize', resizeCanvas);//加()會立刻執行

let touchStartX = 0;
let touchStartY = 0;
canvas.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, {passive: true});//不然會卡(就算有e.preventDefault();也會)

canvas.addEventListener('touchend', (e) => {
    let touchEndX = e.changedTouches[0].screenX;
    let touchEndY = e.changedTouches[0].screenY;
    let diffX = touchEndX - touchStartX;
    let diffY = touchEndY - touchStartY;
    if (abs(diffX) > 30 || abs(diffY) > 30) {
        let dx = 0, dy = 0;
        // 判斷是水平還是垂直滑動比較明顯
        if (abs(diffX) > abs(diffY)) {
            dx = diffX > 0 ? 1 : -1;
        } else {
            dy = diffY > 0 ? 1 : -1;
        }
        calculateDestination(dx, dy);
    }
    else if(player.isMoving){
        placeBox();
    }
}, {passive: true});

/*~~~~~~~~~~~~~~~~~~啟動遊戲迴圈~~~~~~~~~~~~~~~ */ 
window.onload = function() {
    gameLoop();
};