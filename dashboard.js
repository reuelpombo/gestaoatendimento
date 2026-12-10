// ========================================
// VERIFICAÇÃO DIDÁTICA DO LOGIN
// ========================================

if (sessionStorage.getItem("logado") !== "sim") {
    window.location.href = "index.html";
}


// ========================================
// ARRAY E RECUPERAÇÃO DOS DADOS
// ========================================

let atendimentos = JSON.parse(
    localStorage.getItem("atendimentos")
) || [];


// ========================================
// CREATE - CADASTRAR ATENDIMENTO
// ========================================

function cadastrar() {

    // CAPTURANDO OS DADOS
    let paciente = document.getElementById("paciente").value;
    let psicologa = document.getElementById("psicologa").value;
    let crp = document.getElementById("crp").value;
    let servico = document.getElementById("servico").value;
    let duracao = Number(document.getElementById("duracao").value);
    let valor = Number(document.getElementById("valor").value);
    let modalidade = document.getElementById("modalidade").value;
    let data = new Date().toLocaleString("pt-BR");

    // VALIDANDO OS CAMPOS
    if (!paciente.trim() || !psicologa.trim() || !crp.trim() ||
        !servico.trim() || !Number.isFinite(duracao) ||
        duracao <= 0 || !Number.isFinite(valor) || valor <= 0) {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    // CRIANDO UM OBJETO
    let registro = {
        paciente, psicologa, crp, servico,
        duracao, valor, modalidade, data
    };

    // ADICIONANDO AO ARRAY
    atendimentos.push(registro);

    // ATUALIZANDO O SISTEMA
    salvar();
    listar();
    gerarNota(atendimentos.length - 1);
    limpar();
}


// ========================================
// READ - LISTAR ATENDIMENTOS
// ========================================

function listar() {

    // ACESSANDO A TABELA
    let lista = document.getElementById("lista");

    // LIMPANDO A TABELA
    lista.innerHTML = "";

    // PERCORRENDO O ARRAY
    for (let i = 0; i < atendimentos.length; i++) {

        // CRIANDO UMA LINHA
        let linha = lista.insertRow();

        // CRIANDO AS COLUNAS
        for (let valor of Object.values(atendimentos[i])) {
            linha.insertCell().innerText = valor;
        }

        // CRIANDO OS BOTÕES DE AÇÃO
        linha.insertCell().innerHTML =
            `<button onclick="gerarNota(${i})">Nota</button>
             <button onclick="editar(${i})">Editar</button>
             <button onclick="excluir(${i})">Excluir</button>`;
    }

    // ATUALIZANDO O FATURAMENTO
    calcularTotal();
}


// ========================================
// UPDATE - EDITAR ATENDIMENTO
// ========================================

function editar(i) {

    // RECEBENDO OS NOVOS DADOS
    let servico = prompt("Novo serviço:", atendimentos[i].servico);
    let duracao = prompt("Nova duração:", atendimentos[i].duracao);
    let valor = prompt("Novo valor:", atendimentos[i].valor);

    // VERIFICANDO CANCELAMENTO
    if (servico === null || duracao === null || valor === null) {
        return;
    }

    // VALIDANDO OS DADOS
    if (!servico.trim() || !Number.isFinite(Number(duracao)) ||
        Number(duracao) <= 0 || !Number.isFinite(Number(valor)) ||
        Number(valor) <= 0) {

        alert("Dados inválidos!");
        return;
    }

    // ATUALIZANDO O OBJETO
    atendimentos[i].servico = servico;
    atendimentos[i].duracao = Number(duracao);
    atendimentos[i].valor = Number(valor);

    // ATUALIZANDO O SISTEMA
    salvar();
    listar();
    gerarNota(i);
}


// ========================================
// DELETE - EXCLUIR ATENDIMENTO
// ========================================

function excluir(i) {

    // CONFIRMANDO A EXCLUSÃO
    if (confirm("Deseja excluir este atendimento?")) {

        // REMOVENDO DO ARRAY
        atendimentos.splice(i, 1);

        // ATUALIZANDO O SISTEMA
        salvar();
        listar();

        // LIMPANDO A NOTA
        document.getElementById("nota").innerText = "";
    }
}


// ========================================
// GERAR NOTA DE ATENDIMENTO
// ========================================

function gerarNota(i) {

    // ACESSANDO O REGISTRO
    let a = atendimentos[i];

    // EXIBINDO A NOTA
    document.getElementById("nota").innerText =
        "--- NOTA DE ATENDIMENTO ---\n" +
        "Paciente: " + a.paciente + "\n" +
        "Psicóloga: " + a.psicologa + "\n" +
        "CRP: " + a.crp + "\n" +
        "Serviço: " + a.servico + "\n" +
        "Duração: " + a.duracao + " minutos\n" +
        "Modalidade: " + a.modalidade + "\n" +
        "Valor: R$ " + a.valor.toFixed(2) + "\n" +
        "Data do registro: " + a.data + "\n" +
        "----------------------------\n" +
        "Documento fictício para estudo.";
}


// ========================================
// CALCULAR FATURAMENTO
// ========================================

function calcularTotal() {

    // VARIÁVEL ACUMULADORA
    let total = 0;

    // SOMANDO OS VALORES
    for (let a of atendimentos) {
        total += a.valor;
    }

    // EXIBINDO O FATURAMENTO
    document.getElementById("total").innerText =
        "R$ " + total.toFixed(2);

    // EXIBINDO A QUANTIDADE
    document.getElementById("quantidade").innerText =
        atendimentos.length;
}


// ========================================
// SALVAR DADOS NO LOCALSTORAGE
// ========================================

function salvar() {

    localStorage.setItem(
        "atendimentos",
        JSON.stringify(atendimentos)
    );
}


// ========================================
// LIMPAR OS CAMPOS
// ========================================

function limpar() {

    document.getElementById("paciente").value = "";
    document.getElementById("psicologa").value = "";
    document.getElementById("crp").value = "";
    document.getElementById("servico").value = "";
    document.getElementById("duracao").value = "";
    document.getElementById("valor").value = "";
    document.getElementById("modalidade").value = "Presencial";
}


// ========================================
// IMPRIMIR SOMENTE A NOTA
// ========================================

function imprimir() {

    let nota = document.getElementById("nota").innerText;

    // VERIFICANDO SE EXISTE UMA NOTA
    if (!nota) {
        alert("Gere uma nota primeiro!");
        return;
    }

    // ABRINDO UMA NOVA JANELA
    let janela = window.open("", "_blank");

    if (!janela) {
        alert("Permita a abertura de pop-ups!");
        return;
    }

    // INSERINDO A NOTA COMO TEXTO
    let texto = janela.document.createElement("pre");
    texto.textContent = nota;
    janela.document.body.appendChild(texto);

    // IMPRIMINDO
    janela.focus();
    janela.print();
}


// ========================================
// SAIR DO SISTEMA
// ========================================

function sair() {

    // ENCERRANDO A SESSÃO
    sessionStorage.removeItem("logado");

    // RETORNANDO AO LOGIN
    window.location.href = "index.html";
}


// ========================================
// INICIALIZAÇÃO DO SISTEMA
// ========================================

listar();