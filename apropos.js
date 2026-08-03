/*=========================================
        APPARITION AU SCROLL
=========================================*/

const elements = document.querySelectorAll(
".presentation, .card, .galerie, .contact, .parcours"
);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

elements.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(80px)";

    el.style.transition="all .8s ease";

    observer.observe(el);

});

/*=========================================
        BOUTON RETOUR EN HAUT
=========================================*/

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*=========================================
        FLOTTEMENT DES IMAGES
=========================================*/

const images=document.querySelectorAll(".gallery img");

images.forEach((img,index)=>{

    let direction=1;

    let position=0;

    setInterval(()=>{

        position+=0.3*direction;

        img.style.transform=`translateY(${position}px)`;

        if(position>=8) direction=-1;

        if(position<=-8) direction=1;

    },40);

});

/*=========================================
        ANIMATION DES CARTES
=========================================*/

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-15px) scale(1.03)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});

/*=========================================
        ANIMATION DU LOGO
=========================================*/

const logo=document.querySelector(".presentation-image img");

if(logo){

    setInterval(()=>{

        logo.animate([

            {

                transform:"rotate(0deg)"

            },

            {

                transform:"rotate(3deg)"

            },

            {

                transform:"rotate(-3deg)"

            },

            {

                transform:"rotate(0deg)"

            }

        ],{

            duration:2500

        });

    },3000);

}

/*=========================================
        SCROLL FLUIDE
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const cible=document.querySelector(this.getAttribute("href"));

        if(cible){

            cible.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});