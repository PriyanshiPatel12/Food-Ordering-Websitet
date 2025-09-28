const menuItems = [
  { name: "Margherita Pizza", price: 499, img: "https://tse4.mm.bing.net/th/id/OIP.rzEJsE2bmMijZS-j5rL8nwHaFj?pid=ImgDet&w=173&h=129&c=7&dpr=1.5&o=7&rm=3" },
  { name: "Chicken Biryani", price: 320, img: "https://th.bing.com/th/id/OIP.kivmD0Ici5ra5_PBap6rEQHaLG?w=125&h=187&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
  { name: "French Fries", price: 120, img: "https://sausagemaker.com/wp-content/uploads/Homemade-French-Fries_8.jpg" },
  { name: "Paneer Tikka", price: 280, img: "https://www.cookwithmanali.com/wp-content/uploads/2015/07/Restaurant-Style-Recipe-Paneer-Tikka-500x500.jpg" },
  { name: "Masala Dosa", price: 200, img: "https://www.efghfoods.com/wp-content/uploads/2020/11/Blog-2-min.jpg" },
  { name: "Idli Sambhar", price: 100, img: "https://thumbs.dreamstime.com/z/idli-sambhar-idli-sambhar-famous-south-indian-food-145012236.jpg" },
  { name: "Veg Spring Rolls", price: 180, img: "https://th.bing.com/th/id/R.e89beaa961b419accf3bf53587ef0625?rik=71qEaKObNNSivQ&riu=http%3a%2f%2fvegindianrecipe.com%2fwp-content%2fuploads%2f2012%2f10%2fspring-roll-large-e1351265849404.jpg&ehk=Y5FGLCwJh341gDSX7%2b32r7QqljImlFTpOoqyEfmP1b0%3d&risl=&pid=ImgRaw&r=0" },
  { name: "Chicken Momos", price: 220, img: "https://th.bing.com/th/id/R.95b235992c736b5579c6f05d21cad14f?rik=sErKUrK8Oakpkg&riu=http%3a%2f%2fwww.foodvedam.com%2fwp-content%2fuploads%2f2016%2f03%2fChicken-momos.jpg&ehk=tgVH8Qlcv2llySRUUWpruaq73oAgku59T1RB5DgeUPA%3d&risl=&pid=ImgRaw&r=0" },
  { name: "Fried Rice", price: 180, img: "https://tse3.mm.bing.net/th/id/OIP.ug7mcOMWDCGNYWMVONgcgwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Hakka Noodles", price: 200, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/hakka-noodles-recipe.jpg" },
  { name: "Grilled Sandwich", price: 140, img: "https://tse3.mm.bing.net/th/id/OIP.2L_gcCPXD3nI0aYpi8VjPAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Veg Thali", price: 350, img: "https://vanitascorner.com/wp-content/uploads/2020/10/Festive-veg-thali_VC.jpg" },
  { name: "Butter Chicken", price: 400, img: "https://th.bing.com/th/id/R.28acab99b35ca1073cefd5b9497ffe49?rik=NQvYD9PP6eAZrw&riu=http%3a%2f%2frasamalaysia.com%2fwp-content%2fuploads%2f2015%2f07%2fbutter-chicken2.jpg&ehk=Syu2cJurPsYjPbSR%2bXsMv5c9m6Og1piX0CbxUWTSaHs%3d&risl=&pid=ImgRaw&r=0" },
  { name: "Dal Makhani", price: 220, img: "https://tse2.mm.bing.net/th/id/OIP.cO1N7ff2Vp2wt98Yx39JcwHaLG?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Roti Basket", price: 100, img: "https://www.tandooriculture.com.sg/wp-content/uploads/2022/09/Roti-Basket.jpg" },
  { name: "Fish Curry", price: 450, img: "https://i0.wp.com/southindianrecipes.in/wp-content/uploads/2021/09/Fish-Curry-Recipe.jpg" },
  { name: "Mutton Rogan Josh", price: 500, img: "https://recipes.timesofindia.com/photo/53192600.cms?imgsize=130791" },
  { name: "Paneer Butter Masala", price: 280, img: "https://www.cookwithmanali.com/wp-content/uploads/2019/05/Paneer-Butter-Masala-Recipe.jpg" },
  { name: "Gulab Jamun", price: 120, img: "https://media.chefdehome.com/740/0/0/gulab-jamun/indian-gulab-jamun-chefdehome-1.jpg" },
  { name: "Rasgulla", price: 100, img: "https://tse1.mm.bing.net/th/id/OIP.ibmTOU1t-Zl1LKlZUOAewgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Ice Cream", price: 150, img: "https://thebigmansworld.com/wp-content/uploads/2024/05/strawberry-ice-cream-recipe2.jpg" },
  { name: "Chocolate Brownie", price: 180, img: "https://twocupsflour.com/wp-content/uploads/2019/06/web-brownies-189.jpg" },
  { name: "Cold Coffee", price: 120, img: "https://healthpointnutrijuice.com/wp-content/uploads/2023/10/cold-coffee-f-2.jpg" }
];

let cart = [];
let total = 0;

function loadMenu() {
  const container = document.getElementById('menu-container');
  menuItems.forEach((item, index) => {
    container.innerHTML += `
      <div class="menu-item">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(index) {
  cart.push(menuItems[index]);
  total += menuItems[index].price;
  displayCart();
}

function displayCart() {
  const cartList = document.getElementById('cart-list');
  cartList.innerHTML = '';
  cart.forEach((c, i) => {
    cartList.innerHTML += `<li>${c.name} - ₹${c.price} 
      <button onclick="removeItem(${i})">❌</button></li>`;
  });
  document.getElementById('total').innerText = `Total: ₹${total}`;
}

function removeItem(i) {
  total -= cart[i].price;
  cart.splice(i, 1);
  displayCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert(`✅ Login!!Your Order Address!! Total Bill: ₹${total}`);
    cart = [];
    total = 0;
    displayCart();
  }
}

window.onload = loadMenu;
