function loader(){
   let loader = document.querySelector("#loader");

   setTimeout(()=>{
    loader.classList.add("loader");
   },3000)
}

function cardHover(){
    let cards = document.querySelectorAll("#cards .line");
    let imgframe = document.querySelector("#fixed-img");

    cards.forEach((card)=>{
        card.addEventListener("mouseenter",(event)=>{

            let url = event.target.dataset.url;
            imgframe.style.opacity="1";
            imgframe.style.backgroundImage=`url(${url})`
            // console.log(url)

            // alert(url)
        });

        card.addEventListener("mouseleave",()=>{
         
            imgframe.style.opacity="0";
            imgframe.style.backgroundImage=`none`          
        })
    })
};

function menu(){

    let menuPage = document.querySelector("#menu-page");
    let img = document.querySelector("#nav img");
    let menubtn = document.querySelector("#menu-btn");

    menubtn.addEventListener("click",()=>{
        menuPage.classList.toggle("height")   
        img.classList.toggle("imghide") 
           
        })

}


loader();
cardHover();
menu();