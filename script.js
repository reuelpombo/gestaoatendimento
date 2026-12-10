// FUNÇÃO DE LOGIN
function login() {

    // RECEBENDO OS DADOS
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    // VALIDANDO O LOGIN
    if (usuario === "admin" && senha === "123") {
        sessionStorage.setItem("logado", "sim");
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("resultado").innerText =
            "Usuário ou senha incorretos!";
    }
}