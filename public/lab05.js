let canvas = document.getElementById("canvas");
let ctx = canvas.getContext('2d');

// Chao:
ctx.beginPath();
ctx.fillStyle = 'gray';
ctx.fillRect(0,300,400,100);
ctx.closePath();

//quaderado marrom

ctx.beginPath();
ctx.fillStyle = 'brown';
ctx.fillRect(150,200,100,100);
ctx.closePath();
//porta
ctx.beginPath();
ctx.fillStyle = 'black';
ctx.fillRect(185,250,30,50);
ctx.closePath();

//sol
ctx.beginPath();
ctx.lineWidth = 2;
ctx.fillStyle = 'yellow';
ctx.strokeStyle = 'yellow';
ctx.arc(300,100,50,0*Math.PI,2*Math.PI);
ctx.fill();
ctx.stroke();
ctx.closePath();

//teto
ctx.beginPath();
ctx.lineWidth = 2;
ctx.fillStyle = 'red';
ctx.strokeStyle = 'red';
ctx.moveTo(149,200);
ctx.lineTo(250,200);
ctx.lineTo(200,150);
ctx.fill();
ctx.closePath();

//cachoeira
ctx.beginPath();
ctx.fillStyle = 'blue';
ctx.fillRect(0,300,50,50);

ctx.fillStyle = 'blue';
ctx.fillRect(0,350,150,50);

ctx.lineWidth = 2;
ctx.fillStyle = 'blue';
ctx.strokeStyle = 'blue';
ctx.arc(0,300,49,0*Math.PI,2*Math.PI);
ctx.fill();
ctx.stroke();


ctx.fillStyle = 'blue';
ctx.strokeStyle = 'blue';
ctx.arc(150,400,50,0*Math.PI,2*Math.PI);
ctx.fill();

ctx.closePath();



//tronco
ctx.beginPath();
ctx.fillStyle = 'brown';
ctx.fillRect(340,310,20,50);
ctx.closePath();

ctx.beginPath();
ctx.fillStyle = 'brown';
ctx.fillRect(69,250,20,50);
ctx.closePath();

//arvore

ctx.beginPath();
ctx.lineWidth = 2;
ctx.fillStyle = 'green';
ctx.arc(350,290,25,0*Math.PI,2*Math.PI);
ctx.fill();
ctx.strokeStyle = 'green';
ctx.stroke();
ctx.closePath();


ctx.beginPath();
ctx.lineWidth = 2;
ctx.fillStyle = 'green';
ctx.arc(78,230,25,0*Math.PI,2*Math.PI);
ctx.fill();
ctx.strokeStyle = 'green';
ctx.stroke();
ctx.closePath();

//janela

ctx.beginPath();
ctx.fillStyle = 'lightblue';
ctx.fillRect(210,215,30,30);
ctx.closePath();

ctx.beginPath();
ctx.fillStyle = 'lightblue';
ctx.fillRect(160,215,30,30);
ctx.closePath();



let canvas2 = document.getElementById("canvas2");
let ctx2 = canvas2.getContext('2d');

//quadrado azul
ctx2.beginPath();
ctx2.fillStyle = 'blue';
ctx2.fillRect(0,0,70,70);
ctx2.closePath()

//quadrado vermelho
ctx2.beginPath();
ctx2.fillStyle = 'red';
ctx2.fillRect(330,0,70,70);
ctx2.closePath()

//retangulo amarelo
ctx2.beginPath();
ctx2.fillStyle = 'yellow';
ctx2.fillRect(0,360,80,40);
//q
ctx2.fillStyle = 'yellow';
ctx2.fillRect(0,320,40,40);
ctx2.closePath()


//retangulo preto
ctx2.beginPath();
ctx2.fillStyle = 'black';
ctx2.fillRect(320,360,80,40);
//q
ctx2.fillStyle = 'black';
ctx2.fillRect(360,320,40,40);
ctx2.closePath()


//limha cinza
ctx2.beginPath();
ctx2.strokeStyle = 'gray';
ctx2.lineWidth = 1;
ctx2.moveTo(200,200);
ctx2.lineTo(200,350);
ctx2.stroke();
ctx2.closePath();

//semicirculo
ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.fillStyle = 'aqua';
ctx2.strokeStyle = 'green';
ctx2.arc(200,400,50,1*Math.PI,2*Math.PI);
ctx2.fill();
ctx2.stroke();
ctx2.closePath();

//linha vermelha
ctx2.beginPath();
ctx2.strokeStyle = 'red';
ctx2.lineWidth = 1;
ctx2.moveTo(200,200);
ctx2.lineTo(330,70);
ctx2.stroke();
ctx2.closePath();

//linha azul
ctx2.beginPath();
ctx2.strokeStyle = 'blue';
ctx2.lineWidth = 1;
ctx2.moveTo(200,200);
ctx2.lineTo(70,70);
ctx2.stroke();
ctx2.closePath();

//quadrado aqua
ctx2.beginPath();
ctx2.fillStyle = 'aqua';
ctx2.fillRect(350,175,50,50);
ctx2.closePath()

//retangulo aqua
ctx2.beginPath();
ctx2.fillStyle = 'aqua';
ctx2.fillRect(0,150,50,100);
ctx2.closePath()

//linha verde
ctx2.beginPath();
ctx2.strokeStyle = 'green';
ctx2.lineWidth = 1;
ctx2.moveTo(0,200);
ctx2.lineTo(400,200);
ctx2.stroke();
ctx2.closePath();

//circulos amarelos
ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.fillStyle = 'yellow';
ctx2.strokeStyle = 'green';
ctx2.arc(100,300,20,0*Math.PI,2*Math.PI);
ctx2.fill();
ctx2.stroke();
ctx2.closePath();

ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.fillStyle = 'yellow';
ctx2.strokeStyle = 'green';
ctx2.arc(300,300,20,0*Math.PI,2*Math.PI);
ctx2.fill();
ctx2.stroke();
ctx2.closePath();

//bola azul
ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.fillStyle = 'aqua';
ctx2.strokeStyle = 'blue';
ctx2.arc(200,160,20,0*Math.PI,2*Math.PI);
ctx2.fill();
ctx2.stroke();
ctx2.closePath();

// quadrado centro
ctx2.beginPath();
ctx2.fillStyle = 'red';
ctx2.fillRect(150,200,50,50);
ctx2.closePath()



ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.strokeStyle = 'green';
ctx2.arc(200, 200, 80, Math.PI, 2*Math.PI, false); // centro acima, arco para baixo
ctx2.stroke();
ctx2.closePath();

ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.strokeStyle = 'green';
ctx2.arc(200, 200, 110, Math.PI, 1.25*Math.PI, false); // centro acima, arco para baixo
ctx2.stroke();
ctx2.closePath();

ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.strokeStyle = 'green';
ctx2.arc(200, 200, 110, 1.75*Math.PI, 2*Math.PI, false); // centro acima, arco para baixo
ctx2.stroke();
ctx2.closePath();


// Arcos verdes inferiores (meios círculos voltados para cima)
ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.strokeStyle = 'green';
ctx2.arc(200, 400, 90, 1*Math.PI, 1.5*Math.PI, false); // centro acima, arco para baixo
ctx2.stroke();
ctx2.closePath();

ctx2.beginPath();
ctx2.lineWidth = 1;
ctx2.strokeStyle = 'green';
ctx2.arc(200, 400, 75, 1.5*Math.PI, 2*Math.PI, false); // centro acima, arco para baixo
ctx2.stroke();
ctx2.closePath();
