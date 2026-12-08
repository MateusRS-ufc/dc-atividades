const $ = (s)=>document.querySelector(s)

window.addEventListener("DOMContentLoaded", ()=>{
    const token = localStorage.getItem("token")
    if(token){
        const data = JSON.parse(atob(token))
        $("#ola").textContent = `Olá, ${data.nome}, Seja bem vindo.`
        console.log(localStorage.getItem("manter"))
        if(localStorage.getItem("manter") === "null"){
            console.log("oi")
            localStorage.removeItem("token")
            localStorage.removeItem("session")
        } else localStorage.setItem("session", data.nome)
        return
    }
    window.location.href = "login.html"
})

$('#sair').addEventListener("click", ()=>{
    localStorage.removeItem("token")
    window.location.href = "login.html"
})