const $ = (s)=>document.querySelector(s)

const frutas = []
const iptNome = $("#iptNome")
const form = $("form")

form.addEventListener("submit", e=>{
    e.preventDefault()
        
    frutas.push(iptNome.value)
    
    $("div").innerHTML = ""
    for(fruta of frutas){
        const frutah2 = document.createElement("h2")
        frutah2.innerText = fruta
        $("div").appendChild(frutah2)
    }
})