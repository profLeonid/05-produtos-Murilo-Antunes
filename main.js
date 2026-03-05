'use strict'

function adicionarProduto(){
    const tabelas = document.getElementById('tabelas')
    const produto = document.getElementById('produto')
    const codigo = document.getElementById('codigo')
    const quantidade = document.getElementById('quantidade')
    const tdCodigo = document.createElement('td')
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
        tdCodigo.textContent = codigo.value
        tdCodigo.className = "w-[34%] text-center font-bold border-2 border-t-[0px] border-solid"
        tdProduto.textContent = produto.value
        tdProduto.className = "w-[34%] text-center border-2 border-t-[0px] border-l-[0px] border-solid"
        tdQuantidade.textContent = quantidade.value
        tdQuantidade.className = "w-[33%] text-center border-2 border-t-[0px] border-l-[0px] border-solid"
        tr.className = 'flex w-[400px] bg-white '
        produto.value = ""
        codigo.value = ""
        quantidade.value = ""
        codigo.focus()

        tabelas.appendChild(tr)
        tr.appendChild(tdCodigo)
        tr.appendChild(tdProduto)
        tr.appendChild(tdQuantidade)

    }
}