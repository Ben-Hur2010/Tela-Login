function Login() {
    let email = document.getElementById("email_usuario").value;
    let senha = document.getElementById("senha_usuario").value;

    if (email === "benhurcavalcanteb@gmail.com" && senha === "123456") {
        alert("Login realizado com sucesso!");
    } else {
        alert("Email ou senha incorretos.");
    }
}