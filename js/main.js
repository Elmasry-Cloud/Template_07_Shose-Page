// Header Sec

let link = document.querySelectorAll(".header nav li a")
link.forEach(function(a){
    a.addEventListener("click" , function(){
        link.forEach(function(e){
            e.classList.remove("active")
        })
        a.classList.add("active");
    })
})

let bar = document.querySelector(".bar")
bar.addEventListener('click', () => {
    document.querySelector(".header ul").classList.toggle("show")
})
"========================================================================================="
// Go Up
let goUp = document.querySelector(".up")
window.onscroll = function(){
    if (this.scrollY > 300){
        goUp.classList.add("show")
    }else{
        goUp.classList.remove("show")
    }
}

goUp.addEventListener("click" , ()=>{
    window.scrollTo({top: 0, behavior:"smooth"});
})
"========================================================================================="

let cart = document.querySelector(".cart")
let shop = document.querySelector(".shop")
let closse = document.querySelector(".close")
let AddToCart = document.querySelectorAll(".addToCart")
let added = document.querySelector(".added")
let spanPrice = document.querySelectorAll(".card .text span")
let heart = document.querySelectorAll(".card .line .fa-heart")
console.log(spanPrice)
shop.addEventListener("click", ()=>{
    cart.classList.add("open")
})
closse.addEventListener("click", ()=>{
    cart.classList.remove("open")
})
AddToCart.forEach((e)=>{
    e.addEventListener("click", (a)=>{
        a.preventDefault()
        console.log("hello");
        let heart = e.parentNode.parentElement.children[0].children[0]
        heart.classList.add("heart")
        // let disHeart = e.parentNode.parentElement.children[0].children[0].classList.remove("heart")

        let imgSrc = e.parentNode.parentElement.children[1].children[0].getAttribute("src")

        let price = e.parentNode.children[2].innerHTML
        let pr = e.parentNode.children[2].getAttribute("data-pr")
        console.log(typeof(+pr))
        addCart(imgSrc ,price , heart ,pr)
    })
})

function addCart(imgSrc ,price , heart ,pr){
    let content = document.querySelector(".content")

    let box = document.createElement("div")
    box.className = "box"

    let image = document.createElement("img")
    image.setAttribute("src" , imgSrc)
    console.log(image)

    let p = document.createElement("p")
    p.className = "price"
    p.innerHTML = price

    let qun = document.createElement("div")
    qun.className = "qun"

    let span1 = document.createElement("span")
    span1.className = "dec"
    span1.innerText ="-"
    span1.addEventListener("click" , ()=>{
        if(parseInt(h3.innerHTML)>= 2){
            h3.innerHTML--;
        }else{
            box.style.display ="none"
            heart.classList.remove("heart")
        }
    })

    let h3 = document.createElement("h3")
    h3.textContent = "1"

    let span2 = document.createElement("span")
    span2.className = "inc"
    span2.textContent ="+"
    span2.addEventListener("click" , ()=>{
        if(parseInt(h3.innerHTML)>=1){
            h3.innerHTML++;
            // console.log(h3.innerHTML)
            // console.log(+(h3.textContent) * +pr)
            p.innerHTML = Math.round(+(h3.textContent) * +pr)
        }
    })

    qun.appendChild(span1)
    qun.appendChild(h3)
    qun.appendChild(span2)

    box.appendChild(image)
    box.appendChild(p)
    box.appendChild(qun)

    content.appendChild(box)

    added.appendChild(content)

    alert("The Product Add To Cart")
}
"========================================================================================="
// About Sec
let img = document.querySelectorAll(".small-img img")
let big = document.querySelector(".big-img img")
img.forEach(function(el){
    el.addEventListener("click",function(){
        big.src = this.src
    })
})