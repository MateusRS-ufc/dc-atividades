const $ = (s)=>document.querySelector(s)

window.addEventListener("DOMContentLoaded", ()=>{
    const token = localStorage.getItem("token")
    if(!token) window.location.href = "login.html"
})

$('#sair').addEventListener("click", ()=>{
    localStorage.removeItem("token")
    window.location.href = "login.html"
})