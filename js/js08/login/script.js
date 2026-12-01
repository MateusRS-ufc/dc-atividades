const $ = (s)=>document.querySelector(s)

const usuarios = [
    {email: "fulano@email.com", senha: "1234"}
]

const formLogin = $("#form-login")

formLogin.addEventListener("submit", e=>{
    e.preventDefault()
        
    const user = {
        email: $("#iptEmail").value,
        senha: $("#iptSenha").value
    }

    console.log(user)

    let logado = false
    for (usuario of usuarios){
        if (user.email == usuario.email && user.senha == usuario.senha){
            window.location.href = "home.html"
            return logado = true
        }
    }
    if (!logado) erro("Email ou senha incorretos, tente novemente.")
})

const formCadastro = $("#form-cadastro")

formCadastro.addEventListener("submit", e=>{
    e.preventDefault()
        
    const user = {
        email: $("#iptEmailCadastro").value,
        senha: $("#iptSenhaCadastro").value,
        nome: $("#iptNome").value,
        cpf: $("#iptCPF").value
    }

    usuarios.push(user)

    alert("Cadastrado com sucesso!")
})

function erro(mensagem){
    $("#erro").innerText = mensagem
}