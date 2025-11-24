var a = gsap.timeline();
a.from(".h2", {
  scale:0,
  opacity:0,
  duration: 1.5,
  stagger: 1,
});
a.from(".para,.para1", {
  scale:0,
  opacity:0,
  duration: 1.5,

});
let a = document.querySelector(".text1");
let b = document.querySelector(".text2");
let c = document.querySelector(".text3");

let count = 0;

function greet() {
  count++;
  a.innerHTML = count+"+";


  if (count === 100) {
    clearInterval(intervalId);
  }
}

let intervalId = setInterval(greet, 10);

let counts = 0;

function greets() {
counts++;
b.innerHTML = counts+"+";


if (counts === 50) {
clearInterval(intervalIds);
}
}

let intervalIds = setInterval(greets, 50);

let count12 = 0;
function greets1() {
count12++;
c.innerHTML = count12+"+";
if (count12 === 5) {
clearInterval(intervalIds1);
}
}
let intervalIds1 = setInterval(greets1, 500);
var a = gsap.timeline();
a.from(".image", {
  y:-40,
  opacity:0,
  duration: 1.8,
  stagger: 1,
});
a.from(".para,.para1", {
  scale:0,
  opacity:0,
  duration: 1.5,

});
document.addEventListener('DOMContentLoaded', function() {
      const typerElement = document.querySelector('.typer');
      const cursorElement = document.querySelector('.cursor');
      const words = typerElement ? typerElement.getAttribute('data-words').split(',') : [];
      const delay = typerElement ? parseInt(typerElement.getAttribute('data-delay')) || 100 : 100;
      let wordIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      function type() {
          if (!typerElement || !cursorElement) {
              return;
          }

          const currentWord = words[wordIndex].trim(); // Trim whitespace
          const typingSpeed = isDeleting ? delay / 2 : delay;

          typerElement.textContent = currentWord.substring(0, charIndex);
          cursorElement.style.visibility = (charIndex % 2 === 0) ? 'visible' : 'hidden';

          if (!isDeleting && charIndex < currentWord.length) {
              charIndex++;
              setTimeout(type, typingSpeed);
          } else if (isDeleting && charIndex > 0) {
              charIndex--;
              setTimeout(type, typingSpeed);
          } else {
              isDeleting = !isDeleting;
              wordIndex = !isDeleting ? (wordIndex + 1) % words.length : wordIndex;
              setTimeout(type, 1500);
          }
      }

      if (typerElement) {
          type();
      }
  });
  document.addEventListener('DOMContentLoaded', function() {
    const typerElement = document.querySelector('.typer');
    const cursorElement = document.querySelector('.cursor');
    const words = typerElement ? typerElement.getAttribute('data-words').split(',') : [];
    const delay = typerElement ? parseInt(typerElement.getAttribute('data-delay')) || 100 : 100;
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        if (!typerElement || !cursorElement) {
            return;
        }

        const currentWord = words[wordIndex].trim(); 
        const typingSpeed = isDeleting ? delay / 2 : delay;

        typerElement.textContent = currentWord.substring(0, charIndex);
        cursorElement.style.visibility = (charIndex % 2 === 0) ? 'visible' : 'hidden';

        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(type, typingSpeed);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(type, typingSpeed);
        } else {
            isDeleting = !isDeleting;
            wordIndex = !isDeleting ? (wordIndex + 1) % words.length : wordIndex;
            setTimeout(type, 1500); 
        }
    }

    if (typerElement) {
        type();
    }
});
var input = document.querySelector("#search-forms");
var data = [
{ shopid: 1, collection_name: "Jersey", collection_image: "pic26.jpg", price: 60, oldprice: 80 },
{ shopid: 2, collection_name: "Floral Top", collection_image: "collection_4.webp", price: 40, oldprice: 60 },
{ shopid: 3, collection_name: "Black T-Shirt", collection_image: "pic1.jpg", price: 50, oldprice: 58 },
{ shopid: 5, collection_name: "White T-Shirt", collection_image: "pic3.jpg", price: 50, oldprice: 60 },
{ shopid: 6, collection_name: "Bell-Bottom", collection_image: "pic4.jpg", price: 60, oldprice: 70 },
{ shopid: 7, collection_name: "Denim-Jeans", collection_image: "pic5.jpg", price: 50, oldprice: 55 },
{ shopid: 8, collection_name: "Pathani Suits", collection_image: "pic6.jpg", price: 70, oldprice: 80 },
{ shopid: 9, collection_name: "Chikankari Short-Kurti", collection_image: "pic7.jpg", price: 90, oldprice: 100 },
{ shopid: 10, collection_name: "Kashmiri Suit", collection_image: "pic9.jpg", price: 90, oldprice: 100 },
{ shopid: 11, collection_name: "Silk Saree", collection_image: "pic11.jpeg", price: 100, oldprice: 120 },
{ shopid: 12, collection_name: "Jorget Kurta", collection_image: "pic12.jpeg", price: 90, oldprice: 110 },
{ shopid: 13, collection_name: "Crop Top", collection_image: "pic13.jpeg", price: 50, oldprice: 60 },
{ shopid: 14, collection_name: "Ethnic Kurti", collection_image: "pic14.jpeg", price: 80, oldprice: 100 },
{ shopid: 15, collection_name: "Puff Jacket", collection_image: "pic15.jpeg", price: 100, oldprice: 120 },
{ shopid: 16, collection_name: "Crop Top", collection_image: "pic13.jpeg", price: 30, oldprice: 40 },
{ shopid: 17, collection_name: "Womens New-Arrival", collection_image: "pic17.jpg", price: 50, oldprice: 60 },
{ shopid: 18, collection_name: "Running Suit", collection_image: "pic18.jpg", price: 50, oldprice: 70 },
{ shopid: 19, collection_name: "Nike Sports Wear", collection_image: "pic19.jpg", price: 100, oldprice: 110 },
{ shopid: 20, collection_name: "Gym Jacket", collection_image: "pic20.jpg", price: 50, oldprice: 60 },
{ shopid: 21, collection_name: "Trendy Formals", collection_image: "pic21.jpg", price: 100, oldprice: 110 },
{ shopid: 22, collection_name: "Skiwi", collection_image: "pic22.jpg", price: 70, oldprice: 80 },
{ shopid: 23, collection_name: "Classic Formals", collection_image: "pic23.jpg", price: 150, oldprice: 160 },
{ shopid: 24, collection_name: "Lpu Women Formals", collection_image: "pic24.jpg", price: 100, oldprice: 120 },
{ shopid: 25, collection_name: "Baggy Denim", collection_image: "pic27.jpg", price: 70, oldprice: 80 },
{ shopid: 26, collection_name: "Classic Jersey", collection_image: "pic28.jpg", price: 50, oldprice: 60 },
{ shopid: 27, collection_name: "Blue Lining Shirt", collection_image: "pic29.jpg", price: 50, oldprice: 60 },
{ shopid: 28, collection_name: "Pastel Shirt", collection_image: "pic30.jpg", price: 50, oldprice: 70 },
{ shopid: 29, collection_name: "Royal Blue", collection_image: "pic31.jpg", price: 60, oldprice: 80 },
{ shopid: 30, collection_name: "Cozy Formals", collection_image: "pic32.jpg", price: 60, oldprice: 70 },
{ shopid: 31, collection_name: "Pathani Kurta", collection_image: "pic33.jpg", price: 100, oldprice: 150 },
{ shopid: 32, collection_name: "Royal Black", collection_image: "pic34.jpg", price: 100, oldprice: 160 },
{ shopid: 33, collection_name: "Black Kurta", collection_image: "pic35.jpg", price: 50, oldprice: 60 },
{ shopid: 34, collection_name: "Pookie Kurta", collection_image: "pic36.jpg", price: 50, oldprice: 80 },
{ shopid: 35, collection_name: "Action Wear", collection_image: "pic37.jpg", price: 45, oldprice: 50 },
{ shopid: 36, collection_name: "Track Suit", collection_image: "pic38.jpg", price: 40, oldprice: 80 },
{ shopid: 37, collection_name: "Athlete Wear", collection_image: "pic39.jpg", price: 48, oldprice: 50 },
{ shopid: 38, collection_name: "Gym Suit", collection_image: "pic40.jpg", price: 35, oldprice: 45 },
{ shopid: 39, collection_name: "Baggy Jacket", collection_image: "pic41.jpg", price: 56, oldprice: 60 },
{ shopid: 40, collection_name: "Leather Jacket", collection_image: "pic42.jpg", price: 56, oldprice: 80 },
{ shopid: 41, collection_name: "Trendy Jacket", collection_image: "pic44.jpg", price: 75, oldprice: 85 },
{ shopid: 42, collection_name: "Lpu Formals", collection_image: "pic45.jpg", price: 100, oldprice: 120 },
{ shopid: 43, collection_name: "Cozy Night Wear", collection_image: "pic46.jpg", price: 50, oldprice: 70 },
{ shopid: 44, collection_name: "Blue Lining Night Wear", collection_image: "pic47.jpg", price: 55, oldprice: 60 },
{ shopid: 45, collection_name: "Silk Night Wear", collection_image: "pic48.jpg", price: 45, oldprice: 50 },
{ shopid: 46, collection_name: "Baggy T-shirt", collection_image: "pic49.jpg", price: 50, oldprice: 60 },
{ shopid: 47, collection_name: "Cream Cordset", collection_image: "pic50.jpg", price: 50, oldprice: 70 },
{ shopid: 48, collection_name: "Chikankari Kurti", collection_image: "pic51.jpg", price: 100, oldprice: 110 },
{ shopid: 49, collection_name: "Floral Lehenga", collection_image: "pic52.jpg", price: 100, oldprice: 120 },
{ shopid: 50, collection_name: "Yoga Track", collection_image: "pic53.jpg", price: 100, oldprice: 135 },
{ shopid: 51, collection_name: "Zumba Wear", collection_image: "pic54.jpg", price: 100, oldprice: 140 },
{ shopid: 52, collection_name: "Chaniya Choli", collection_image: "pic55.jpg", price: 45, oldprice: 50 },
{ shopid: 53, collection_name: "Black Kurta", collection_image: "pic56.jpg", price: 45, oldprice: 55 },
{ shopid: 54, collection_name: "Over-Coat", collection_image: "pic57.jpg", price: 70, oldprice: 75 },
{ shopid: 55, collection_name: "Doll Dress", collection_image: "pic58.jpg", price: 90, oldprice: 95 },
{ shopid: 56, collection_name: "White Frock", collection_image: "collection49.jpg", price: 70, oldprice: 80 },
{ shopid: 57, collection_name: "Grey Sparkle Shirt", collection_image: "collection50.jpg", price: 50, oldprice: 55 },
{ shopid: 58, collection_name: "Denim Skirt", collection_image: "collection52.jpg", price: 50, oldprice: 60 },
{ shopid: 59, collection_name: "Funky Black Jacket", collection_image: "collection59.jpg", price: 100, oldprice: 120 },
{ shopid: 60, collection_name: "Creamy Pant", collection_image: "collection58.jpg", price: 100, oldprice: 120 },
{ shopid: 61, collection_name: "Brown Sweater", collection_image: "collection56.jpg", price: 80, oldprice: 120 },
{ shopid: 62, collection_name: "Funky White Jacket", collection_image: "collection55.jpg", price: 50, oldprice: 70 },
{ shopid: 63, collection_name: "Princess Dress", collection_image: "collection63.jpg", price: 150, oldprice: 200 },
{ shopid: 64, collection_name: "Punjabi Suit", collection_image: "collection62.jpg", price: 110, oldprice: 130 },
{ shopid: 65, collection_name: "Trending Pocket Cloth", collection_image: "collection65.jpg", price: 100, oldprice: 150 },
{ shopid: 66, collection_name: "Pathani Yellow Suit", collection_image: "collection61.jpg", price: 50, oldprice: 80 },
{ shopid: 67, collection_name: "Green Cargo Jacket", collection_image: "collection57.jpg", price: 40, oldprice: 60 },
{ shopid: 68, collection_name: "Blue Velvet Suit", collection_image: "collection53.jpg", price: 80, oldprice: 100 }
];


var pers = "";
data.forEach(function (elem) {
    pers += ` 
    <div class="project item col-md-6 col-xl-4">
        <figure class="rounded mb-6">
            <div class="image-container">
                <img id="he" src="./image/${elem.collection_image}" srcset="./image/${elem.collection_image} 2x" alt="" />
            </div>
            <a class="item-like" href="#" data-bs-toggle="white-tooltip" title="Add to wishlist"><i class="uil uil-heart"></i></a>
            <a class="item-view" href="#" data-bs-toggle="white-tooltip" title="Quick view"><i class="uil uil-eye"></i></a>
            <a href="#" class="item-cart"><i class="uil uil-shopping-bag"></i> Add to Cart</a>
           
        </figure>
        <div class="post-header">
            <div class="d-flex flex-row align-items-center justify-content-between mb-2">
           
                <span class="ratings five"></span>
            </div>
            <h2 class="post-title h3 fs-22"><a href="productpage.php?catid3=${elem.shopid}" class="link-dark">${elem.collection_name}</a></h2>
            <p class="price"><del><span class="amount">₹${elem.oldprice}.00</span></del> <ins><span class="amount">₹${elem.price}.00</span></ins></p>
        </div>
    </div>`;
});
document.querySelector(".add").innerHTML = pers;
input.addEventListener("input", function () {
    var matching = data.filter(function (e) {
        return e.collection_name.toLowerCase().startsWith(input.value.toLowerCase());
    });
    var newuser = "";
    matching.forEach(function (elem) {
        newuser += ` <div class="project item col-md-6 col-xl-4">
        <figure class="rounded mb-6">
            <div class="image-container">
                <img id="he" src="./image/${elem.collection_image}" srcset="./image/${elem.collection_image} 2x" alt="" />
            </div>
            <a class="item-like" href="#" data-bs-toggle="white-tooltip" title="Add to wishlist"><i class="uil uil-heart"></i></a>
            <a class="item-view" href="#" data-bs-toggle="white-tooltip" title="Quick view"><i class="uil uil-eye"></i></a>
            <a href="#" class="item-cart"><i class="uil uil-shopping-bag"></i> Add to Cart</a>
           
        </figure>
        <div class="post-header">
            <div class="d-flex flex-row align-items-center justify-content-between mb-2">
                <div class="post-category text-ash mb-0">Shoes</div>
                <span class="ratings five"></span>
            </div> 
            <h2 class="post-title h3 fs-22"><a href="productpage.php?catid3=${elem.shopid}" class="link-dark">${elem.collection_name}</a></h2>
            <p class="price"><del><span class="amount">₹${elem.oldprice}.00</span></del> <ins><span class="amount">₹${elem.price}.00</span></ins></p>
        </div>
    </div>`;
    });
    document.querySelector(".add").innerHTML = newuser;
});
let cartcount=document.querySelector("#counts")
let newcart=document.querySelector("#newcart")
let count4=0;
newcart.addEventListener("click",function(){
  count++;
  cartcount.textContent=count
})
var a = document.getElementById("review");
var t = document.getElementById("wreview");

a.addEventListener("click", function () {
  b.classList.toggle("invisible");
});
/////////
document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".item");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");

    function showItem(index) {
      items.forEach((item, idx) => {
        item.classList.toggle("active", idx === index);
        dots[idx].classList.toggle("active", idx === index);
      });
    }

    prevBtn.addEventListener("click", () => {
      let currentIndex = [...items].findIndex(item => item.classList.contains("active"));
      let newIndex = (currentIndex - 1 + items.length) % items.length;
      showItem(newIndex);
    });

    nextBtn.addEventListener("click", () => {
      let currentIndex = [...items].findIndex(item => item.classList.contains("active"));
      let newIndex = (currentIndex + 1) % items.length;
      showItem(newIndex);
    });

    dots.forEach(dot => {
      dot.addEventListener("click", () => {
        let index = parseInt(dot.dataset.index);
        showItem(index);
      });
    });
  });

    const productContainers = [...document.querySelectorAll('.product-container')];
    const nxtBtn = [...document.querySelectorAll('.nxt-btn')];
    const preBtn = [...document.querySelectorAll('.pre-btn')];

    productContainers.forEach((item, i) => {
      let containerDimensions = item.getBoundingClientRect();
      let containerWidth = containerDimensions.width;

      nxtBtn[i].addEventListener('click', () => {
        item.scrollLeft += containerWidth;
      })

      preBtn[i].addEventListener('click', () => {
        item.scrollLeft -= containerWidth;
      })
    })
    document.addEventListener("DOMContentLoaded", function () {
        const items = document.querySelectorAll(".item");
        const dots = document.querySelectorAll(".dot");
    
        function showItem(index) {
          items.forEach((item, idx) => {
            item.classList.toggle("active", idx === index);
            dots[idx].classList.toggle("active", idx === index);
          });
        }
    
        dots.forEach(dot => {
          dot.addEventListener("click", () => {
            let index = parseInt(dot.dataset.index);
            showItem(index);
          });
        });
      });

