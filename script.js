function mostrarSecao(secao) {
    document.querySelectorAll("main > section").forEach(s => s.style.display = "none");
    document.getElementById(secao).style.display = "block";
}

/* ---------- PEDIDOS ---------- */
let pedido = [];
let pizzaAtual = 0;

function proximaEtapa(etapa) {
    if (etapa === 1) {
        pizzaAtual = 0;
        pedido = [];
        let qtd = parseInt(document.getElementById("quantidadePizzas").value);
        for (let i = 0; i < qtd; i++) pedido.push({tamanho:"", sabores:[]});
        gerarEtapa2();
        document.getElementById("etapa1").style.display = "none";
        document.getElementById("etapa2").style.display = "block";
    } else if (etapa === 2) {
        if (!pedido[pizzaAtual].tamanho) { alert("Selecione um tamanho"); return; }
        gerarEtapa3();
        document.getElementById("etapa2").style.display = "none";
        document.getElementById("etapa3").style.display = "block";
    } else if (etapa === 3) {
        if (pedido[pizzaAtual].sabores.length === 0) { alert("Selecione ao menos 1 sabor"); return; }
        pizzaAtual++;
        if (pizzaAtual < pedido.length) {
            gerarEtapa2();
            document.getElementById("etapa3").style.display = "none";
            document.getElementById("etapa2").style.display = "block";
        } else {
            document.getElementById("etapa3").style.display = "none";
            document.getElementById("etapa4").style.display = "block";
        }
    } else if (etapa === 4) {
        document.getElementById("etapa4").style.display = "none";
        document.getElementById("etapa5").style.display = "block";
    } else if (etapa === 5) {
        document.getElementById("etapa5").style.display = "none";
        gerarResumo();
        document.getElementById("etapa6").style.display = "block";
    }
}

function voltarEtapa(etapa) {
    if (etapa === 2) {
        document.getElementById("etapa2").style.display = "none";
        document.getElementById("etapa1").style.display = "block";
    } else if (etapa === 3) {
        document.getElementById("etapa3").style.display = "none";
        document.getElementById("etapa2").style.display = "block";
        pizzaAtual--;
    } else if (etapa === 4) {
        document.getElementById("etapa4").style.display = "none";
        document.getElementById("etapa3").style.display = "block";
        pizzaAtual--;
    } else if (etapa === 5) {
        document.getElementById("etapa5").style.display = "none";
        document.getElementById("etapa4").style.display = "block";
    } else if (etapa === 6) {
        document.getElementById("etapa6").style.display = "none";
        document.getElementById("etapa5").style.display = "block";
    }
}

/* ---------- GERAR ETAPAS ---------- */
function gerarEtapa2() {
    const etapa2 = document.getElementById("etapa2");
    etapa2.innerHTML = `<h3>Selecione o tamanho da pizza ${pizzaAtual+1}</h3>
        <select id="tamanhoPizza">
            <option value="">Escolha</option>
            <option value="Pequena">Pequena (até 2 pessoas)</option>
            <option value="Média">Média (até 3 pessoas)</option>
            <option value="Grande">Grande (até 4 pessoas)</option>
            <option value="Extra Grande">Extra Grande (até 5 pessoas)</option>
        </select>
        <br><button class="btn" onclick="voltarEtapa(2)">Voltar</button>
        <button class="btn" onclick="selecionarTamanho()">Próximo</button>`;
}

function selecionarTamanho() {
    let sel = document.getElementById("tamanhoPizza").value;
    if (!sel) { alert("Selecione um tamanho"); return; }
    pedido[pizzaAtual].tamanho = sel;
    proximaEtapa(2);
}

function gerarEtapa3() {
    const etapa3 = document.getElementById("etapa3");
    const maxSabores = {"Pequena":2,"Média":3,"Grande":4,"Extra Grande":5}[pedido[pizzaAtual].tamanho];
    const sabores = document.querySelectorAll("#sabores .sabor-box");
    let html = `<h3>Selecione os sabores da pizza ${pizzaAtual+1} (máx ${maxSabores})</h3><div class="sabores-container">`;
    sabores.forEach(s => {
        html += `<div class="sabor-box" data-sabor="${s.querySelector('strong').textContent}">${s.innerHTML}</div>`;
    });
    html += `</div>
        <div id="pizzaPreprontaTop"></div>
        <button class="btn" onclick="voltarEtapa(3)">Voltar</button>
        <button class="btn" onclick="salvarSabores(${maxSabores})">Próximo</button>`;
    etapa3.innerHTML = html;

    document.querySelectorAll("#etapa3 .sabor-box").forEach(box=>{
        box.addEventListener("click",()=>{
            const pizza = pedido[pizzaAtual];
            const sabor = box.dataset.sabor;
            if (!pizza.sabores.includes(sabor)) {
                if (pizza.sabores.length < maxSabores) {
                    pizza.sabores.push(sabor);
                    box.classList.add("selected");
                } 
            } else {
                pizza.sabores = pizza.sabores.filter(s=>s!==sabor);
                box.classList.remove("selected");
            }
        });
    });
}

function salvarSabores(max) {
    if (pedido[pizzaAtual].sabores.length === 0) { alert("Selecione ao menos 1 sabor"); return; }
    // Pre-pronto: pizza no topo
    const prepronta = document.getElementById("pizzaPreprontaTop");
    prepronta.innerHTML = `<div class="pizza-prepronta"><strong>Pizza ${pizzaAtual+1}:</strong> ${pedido[pizzaAtual].sabores.join(", ")}</div>`;
    proximaEtapa(3);
}

/* ---------- RESUMO ---------- */
function gerarResumo() {
    let html = "";
    pedido.forEach((p,i)=>{
        html += `<p>Pizza ${i+1}: ${p.tamanho} - Sabores: ${p.sabores.join(", ")}</p>`;
    });
    const rua = document.getElementById("rua").value;
    const numero = document.getElementById("numero").value;
    const bairro = document.getElementById("bairro").value;
    const comp = document.getElementById("complemento").value;
    const pag = document.getElementById("pagamento").value;
    html += `<p>Endereço: ${rua}, ${numero}, ${bairro} - ${comp}</p>`;
    html += `<p>Pagamento: ${pag}</p>`;
    document.getElementById("resumoPedido").innerHTML = html;
}

function finalizarPedido() {
    alert("Pedido finalizado! Obrigado por escolher a Pizzaria Giovanella.");
    location.reload();
}
