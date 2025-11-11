
function adivinhacao() {

    let num = Math.random();
    num = Math.floor(num*100/20)
    let guess = document.getElementById("varela").value

    if (guess == num){
        window.alert("PARABENS VC ACERTOU");
        document.getElementById("fundo").style.setProperty("background-color","green");
    }
    else{
        window.alert("ERROU!! O numero eh " + num)
        document.getElementById("fundo").style.setProperty("background-color","red");
    }
    console.log(num);
};
 