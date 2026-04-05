let menu = [

{name:"French Fries", price:120, category:"Starters", img:"https://images.unsplash.com/photo-1625944525903-c4d0f8d6f6c2"},
{name:"Chicken Wings", price:220, category:"Starters", img:"https://images.unsplash.com/photo-1604908177522-040f95f41e7d"},

{name:"Pizza", price:250, category:"Main", img:"https://images.unsplash.com/photo-1548365328-9f547fb0953d"},
{name:"Pasta", price:200, category:"Main", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"},

{name:"Chocolate Cake", price:160, category:"Dessert", img:"https://images.unsplash.com/photo-1551024506-0bccd828d307"},

{name:"Cold Coffee", price:120, category:"Drinks", img:"https://images.unsplash.com/photo-1551024601-bec78aea704b"}

];

let cart = [];
let total = 0;

function loadMenu(){

let menuDiv = document.getElementById("menuList");
menuDiv.innerHTML = "";

let categories = ["Starters","Main","Dessert","Drinks"];

categories.forEach(cat => {

menuDiv.innerHTML += `<h2>${cat}</h2><div class="menu-container">`;

menu.forEach((item,index)=>{
if(item.category === cat){

menuDiv.innerHTML += `

<div class="item">
<img src="${item.img}">
<h4>${item.name}</h4>
<p>₹${item.price}</p>
<button onclick="addToCart(${index})">Add</button>
</div>
`;

}
});

menuDiv.innerHTML += `</div>`;

});
}

function addToCart(index){
cart.push(menu[index].name);
total += menu[index].price;

document.getElementById("cartItems").innerHTML = cart.join(", ");
document.getElementById("total").innerHTML = "Total: ₹"+total;
}

/* 🔥 FIXED ADMIN BUTTON */
function toggleAdmin(){
let admin = document.getElementById("admin");

if(admin.style.display === "" || admin.style.display === "none"){
admin.style.display = "block";
}else{
admin.style.display = "none";
}
}

/* LOGIN */
let isAdmin = false;

function login(){
let user = document.getElementById("adminUser").value;
let pass = document.getElementById("adminPass").value;

if(user === "admin" && pass === "1234"){
isAdmin = true;
document.getElementById("loginBox").style.display = "none";
document.getElementById("adminPanel").style.display = "block";
alert("Login Successful");
}else{
alert("Wrong credentials");
}
}

/* ADD ITEM */
function addMenuItem(){

if(!isAdmin){
alert("Login first");
return;
}

let name = document.getElementById("foodName").value;
let price = document.getElementById("foodPrice").value;
let img = document.getElementById("foodImage").value;
let category = prompt("Enter category: Starters / Main / Dessert / Drinks");

menu.push({
name:name,
price:parseInt(price),
category:category,
img:img
});

loadMenu();
}

window.onload = loadMenu;
