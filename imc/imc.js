const calcular =document.getElementById('calcular');

function imc(){

    const nome = document.getElementById('nome').value;
    const altura = document.getElementById('altura').value;
    const peso = document.getElementById('peso').value;
    const resultado = document.getElementById('resultado');

    

    if(nome !==''&& altura !==''&& peso !==''){

        const valorIMC=(peso/(altura*altura)).toFixed(1);

        let classificacao = '';

        if(valorIMC <18.5){
            classificacao = 'abaixo do peso';

        }else if(valorIMC <25){
            classificacao = 'peso normal';
        }else if(valorIMC <30){
            classificacao = 'levemente acima do peso';
        }else if(valorIMC <35){
            classificacao = 'obesidade grau 1';
        }else if(valorIMC <40){
            classificacao = 'obsidade grau 2';
        }else{
            classificacao = 'ATENÇÃO PESO MUITO ELEVADO';
        }

        resultado.textContent = `${nome} seu IMC é ${valorIMC} e voce está ${classificacao}`

    }
    

    else{
        resultado.textContent = 'Preencha TODOS os campos';
    }

}
calcular.addEventListener('click',imc)