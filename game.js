//11/29
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');//叫出繪圖的工具
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const TILE_SIZE = Math.floor(canvas.height / 10); // 取整 比較不會出現小數要取概數導致的誤差
canvas.style.backgroundSize = `${TILE_SIZE}px ${TILE_SIZE}px` /*-要換成駝峰式*/ 

const map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,0,1,1,1,1,1,0,1,0,1],
    [1,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,0,1,0,1,0,1,0,1,0,1,1,1],
    [1,0,0,0,0,0,1,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,1,1,0,1,0,1,1,1,0,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,1,0,0,0,0,1,1],
    [1,0,1,0,1,1,1,0,1,1,1,1,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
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
    speed: 0.5*TILE_SIZE,        
    color: '#3498db',
    hp:100,
    point:0
};

const camera = {
    cx: 1 * TILE_SIZE,
    cy: 1 * TILE_SIZE,
    sp:0.1

};

function loadImg(src){
    const img = new Image();
    img.src = src;
    return img;
}
const spriteImg = {
    splayer:loadImg("./Image/player.png"),
    sbackground: loadImg("./Image/background.png"),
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
}
const img = {
    player:{
        idle:[[],[]],
        move:[]
    },
    road:[
        new images(spriteImg.sbackground,0,0,36,36),
        new images(spriteImg.sbackground,36,0,36,36),
        new images(spriteImg.sbackground,72,0,36,36),
        new images(spriteImg.sbackground,108,0,36,36),
    ],
    wall: loadImg("./Image/wall.png"),
};
for(let i=0;i<2;i++){
    for(let j=0;j<4;j++){
        img.player.idle[i].push(new images(spriteImg.splayer,j*16,i*16,16,16));
    }
}
for(let i=0;i<2;i++){
    img.player.move.push(new images(spriteImg.splayer,i*16,2*16,16,16));
}

function calculateDestination(dx, dy) {
    if (player.isMoving) {
        player.nextdx=dx;
        player.nextdy=dy;
        return;
    }

    let nextCol = player.col;
    let nextRow = player.row;
    
    player.Dx=dx;
    player.Dy=dy;

    while (map[nextRow + dy][nextCol + dx] !=1) {
        nextCol += dx;  
        nextRow += dy;
    }

    if (nextCol !== player.col || nextRow !== player.row) {
        player.col = nextCol;
        player.row = nextRow;
        
        // 設定動畫要抵達的目標像素座標
        player.targetPx = player.col * TILE_SIZE;
        player.targetPy = player.row * TILE_SIZE;
        
        // 鎖定狀態為移動中
        player.isMoving = true;
    }
}

function update() {
    // 處理平滑移動動畫
    if (player.isMoving) {
        // 計算目前位置與目標位置的差距
        const diffX = player.targetPx - player.px;
        const diffY = player.targetPy - player.py;
        
        const distance = Math.abs(diffX) + Math.abs(diffY);
        
        if (distance <= player.speed) {
            player.px = player.targetPx;
            player.py = player.targetPy;
            player.isMoving = false;
            if(player.nextdx !== 0 || player.nextdy !== 0){
                calculateDestination(player.nextdx, player.nextdy);
                player.nextdx=0;
                player.nextdy=0;
            }
        } 
        else {
            player.px += (diffX / distance) * player.speed;
            player.py += (diffY / distance) * player.speed;
        }
    }
}

function dropLoot() {
    while(true){
        xr=Math.floor(Math.random() * ROWS );
        yr=Math.floor(Math.random() * COLS );
        if (map[yr][xr] === 0){
            map[yr][xr]=2;
            return;
        }
    }
}

function getLoot(){
}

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
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    cameraMove();
    ctx.imageSmoothingEnabled = false;//取消模糊
    // 繪製地圖網格
    drawBackground(img.wall);
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (map[r][c] === 1) {
                ctx.drawImage(img.wall,c * TILE_SIZE, r * TILE_SIZE,TILE_SIZE,TILE_SIZE)
            } 
            else {
                const roadIndex = (r+c) % img.road.length;
                img.road[roadIndex].draw(c * TILE_SIZE, r * TILE_SIZE);
                ctx.strokeStyle = '#146704';
                ctx.strokeRect(c * TILE_SIZE, r * TILE_SIZE, TILE_SIZE, TILE_SIZE);
            }
        }
    }
    img.player.idle[0][0].draw(player.px,player.py);
    ctx.restore();
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
    //這啥? 預設的 一定頻率執行程式
}


window.addEventListener('keydown', (e) => {
    // 防止方向鍵滾動整個網頁
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].indexOf(e.key) > -1) {
        e.preventDefault();
    }
    let dx = 0, dy = 0;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') dy = -1;
    else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') dy = 1;
    else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') dx = -1;
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') dx = 1;
    if (dx !== 0 || dy !== 0) {
        calculateDestination(dx, dy);
    }
});
// 加入觸控滑動 (Swipe) 支援
let touchStartX = 0;
let touchStartY = 0;
canvas.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, {passive: true});
canvas.addEventListener('touchend', (e) => {
    let touchEndX = e.changedTouches[0].screenX;
    let touchEndY = e.changedTouches[0].screenY;
    let diffX = touchEndX - touchStartX;
    let diffY = touchEndY - touchStartY;
    // 設定滑動判定閾值，避免輕微誤觸
    if (Math.abs(diffX) > 30 || Math.abs(diffY) > 30) {
        let dx = 0, dy = 0;
        // 判斷是水平還是垂直滑動比較明顯
        if (Math.abs(diffX) > Math.abs(diffY)) {
            dx = diffX > 0 ? 1 : -1;
        } else {
            dy = diffY > 0 ? 1 : -1;
        }
        calculateDestination(dx, dy);
    }
}, {passive: true});
// 啟動遊戲迴圈
window.onload = function() {
    gameLoop();
};