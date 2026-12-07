function abrirModal() {
    document.getElementById("modalLogin").style.display = "block";
}

function fecharModal() {
    document.getElementById("modalLogin").style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("modalLogin");
    if (event.target == modal) fecharModal();
}

function adotar(nome) {
    alert(`Obrigado pelo interesse! O pedido de adoção para ${nome} foi recebido pela equipe Miaumigo.`);
}

document.getElementById("loginForm").onsubmit = function(e) {
    e.preventDefault();
    alert("Login realizado com sucesso!");
    fecharModal();
};