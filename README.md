# E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot
#### Desktop Design

![Desktop_1](./screenshot_project/desktop_design/desktop%20E-commerce%20page.png)
![Desktop_2](/screenshot_project/desktop_design/desktop%20E-commerce%20page2.png)
![Desktop_3](/screenshot_project/desktop_design/desktop%20E-commerce%20page3.png)
![Desktop_4](./screenshot_project/desktop_design/desktop%20E-commerce%20page4.png)


#### Mobile Design

![Mobile_1](./screenshot_project/mobile_design/mobile%20E-commerce%20page1.png)
![Mobile_2](./screenshot_project/mobile_design/mobile%20E-commerce%20page2.png)
![Mobile_3](./screenshot_project/mobile_design/mobile%20E-commerce%20page3.png)
![Mobile_4](./screenshot_project/mobile_design/mobile%20E-commerce%20page4.png)
![Mobile_5](./screenshot_project/mobile_design/mobile%20E-commerce%20page5.png)
![Mobile_6](./screenshot_project/mobile_design/mobile%20E-commerce%20page6.png)


### Links

- Solution URL: [solution URL](https://www.frontendmentor.io/solutions/responsive-e-commerce-product-page-Ds4e8Exgut)
- Live Site URL: [live site URL](https://ecommerce-road.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- FontAwesome icon
- Google Font(Kumbh Sans)
- Responsive Design
- Javascript(ES6)
- DOM Manipulation
- Javascript Event Listener
- CSS Media Queries


### What I learned

From this project i learned new concept on CSS,HTML and Javascript that help me to improve my skills and gain more experince on developing are real project. Below i show new concept i have learned :-

```html
<img src="Images/product-1.jpg" data-scoll_image="125" alt=""> // to define custom attribute

```


```css
.desktop_zIndez {
        display: none;
        position: fixed;
        width: 100vw;
        height: 100vh;
        background-color: black;
        opacity: 0.6;
        z-index: 999;
        inset: 0;
    }
.pop_thumb {
        width: 100%;
        height: 100%;
        min-height: 0;
    }
/* learned about min-height and z-index */
```
```js

right.addEventListener('click',()=>{
    th[currentIndex].style.opacity = "1";
    currentIndex++;
    if(currentIndex >= ArrayImage.length){
        currentIndex = 0;
    }
    zImage.src = ArrayImage[currentIndex];
    th[currentIndex].style.opacity = "0.4";
});

slider.scrollBy({
        left : slider.clientWidth,
        behavior : "smooth"
    });

slider.scrollBy({
        left : -slider.clientWidth,
        behavior : "smooth"
    });

const index = Math.round(slider.scrollLeft / slider.clientWidth);

const image = slider.querySelectorAll("img"); // insteady of const image = slider.querySelectorAll(".className");

if(typeof pr !== "undefined" && pr){
        cart_price.textContent = `  ${pr} x ${cartValue}`;
        cart_pro.textContent = `  ${cartValue*pr}`;
    }
    // to use typeof check the type if defined or undefined

cart_container.style.display = cart_container.style.display === "block" ? "none" : "block";


// to use window obj to make variable globe and use dataset to get custom attribute 
window.fullImg = image.dataset.full; 

```

### Continued development
I develop this project from scratch but there a concept real confuse me and i don't understand well and i need to be confident with those concept. My aim to be better on frontend Development for developing a real and userfriend website, The concept i want to focus is :-
- Image slide
- Responsive Design (for all device)
- And future concept is API Integration


### AI Collaboration

AI tools i have use  during this project helps me to complete this poject.

- AI tools i use (ChatGPT)
- Use For debugging, brainstorming solutions and to take better solutions


## Author

- Website - [Haji Abdallah](https://ecommerce-road.netlify.app/)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- WhatsApp - [``hajj@#](+255 656708250)

