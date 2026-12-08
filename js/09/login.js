const $ = (s)=>document.querySelector(s)

let usuarios = []
window.addEventListener("DOMContentLoaded", ()=>{
    const dadosAntigos = JSON.parse(localStorage.getItem("usuarios"))
    if(dadosAntigos) usuarios = dadosAntigos
})

const formLogin = $("#form-login")

const url = new URL(window.location.href)
if (url.searchParams.get("email")) $("#iptEmail").value = url.searchParams.get("email")

formLogin.addEventListener("submit", e=>{
    e.preventDefault()

    const formData = new FormData(formLogin)
        
    const user = {
        email: formData.get("email"),
        senha: formData.get("senha")
    }

    for (usuario of usuarios){
        if (user.email == usuario.email && user.senha == atob(usuario.senha)){
            const token = btoa(JSON.stringify({email: user.email, nome: usuario.nome}))
            localStorage.setItem("token", token)
            localStorage.setItem("manter", formData.get("manter"))
            window.location.href = "index.html"
        }
    }
    erro("Email ou senha incorretos, tente novemente.")
})

function erro(mensagem){
    $("#erro").innerText = mensagem
}