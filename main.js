'use strict'

function adicionarProduto(){
    const tabelas = document.getElementById('tabelas')
    const produto = document.getElementById('produto')
    const codigo = document.getElementById('codigo')
    const quantidade = document.getElementById('quantidade')
    const th = document.createElement('th')
    const tdProduto = document.createElement('td')
    const tdQuantidade = document.createElement('td')
    const tr = document.createElement('tr')



    if(codigo.value == "" ){
        codigo.focus()
    }else if(produto.value == ""){
        produto.focus()
    }else if(quantidade.value == ""){
        quantidade.focus()
    }else{
        tabelas.appendChild(tr)
        th.textContent = codigo.value
        th.className = 'flex flex-col p-2'
        tdProduto.textContent = produto.value
        tdQuantidade.textContent = quantidade.value
        produto.value = ""
        codigo.value = ""
        quantidade.value = ""
        codigo.focus()

        tabelas.appendChild(th)
        tabelas.appendChild(tdProduto)
        tabelas.appendChild(tdQuantidade)

    }
}