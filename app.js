import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase,ref,push } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"



const appSettings={
  databaseURL:"https://add-to-cart-a8017-default-rtdb.firebaseio.com"
}

const app=initializeApp(appSettings);
const database=getDatabase(app)
const cartDb=ref(database,"CartDB")


const inputBox = document.querySelector(".add-box");
const addBtn = document.querySelector(".add-btn");
const itemsContainer = document.querySelector(".container");

let items=JSON.parse(localStorage.getItem('ItemArchive'))||[]


function handleClick(removeIndex) {
  
items = items.filter((item, index) => index !== removeIndex);


localStorage.setItem('ItemArchive',JSON.stringify(items))

renderItems()

  

}

window.handleClick=handleClick
function renderItems() {
  itemsContainer.innerHTML = items
    .map(
      (item, index) =>
        
        `<div onclick="handleClick(${index})" class="cart-item">${item}</div>`
    )
    .join("");
}



addBtn.addEventListener("click", () => {
  if (inputBox.value.trim()) {
    items.push(inputBox.value);
    push(cartDb,inputBox.value)
    inputBox.value = "";
    renderItems();
    localStorage.setItem('ItemArchive',JSON.stringify(items))
  }
});

 

renderItems()