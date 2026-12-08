const $ = (s)=>document.querySelector(s)

const formCadastro = $("#form-cadastro")
let usuarios = []

window.addEventListener("DOMContentLoaded", ()=>{
    const dadosAntigos = JSON.parse(localStorage.getItem("usuarios"))
    if(dadosAntigos) usuarios = dadosAntigos
})

formCadastro.addEventListener("submit", e=>{
    e.preventDefault()

    const formData = new FormData(formCadastro)
        
    const user = {
        email: formData.get("email"),
        senha: btoa(formData.get("senha")),
        nome: formData.get("nome"),
        cpf: formData.get("cpf")
    }

    usuarios.push(user)

    localStorage.setItem("usuarios", JSON.stringify(usuarios))

    window.location.href = 'login.html?email=' + user.email
})