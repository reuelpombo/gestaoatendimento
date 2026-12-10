// IMPORTANDO A BIBLIOTECA
const rl = require("readline-sync");

// LOGIN DA PROFISSIONAL
let usuario = rl.question("Usuario: ");
let senha = rl.question("Senha: ", { hideEchoBack: true });

// VALIDANDO O LOGIN
if (usuario !== "admin" || senha !== "123") {
    console.log("Login falhou!");
    process.exit();
}

console.log("Login bem-sucedido!");

// RECEBENDO OS DADOS
let paciente = rl.question("Nome ficticio do paciente: ");
let psicologa = rl.question("Nome da psicologa: ");
let crp = rl.question("CRP: ");
let servico = rl.question("Servico realizado: ");
let duracao = Number(rl.question("Duracao em minutos: "));
let valor = Number(rl.question("Valor: "));
let modalidade = rl.question("Modalidade: ");
let data = new Date().toLocaleString("pt-BR");

// VALIDANDO OS DADOS
if (!paciente.trim() || !psicologa.trim() || !crp.trim() ||
    !servico.trim() || !Number.isFinite(duracao) ||
    duracao <= 0 || !Number.isFinite(valor) || valor <= 0 ||
    !modalidade.trim()) {

    console.log("Dados invalidos!");
    process.exit();
}

// GERANDO A NOTA
console.log("\n--- NOTA DE ATENDIMENTO ---");
console.log("Paciente:", paciente);
console.log("Psicologa:", psicologa);
console.log("CRP:", crp);
console.log("Servico:", servico);
console.log("Duracao:", duracao, "minutos");
console.log("Modalidade:", modalidade);
console.log("Valor: R$", valor.toFixed(2));
console.log("Data do registro:", data);
console.log("----------------------------");
console.log("Documento ficticio para estudo.");