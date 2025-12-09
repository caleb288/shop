const navlinks = document.getElementById("navlinks");
const  burger = document.getElementById("burger");
const close = document.getElementById("close");

if (burger) {
    burger.addEventListener("click" , () =>  {
        navlinks.classList.add('act')
    })
}
if (close) {
    close.addEventListener("click" , () => {
        navlinks.classList.remove("act")
    }) 
}