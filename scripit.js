document.addEventListener('DOMContentLoaded', function(){
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('Opcoes-Acessibilidade')

    botaoDeAcessibilidade.addEventListener ('click', function(){
botaoDeAcessibilidade.classList('rotacaodobotao')
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista')
    })

    const aumentafontebotao = document.getElementbyDId('aumentar fonte');
    const diminuifontebotao = document.getElementbyDId('aumentar fonte');

    let tamanhoAtualFonte = 1;
    
    aumentafontebotao.addEventListener('clik',function(){
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize =`${tamanhoAtualFonte}rem`
    }) 

    diminuifontebotao.addEventListener('click', function(){
         tamanhoAtualFonte -= 0.1;
        document.body.style.fontSize =`${tamanhoAtualFonte}rem`
    })
})