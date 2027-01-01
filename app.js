import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase,ref } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"



const appSettings={
  databaseURL:"https://add-to-cart-a8017-default-rtdb.firebaseio.com/"
}

const app=initializeApp(appSettings)
const database=getDatabase(app)

console.log(app)


const inputBox = document.querySelector(".add-box");
const addBtn = document.querySelector(".add-btn");
const itemsContainer = document.querySelector(".container");

let items=JSON.parse(localStorage.getItem('ItemArchive'))||[]




function renderItems() {
  itemsContainer.innerHTML = items
    .map(
      (item, index) =>
        
        `<div onclick="handleClick(${index})" class="cart-item">${item}</div>`
    )
    .join("");
}

function handleClick(removeIndex) {
  
items = items.filter((item, index) => index !== removeIndex);

localStorage.setItem('ItemArchive',JSON.stringify(items))

renderItems()

  

}

addBtn.addEventListener("click", () => {
  if (inputBox.value.trim()) {
    items.push(inputBox.value);
    inputBox.value = "";
    renderItems();
    localStorage.setItem('ItemArchive',JSON.stringify(items))
  }
});

 

renderItems()