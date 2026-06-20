let recc = document.querySelector("#RECOMMENDED")
let kateg = document.querySelector("#KATEGORIJE")
let akcije = document.querySelector("#AKCIJE")
let about = document.querySelector("#ABOUT")

if (recc) {
    recc.addEventListener("click", function(){
        window.location.href = "index.html"
    })
}

if (kateg) {
    kateg.addEventListener("click", function(){
        window.location.href = "kategorije.html"
    })
}

if (akcije) {
    akcije.addEventListener("click", function(){
        window.location.href = "akcije.html"
    })
}

if (about) {
    about.addEventListener("click", function(){
        window.location.href = "about.html"
    })
}


let proizvodi_kupljeni = parseInt(localStorage.getItem("kupovine")) || 0


let lista_narucenih = JSON.parse(localStorage.getItem("korpa")) || []



let dugmici = document.querySelectorAll(".okviri button")

if (dugmici.length > 0) {

    dugmici.forEach(function (dugme) {


        dugme.addEventListener("click", function () {
            let kartica = this.parentElement
            let ime = kartica.querySelector("h2").innerText


            let cena_text = kartica.querySelector("p").innerText

            let cena = parseInt(cena_text)
            let proizvod = {
                ime: ime,
                cena: cena
            }

            lista_narucenih.push(proizvod)

            localStorage.setItem("korpa", JSON.stringify(lista_narucenih))



            console.log(lista_narucenih)
        })
    })
}




let korpaBtn = document.querySelector("#korpica")
let formaKorpa = document.querySelector("#korpa")

let divProizvodi = document.querySelector("#kupljeno")


let cenaEl = document.querySelector("#cena")

if (korpaBtn && formaKorpa) {


    korpaBtn.addEventListener("click", function (e) {


        e.preventDefault()



        if (getComputedStyle(formaKorpa).display === "none") {
            formaKorpa.style.display = "block"


            divProizvodi.innerHTML = ""

            let ukupno = 0

            lista_narucenih.forEach(function (proizvod) {

                let p = document.createElement("p")
                p.innerText = proizvod.ime



                divProizvodi.appendChild(p)

                ukupno += proizvod.cena
            })

            cenaEl.innerHTML = ukupno
        } else {
            formaKorpa.style.display = "none"
        }
    })
}
let checkoutBtn = document.querySelector("#checkout")

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function (e) {
        e.preventDefault()

        proizvodi_kupljeni += lista_narucenih.length
        localStorage.setItem("kupovine", proizvodi_kupljeni)
        lista_narucenih = []
        localStorage.setItem("korpa", JSON.stringify(lista_narucenih))

        if (divProizvodi) divProizvodi.innerHTML = ""
        if (cenaEl) cenaEl.innerHTML = 0

        alert("Uspešno kupljeno!")
    })
}
let kup = document.querySelector("#kupov")
let poeni = document.querySelector("#poeni")
if (kup && poeni) {
    kup.innerHTML = proizvodi_kupljeni
    poeni.innerHTML = proizvodi_kupljeni * 100
}
let forma = document.querySelector("#korpa")
if (forma) {
    forma.addEventListener("submit", function (e) {
        e.preventDefault()
    })
}












