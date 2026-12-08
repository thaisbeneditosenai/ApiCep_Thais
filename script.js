const btnpesquisarCEP = document.getElementById("btnpesquisar");
const btnlimparCEP = document.getElementById("btnlimpar");
const resultadoCEP = document.getElementById("resultado");


btnpesquisarCEP.addEventListener("click", event => {
    event.preventDefault();
    const inputCEP = document.getElementById("cepInput");
    const valorCEP = inputCEP.value.trim();


    if (valorCEP === "") {
        alert("Por favor, insira um CEP válido.");
        return; // interrompe a função, senão ele continua e faz o fetch com CEP vazio
    }


    const url = `https://viacep.com.br/ws/${valorCEP}/json/`;


    fetch(url)
        .then(response => response.json()) // Sem ponto e vírgula aqui
        .then(data => {
            if (data.erro) {
                alert("O CEP digitado está inválido!!");
                console.error("O CEP digitado está inválido");
                return; // Evita chamar atribuirCampos() com erro
            }
            atribuirCampos(data);
        }) // Sem ponto e vírgula aqui também
        .catch(erro => {
            console.error("Erro ao buscar o CEP", erro);
            alert("Erro ao buscar CEP");
        });
});


function atribuirCampos(data){
    document.querySelector("#rua").value = data.logradouro;
    document.querySelector("#complemento").value = data.complemento;
    document.querySelector("#bairro").value = data.bairro;
    document.querySelector("#cidade").value = data.localidade;
    document.querySelector("#estado").value = data.estado;
    document.querySelector("#pais").value = data.pais;
}
btnlimparCEP.addEventListener(`click` , (event) => {
    event.preventDefault();
    document.querySelector("#cepInput").value = "";
    document.querySelector("#rua").value = "";
    document.querySelector("#complemento").value = "";
    document.querySelector("#bairro").value = "";
    document.querySelector("#cidade").value = "";
    document.querySelector("#estado").value = "";
    document.querySelector("#pais").value = "";
});