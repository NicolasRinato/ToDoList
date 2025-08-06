let categorias = []
let categoriaAtivado = 0
let tarefaAtivado = 0
let first = 1
let clicou = 0
let tarefas = 0

let bodyTarefas = document.querySelector('div#bodyTarefas')

function Atualizar(){
    let PegaP = document.querySelector('p#dados')
    PegaP.innerHTML = `Categorias: ${categorias.length} | Tarefas: ${tarefas}`
}

function NovaCategoria() {
    if (first == 1) {
        first = 0
        bodyTarefas.innerHTML = ''
    }
    if (categoriaAtivado == 0) {
        categoriaAtivado = 1
        let criarDiv = document.createElement('section')
        criarDiv.setAttribute('class','categoria')
        criarDiv.setAttribute('id',`categoria${categorias.length}`)
        bodyTarefas.appendChild(criarDiv)
        criarDiv.innerHTML = `<p><label for="NomeCategoria">Digite o nome da Categoria: </label><input type="text" name="NomeCategoria" id="NomeCategoria" placeholder="Nome da Categoria" ><input type="button" value="Criar" onclick="AdicionaCategoria()"></p>`
    } else {
        alert('[ERRO] Você deve criar uma categoria por vez!')
    }
    
}

function AdicionaCategoria() {
    let divResultante = document.querySelector(`section#categoria${categorias.length}`)
    let categoria = document.querySelector('input#NomeCategoria')
    categorias.push((categoria.value).toLowerCase())
    divResultante.innerHTML = `<h2>${categoria.value}</h2>`
    categoriaAtivado = 0
    Atualizar()
}

function NovaTarefa(){
    if (categorias.length == 0){
        alert("[ERRO] Você não pode criar uma tarefa sem antes criar uma categoria!")
    } else if (tarefaAtivado == 0){
        tarefaAtivado = 1
        let input = document.querySelector('div.input')
        input.innerHTML = `
            <div id="input-tarefa">    
                <div id="input-left">
                    <p><label for="tarefa-title">Nome da tarefa </label> </p>
                    <p><label for="tarefa-categoria">Categoria </label> </p>
                    <p><label for="tarefa-desc">Descrição </label> </p>
                    <div class="botao" onclick="AdicionarTarefa()"><p>Adicionar!</p></div>

                </div>
                <div id="input-right">
                    <p><input type="text" name="tarefa-title" id="tarefa-title" placeholder="Escreva aqui..."> </p>
                    <p><input type="text" name="tarefa-categoria" id="tarefa-categoria" placeholder="Escreva aqui..."></p>
                    <p> <textarea name="tarefa-desc" id="tarefa-desc" cols="30" rows="5">Escreva aqui...</textarea> </p>
                </div>
            </div>
        `;
    } else {
        alert('[ERRO] Você deve cadastrar uma tarefa por vez!')
    }
}


function AdicionarTarefa() {
    let TarefaTitle = document.querySelector('input#tarefa-title')
    let TarefaCategoria = document.querySelector('input#tarefa-categoria')
    let TarefaDesc = document.querySelector('textarea#tarefa-desc')
    let criarDiv = document.createElement('article')
    let indice = categorias.indexOf((TarefaCategoria.value).toLowerCase())
    if (indice != -1) {
        criarDiv.setAttribute('class','tarefa')
        criarDiv.setAttribute('id', `tarefa${tarefas}`)
        criarDiv.innerHTML = `<h2>${TarefaTitle.value}</h2>`
        criarDiv.innerHTML += `<p>${TarefaDesc.value}</p>`
        let divPai = document.querySelector(`section#categoria${Number(indice)}`)
        divPai.appendChild(criarDiv)
        tarefas += 1
        let input = document.querySelector('div.input')
        input.innerHTML = ''
        tarefaAtivado = 0
    } else {
        alert('[ERRO] Coloque uma categoria válida!')
    }
    Atualizar()


}