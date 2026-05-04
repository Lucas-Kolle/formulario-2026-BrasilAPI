"use strict"

//segundo passo é cria a função "preencherFormulário"
const preencherFormulário = async function(){
    //pegando o conteúdo do campo "cep"
    const cep = document.getElementById("cep").value //pegando só o valor
    //enviando dados para uma função que vai fazer a requisição na API
    const dadosCep = await /*espere a resposta*/ getDadosCep(cep)

    //após o retorno dos dados, seguimos com o preenchimento do formulário
    document.getElementById("endereco").value = dadosCep.street //pega apenas o contéudo "street" do json, que corresponde ao endereço
    document.getElementById("bairro").value = dadosCep.neighborhood
    document.getElementById("cidade").value = dadosCep.city
    document.getElementById("estado").value = dadosCep.state
}

//criando função para fazer a requisição
const getDadosCep = async function(cep){
    //criando variável que guarda o endPoint
    const endPoint = `https://brasilapi.com.br/api/cep/v2/${cep}` //caminho da requisição já personalizada com o cep digitado
    const response = await /*aguarde a resposta*/ fetch(endPoint) //fazer uma requisição no navegador unsando o endPoint encaminhado
    const dados = await /*aguarde a resposta*/ response.json() //variável que pega somente o "JSON" da requisição, ignorando os conteúdos do navegador

    return dados
}

//primeiro passo é coletar o cep digitado assim que o usuário remover o foco do campo "cep"
document.getElementById("cep").addEventListener("focusout", preencherFormulário)