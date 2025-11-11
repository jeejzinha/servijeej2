let animajeej = document.getElementById("animajeej");
let ctx = animajeej.getContext('2d');

let bola = {
    x: 0,
    y: 100,
    raio: 50,
    img: new Image(),
    desenha: function(){
        this.img.src = 'bebe.png';
        ctx.beginPath();
        ctx.drawImage(this.img, this.x, this.y, 2*this.raio, 2*this.raio);
        ctx.closePath();
    }
};


function animacao(){
    ctx.clearRect(0,0,400,400)
    bola.desenha();
    requestAnimationFrame(animacao)
}
animacao();

document.addEventListener('mousemove',function(evento){
    let rect = animajeej.getBoundingClientRect();
    let x_mouse = evento.clientX - rect.left;
    let y_mouse = evento.clientY - rect.top;
    console.log(x_mouse,y_mouse);

   if (x_mouse > 400 || y_mouse > 400) {
        bola.x = bola.x;
        bola.y = bola.y;
    } else {
        if (x_mouse >= 300) {
            bola.x = 300;
        } else {
            bola.x = x_mouse;
        }

        if (y_mouse >= 300) {
            bola.y = 300;
        } else {
            bola.y = y_mouse;
        }
    }
});


