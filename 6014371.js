const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const scale = 10;
/*drawPoint
Dibuja un punto en el canvas.

ctx: contexto del canvas
x,y: coordenadas cartesianas
size: tamaño del punto*/
function drawPoint(ctx, x, y, size){
let canvasX = x * scale;
let canvasY = canvas.height - (y * scale);

ctx.fillRect(canvasX - size/2 , canvasY - size/2 , size , size);
}

/*canvasToCartesian
convierte coordenadas del canvas a coordenadas cartesianas donde el origen está abajo a la izquierda.*/
function canvasToCartesian(p1,height){
return [p1.x , height - p1.y];
}

/*algoritmo DDA 
la linea se genera usando incrementos fraccionarios calculados a partir de la pendiente*/
function drawDDA(x1,y1,x2,y2,size){
let dx = x2-x1;
let dy = y2-y1;
let steps = Math.max(Math.abs(dx),Math.abs(dy));
let xIncrement = dx/steps;
let yIncrement = dy/steps;
let x = x1;
let y = y1;

for(let i=0;i<=steps;i++){
drawPoint(ctx,x,y,size);
x = x + xIncrement;
y = y + yIncrement;
}
}

/*algoritmo Bresenham
algoritmo eficiente que usa solo enteros y unparámetro de error para decidir el siguiente pixel*/
function drawBresenham(x1,y1,x2,y2,size){
let dx = Math.abs(x2-x1);
let dy = Math.abs(y2-y1);
let sx = (x1<x2)?1:-1;
let sy = (y1<y2)?1:-1;
let err = dx-dy;

while(true){
drawPoint(ctx,x1,y1,size);
if(x1===x2 && y1===y2) break;
let e2 = 2*err;
if(e2>-dy){
err -= dy;
x1 += sx;
}
if(e2<dx){
err += dx;
y1 += sy;
}
}
}

/*drawLine funcion general que decide quu algoritmo usarpara trazar la linea*/
function drawLine(x1,y1,x2,y2,size,method){
if(method==="dda"){
drawDDA(x1,y1,x2,y2,size);
}
else{
drawBresenham(x1,y1,x2,y2,size);
}
}

/*dibuja los ejes cartesianos con numeros */
function drawAxes(){
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.beginPath();
ctx.moveTo(0,canvas.height);
ctx.lineTo(canvas.width,canvas.height);
ctx.moveTo(0,0);
ctx.lineTo(0,canvas.height);
ctx.stroke();
ctx.font="10px Arial";

for(let i=0;i<=50;i++){
let pos = i * scale;
ctx.fillText(i,pos,canvas.height-5);
ctx.fillText(i,5,canvas.height-pos);
}
}

/*verifica si tres puntos forman un triangulo
si el área del triangulo es 0 entonces los puntos son colineales y no forman triangulo*/
function esTriangulo(x1,y1,x2,y2,x3,y3){
let area =
x1*(y2-y3) +
x2*(y3-y1) +
x3*(y1-y2);
return area !== 0;
}


/*funcion principal del programa*/
function procesar(){
drawAxes();
let x1 = parseInt(document.getElementById("x1").value);
let y1 = parseInt(document.getElementById("y1").value);
let x2 = parseInt(document.getElementById("x2").value);
let y2 = parseInt(document.getElementById("y2").value);
let x3 = parseInt(document.getElementById("x3").value);
let y3 = parseInt(document.getElementById("y3").value);
let method = document.getElementById("method").value;

drawPoint(ctx,x1,y1,6);
drawPoint(ctx,x2,y2,6);
drawPoint(ctx,x3,y3,6);

drawLine(x1,y1,x2,y2,3,method);
drawLine(x2,y2,x3,y3,3,method);
drawLine(x3,y3,x1,y1,3,method);

if(esTriangulo(x1,y1,x2,y2,x3,y3)){
document.getElementById("resultado").innerText =
"Los puntos SI forman un triángulo";
}
else{
document.getElementById("resultado").innerText =
"Los puntos NO forman un triángulo";
}
}

/*Limpiar el canvas*/
function limpiar(){
ctx.clearRect(0,0,canvas.width,canvas.height);
document.getElementById("resultado").innerText="";
drawAxes();
}
drawAxes();