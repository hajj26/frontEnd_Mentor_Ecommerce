

/*------------------Thumbnail image Animation----------------*/
const imageCont = document.getElementById("Jsback_animation");
const thumbImage = document.querySelectorAll(".small_image img");
let cart_price = document.getElementById("cart_price");
let cart_pro = document.getElementById("cart_pro");
let amount_left = document.getElementsByClassName("product_amount")[0];
let percent = document.getElementById("percentage_btn");
let zIndex = document.getElementById("desktop_zIndex");
let layer = document.getElementsByClassName("desktop_zIndez")[0];
let zImage = document.getElementById("Z_index_Image");
let changed_image = document.getElementById("changed_image");
const btn_cart = document.getElementById("check_Out_btn");

imageCont.addEventListener('click',()=>{
        zIndex.style.display = "block";
        layer.style.display = "block";
        zImage.src = `${fullImg}`;
    });

thumbImage.forEach((image)=>{
    image.addEventListener('click',()=>{
        //get custom html attribes
        window.fullImg = image.dataset.full;
        price = image.dataset.price;
        const offer = image.dataset.offer;
        imageCont.style.backgroundImage = `url('${fullImg}')`;
        changed_image.src = `${fullImg}`;
        cart_price.textContent = `${price} x ${cartValue}`;
        cart_pro.textContent = `${cartValue*price}`;
        cart_price.style.color = " hsl(219, 9%, 45%)";
        cart_price.style.fontSize = "14px";
        amount_left.textContent = `${price}`;
        percent.textContent = `${offer}%`;
         

    });
    console.log(image.src);
    
});

const minus_button = document.getElementById("minus_btn");
const plus_button = document.getElementById("plus_btn");
let valuesElem = document.getElementById("cart_total");
let thumbTrue = document.getElementsByClassName("small_image");
const mobile_bubble = document.getElementById("bubble");
let cartValue = 0;
const bubbleValue = document.getElementById("bubble_desktop");
minus_button.addEventListener('click',()=>{
    if(cartValue < 1){
        cartValue = 0;
        btn_cart.disabled = true;
        bubbleValue.style.display = "none";
        
    }
    else {
        cartValue-=1;
        valuesElem.textContent = cartValue;
        bubbleValue.style.display = "flex";
        bubbleValue.textContent = cartValue;
        if(typeof price !== "undefined" && price){
            cart_pro.textContent = `${cartValue*price}`;
            cart_price.textContent = `${price} x ${cartValue}`;
        }

        if(typeof mobile_bubble !== "undefined" && mobile_bubble){
            mobile_bubble.style.display = "flex";
            mobile_bubble.textContent = cartValue;
        }

        if(typeof slider !== "undefined" && slider){
            cart_price.style.fontSize = "smaller";
            cart_price.textContent = `${pr} x ${cartValue}`;
            cart_pro.textContent = `  ${pr*cartValue}`;
        }

    }
});
plus_button.addEventListener('click',()=>{
    cartValue+=1;
    btn_cart.disabled = false;
    valuesElem.textContent = cartValue;
    bubbleValue.style.display = "flex";
    bubbleValue.textContent = cartValue;

    if(typeof price !== "undefined" && price){
        cart_pro.textContent = `${cartValue*price}`;
        cart_price.textContent = `${price} x ${cartValue}`;
    }
    if(typeof mobile_bubble !== "undefined" && mobile_bubble){
            mobile_bubble.style.display = "flex";
            mobile_bubble.textContent = cartValue;
    }

    if(typeof slider !== "undefined" && slider){
        cart_price.style.fontSize = "smaller";
        cart_price.textContent = `${pr} x ${cartValue}`;
        cart_pro.textContent = `  ${pr*cartValue}`;
    }


});

const alls = document.getElementsByClassName("alls");
const empty = document.getElementById("empty_cart");
const cart_container = document.getElementsByClassName("relative_cart")[0];

function Cart(){
    cart_container.style.display = cart_container.style.display === "block" ? "none" : "block";
    console.log(cartValue);
    if(cartValue <= 0){
        for(let all of alls){
            all.style.display = "none";
        }
        empty.style.display = "block";
    }

    else {
        for(let all of alls){
            all.style.display = "block";
        }
        empty.style.display = "none";
    }

    
}




function Trash(){
    cartValue = 0;
    if(typeof price !== "undefined" && price){
        cart_price.textContent = `${price} x ${cartValue}`;
        cart_pro.textContent = `${cartValue*price}`;
    }

    if(typeof pr !== "undefined" && pr){
        cart_price.textContent = `  ${pr} x ${cartValue}`;
        cart_pro.textContent = `  ${cartValue*pr}`;
    }
    valuesElem.textContent = cartValue;
    bubbleValue.textContent = cartValue;
    btn_cart.disabled = true;
}


/*----------------------------------ARROW IMAGE SHIFT----------------*/
const ArrayImage = [
    "Images/product-1.jpg",
    "Images/product-2.jpg",
    "Images/product-3.jpg",
    "Images/product-4.jpg"
];

const left = document.getElementById("left");
const right = document.getElementById("right");
const th = document.getElementsByClassName("thumb");
let currentIndex = 0;
right.addEventListener('click',()=>{
    th[currentIndex].style.opacity = "1";
    currentIndex++;
    if(currentIndex >= ArrayImage.length){
        currentIndex = 0;
    }
    zImage.src = ArrayImage[currentIndex];
    th[currentIndex].style.opacity = "0.4";
});

left.addEventListener('click',()=>{
    th[currentIndex].style.opacity = "1";
    currentIndex--;
    if(currentIndex<0){
        currentIndex = ArrayImage.length - 1;
    }
    zImage.src = ArrayImage[currentIndex];
    th[currentIndex].style.opacity = "0.4";
});



const cross = document.getElementById("cross");
cross.addEventListener('click',()=>{
    zIndex.style.display = "none";
    layer.style.display = "none";
});


/*------------------------------------MOBILE JS-----------------------------------*/
const bars = document.getElementById("bars");
const mobile_nav = document.getElementById("mobile_navigation");
const nav_btn = document.getElementById("nav_btn");
const phone_cart = document.getElementById("phone_cart");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const slider = document.getElementById("image_slider");

bars.addEventListener('click',()=>{
    mobile_nav.style.display = "block";
});

nav_btn.addEventListener('click',()=>{
    mobile_nav.style.display = "none";
});

phone_cart.addEventListener('click',()=>{
    if(cartValue < 1){
        for(let all of alls){
            all.style.display = "none";
        }
        empty.style.display = "block";
        empty.style.fontSize = "smaller";
        empty.style.textAlign = "center";
        empty.style.marginTop = "25%";
    }

    else {
        for(let all of alls){
            all.style.display = "block";
        }
        empty.style.display = "none";
    }
    cart_container.style.display = cart_container.style.display === "block" ? "none" : "block";
});


next.addEventListener('click',()=>{
    slider.scrollBy({
        left : slider.clientWidth,
        behavior : "smooth"
    });
    const mob_price = getActiveImage();
    window.pr = mob_price.dataset.scoll_image;
    cart_price.style.fontSize = "smaller";
    cart_price.textContent = `  ${pr} x ${cartValue}`;
    cart_pro.textContent = `  ${pr*cartValue}`;

});

prev.addEventListener('click',()=>{
    slider.scrollBy({
        left : -slider.clientWidth,
        behavior : "smooth"
    });
    const mob_price = getActiveImage();
    window.pr = mob_price.dataset.scoll_image;
    cart_price.style.fontSize = "smaller";
    cart_price.textContent = `  ${pr} x ${cartValue}`;
    cart_pro.textContent = `  ${pr*cartValue}`;
    
});




function getActiveImage(){
    const index = Math.round(slider.scrollLeft / slider.clientWidth);
    const image = slider.querySelectorAll("img");
    const ActiveImg = image[index];

    return ActiveImg;
}