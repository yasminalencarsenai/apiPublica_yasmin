const btnpesquisar = document.getElementById("btnpesquisar");
const btnlimpar = document.getElementById("btnlimpar");
const resultado = document.getElementById("resultado");

btnpesquisar.addEventListener("click", event => {
    event.preventDefault(); //impede que o navegador recarregue a página ao clicar no botão.
    const inputAno = document.getElementById("anoInput");
    const valorAno = inputAno.value.trim(); //Lê o texto e remove os espaços

    if (valorAno === ""){
        alert("Por favor, insira um ano válido.");
        return;
    }

    const url = `https://brasilapi.com.br/api/feriados/v1/${valorAno}`;
    fetch(url) //dispara uma requisição ao servidor pedindo dados.
        .then(response => response.json()) //converte a resposta em objeto JS
        .then(data => {
            if(data.message){
                alert("Não foi possivel encontrar os feriados desse ano!");
                return;
            }
            
            mostrarFeriados(data)
        })

        .catch(erro => {
            console.error("Erro ao buscar os feriados")
            alert("Erro ao buscar os feriados");
        })
});

function mostrarFeriados(data){
    resultado.innerHTML = "";
    
    for(let i = 0; i < data.length; i ++){
        resultado.innerHTML += `
        <div>
            <p>feriado: ${data[i].name}</p>
            <p>data: ${data[i].date}</p>
            <hr>
        </div>
        `;
    }
}
btnlimpar.addEventListener(`click`, (event) => {
    event.preventDefault();

    document.querySelector("#anoInput").value = "";
    resultado.innerHTML = "";
});