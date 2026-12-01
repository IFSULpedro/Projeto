let jogos = recuperarRegistros("jogos")

if(!jogos || jogos.length < 1 || jogos == undefined) {
    jogos = [
    { jId: 1, jNome: "Elden Ring", jPreco: 160.00, jCategoria: "Ação", jDisponivel: true }
    ]
    persistir("jogos", jogos)
}

let clientes = recuperarRegistros("clientes")

if(!clientes || clientes.length < 1 || clientes == undefined) {
    clientes = [
    { cId: 1, cNome: "Pessoa", cSenha: "1234", cCartao: "1234567890" }
    ]
    persistir("clientes", clientes)
}

let pedidos = recuperarRegistros("pedidos")

if(!pedidos || pedidos.length < 1 || pedidos == undefined) {
    pedidos = [
    { pId: 1, pClienteId: 1, pJogoId: 1, pEndereco: "Cidade local, Rua lugar, 42", pStatus: "Entregue" }
    ]
    persistir("pedidos", pedidos)
}

function listar(tipo) {
    let retorno = "";

    switch (tipo){
        case "jogos":
            jogos.forEach(j => {
            //let categoriaPortuga = p.categoria ? "Sim" : "Não"
            retorno += ` <tr>
                        <td>${j.jId}</td>
                        <td>${j.jNome}</td>
                        <td>${j.jPreco}</td>
                        <td>${j.jCategoria}</td>
                        <td>${j.jDisponivel}</td>
                        <td> <button class="btn btn-sm btn-danger" onclick="excluir(${j.jId}, 'jogos')">Deletar
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="buscarProForm(${j.jId}, 'jogos')">Alterar
                        </button>
                        
                        </td>
                        </tr> `
            })
        break;
        case "clientes":
            clientes.forEach(c => {
            //let categoriaPortuga = p.categoria ? "Sim" : "Não"
            retorno += ` <tr>
                        <td>${c.cId}</td>
                        <td>${c.cNome}</td>
                        <td>${c.cSenha}</td>
                        <td>${c.cCartao}</td>
                        <td> <button class="btn btn-sm btn-danger" onclick="excluir(${c.cId}, 'clientes')">Deletar
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="buscarProForm(${c.cId}, 'clientes')">Alterar
                        </button>
                        
                        </td>
                        </tr> `
            })
        break;
        case "pedidos":
            pedidos.forEach(p => {
            //let categoriaPortuga = p.categoria ? "Sim" : "Não"
            retorno += ` <tr>
                        <td>${p.pId}</td>
                        <td>${p.pClienteId}</td>
                        <td>${p.pJogoId}</td>
                        <td>${p.pEndereco}</td>
                        <td>${p.pEntregue}</td>
                        <td> <button class="btn btn-sm btn-danger" onclick="excluir(${p.pId}, 'pedidos')">Deletar
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="buscarProForm(${p.pId}, 'pedidos')">Alterar
                        </button>
                        
                        </td>
                        </tr> `
            })
        break;
    }
    return retorno
}

function adicionarJogo(id, nome, preco, categoria, disponivel) {
    //pega o ultimo id disponível e adiciona um para o novo produto
    let novoid = null

    if (id == null || id == "") {
        novoid = Number(jogos[jogos.length - 1].jId) + 1
        const novo = { jId: novoid, jNome: nome, jPreco: preco, jCategoria: categoria, jDisponivel: disponivel }
        jogos.push(novo)
        persistir("jogos", jogos)
        //atualizar a lista
        let resultado = listar("jogos")
        const tabela = document.getElementById("jogosTabela")
        tabela.innerHTML = resultado
    } else {
        novoid = Number(id)
        const registro = jogos.find(j => j.jId === novoid);
        const novo = { jNome: nome, jPreco: preco, jCategoria: categoria, jDisponivel: disponivel }
        Object.assign(registro, novo);
        persistir("jogos", jogos)
        //atualizar a lista
        let resultado = listar("jogos")
        const tabela = document.getElementById("jogosTabela")
        tabela.innerHTML = resultado
    }
}

function adicionarCliente(id, nome, senha, cartao) {
    //pega o ultimo id disponível e adiciona um para o novo produto
    let novoid = null

    if (id == null || id == "") {
        novoid = Number(clientes[clientes.length - 1].cId) + 1
        const novo = { cId: novoid, cNome: nome, cSenha: senha, cCartao: cartao }
        clientes.push(novo)
        persistir("clientes", clientes)
        //atualizar a lista
        let resultado = listar("clientes")
        const tabela = document.getElementById("clientesTabela")
        tabela.innerHTML = resultado
    } else {
        novoid = Number(id)
        const registro = clientes.find(c => c.cId === novoid);
        const novo = { cNome: nome, cSenha: senha, cCartao: cartao }
        Object.assign(registro, novo);
        persistir("clientes", clientes)
        //atualizar a lista
        let resultado = listar("clientes")
        const tabela = document.getElementById("clientesTabela")
        tabela.innerHTML = resultado
    }
}

function adicionarPedido(id, clienteId, jogoId, endereco, entregue) {
    //pega o ultimo id disponível e adiciona um para o novo produto
    let novoid = null
    
    if (id == null || id == "") {
        novoid = Number(pedidos[pedidos.length - 1].pId) + 1
        const novo = { pId: novoid, pClienteId: clienteId, pJogoId: jogoId, pEndereco: endereco, pEntregue: entregue }
        pedidos.push(novo)
        persistir("pedidos", pedidos)
        //atualizar a lista
        let resultado = listar("pedidos")
        const tabela = document.getElementById("pedidosTabela")
        tabela.innerHTML = resultado
    } else {
        novoid = Number(id)
        const registro = pedidos.find(p => p.pId === novoid);
        const novo = { pClienteId: clienteId, pJogoId: jogoId, pEndereco: endereco, pEntregue: entregue }
        Object.assign(registro, novo);
        persistir("pedidos", pedidos)
        //atualizar a lista
        let resultado = listar("pedidos")
        const tabela = document.getElementById("pedidosTabela")
        tabela.innerHTML = resultado
    }
}

function buscar(id, tipo) {

    switch (tipo) {
        case "jogos":
            retorno = jogos.find(j => j.jId === id)
            if (retorno) { 
                return retorno 
            } else { 
                return null 
            }
        break;
        case "clientes":
            retorno = clientes.find(c => c.cId === id)
            if (retorno) { 
                return retorno 
            } else { 
                return null 
            }
        break;
        case "pedidos":
            retorno = pedidos.find(p => p.pId === id)
            if (retorno) { 
                return retorno 
            } else { 
                return null 
            }
        break;
    }
}

function excluir(id, tipo) {
    let indice = null;

    switch (tipo) {
        case "jogos":
            indice = jogos.findIndex(j => j.jId === id)
            if (indice !== -1) {
                jogos.splice(indice, 1)
                persistir("jogos", jogos)
                //atualizar a lista
                let resultado = listar("jogos")
                let tabela = document.getElementById("jogosTabela")
                jogosTabela.innerHTML = resultado

                return true
            }
            else { 
                return false
            }
        break;
        case "clientes":
            indice = clientes.findIndex(c => c.cId === id)
            if (indice !== -1) {
                clientes.splice(indice, 1)
                persistir("clientes", clientes)
                //atualizar a lista
                let resultado = listar("clientes")
                let tabela = document.getElementById("clientesTabela")
                clientesTabela.innerHTML = resultado

                return true
            }
            else { 
                return false
            }
        break;
        case "pedidos":
            indice = pedidos.findIndex(p => p.pId === id)
            if (indice !== -1) {
                pedidos.splice(indice, 1)
                persistir("pedidos", pedidos)
                //atualizar a lista
                let resultado = listar("pedidos")
                let tabela = document.getElementById("pedidosTabela")
                pedidosTabela.innerHTML = resultado

                return true
            }
            else { 
                return false
            }
        break;
    }
}

function persistir(chave, valorJson) {
    localStorage.setItem(chave, JSON.stringify(valorJson));
}

function recuperarRegistros(chave) {
    const regs = localStorage.getItem(chave)
    if (regs) {
        return JSON.parse(regs)
    }
    else {
        return null
    }
}

function gravarJogo() {
    let id = document.getElementById("jId").value
    let nome = document.getElementById("jNome").value
    let preco = document.getElementById("jPreco").value
    let categoria = document.getElementById("jCategoria").value
    let disponivel = document.getElementById("jDisponivel").checked
    adicionarJogo(id, nome, preco, categoria, disponivel)
    //mostra mensagem "bonitinha"
    document.getElementById("formJogo").reset()
}

function gravarCliente() {
    let id = document.getElementById("cId").value
    let nome = document.getElementById("cNome").value
    let senha = document.getElementById("cSenha").value
    let cartao = document.getElementById("cCartao").value
    adicionarCliente(id, nome, senha, cartao)
    //mostra mensagem "bonitinha"
    document.getElementById("formCliente").reset()
}

function gravarPedido() {
    let id = document.getElementById("pId").value
    let clienteId = document.getElementById("pClienteId").value
    let jogoId = document.getElementById("pJogoId").value
    let endereco = document.getElementById("pEndereco").value
    let entregue = document.getElementById("pEntregue").checked
    adicionarPedido(id, clienteId, jogoId, endereco, entregue)
    //mostra mensagem "bonitinha"
    document.getElementById("formPedido").reset()
}

function buscarProForm(id, tipo) {

    switch (tipo) {
        case "jogos":
            let j  = buscar(id, "jogos")
            if(j)
            {   
                document.getElementById("jNome").value = j.jNome
                document.getElementById("jId").value = j.jId
                document.getElementById("jPreco").value = j.jPreco
                document.getElementById("jCategoria").value = j.jCategoria
                document.getElementById("jDisponivel").checked = j.jDisponivel
            }
        break;
        case "clientes":
            let c  = buscar(id, "clientes")
            if(c)
            {
                document.getElementById("cNome").value = c.cNome
                document.getElementById("cId").value = c.cId
                document.getElementById("cSenha").value = c.cSenha
                document.getElementById("cCartao").value = c.cCartao
            }
        break;
        case "pedidos":
            let p  = buscar(id, "pedidos")
            if(p)
            {
                document.getElementById("pId").value = p.pId
                document.getElementById("pClienteId").value = p.pClienteId
                document.getElementById("pJogoId").value = p.pJogoId
                document.getElementById("pJogoId").value = p.pJogoId
                document.getElementById("pEndereco").value = p.pEndereco
                document.getElementById("pEntregue").checked = p.pEntregue    
            }
        break;
    }
}