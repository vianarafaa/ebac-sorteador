document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('form-sorteador').addEventListener('submit', (e) => {
        e.preventDefault()
        let numeroMaximo = document.getElementById('num-max').value
        let resultadoValor = document.getElementById('resultado-valor')
        let divResultado = document.querySelector('.resultado')

        numeroMaximo = parseInt(numeroMaximo)

        let numeroAleatorio = Math.round(Math.random() * numeroMaximo)

        if (numeroAleatorio === 0) {
            numeroAleatorio = 1
        }

        resultadoValor.innerText = numeroAleatorio

        divResultado.style.display = 'block'
    })
})
