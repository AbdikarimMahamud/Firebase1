import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase,ref,push,onValue } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"



const appSettings={
  databaseURL:"https://add-to-cart-a8017-default-rtdb.firebaseio.com"
}

const app=initializeApp(appSettings);
const database=getDatabase(app)
const cartDb=ref(database,"CartDB")

let cartItems=[]

onValue(cartDb,(snapshot)=>{
  let cartItemsArchive=Object.values(snapshot.val())
  cartItems=[...cartItemsArchive]
  
 PageLoader()
})

function PageLoader(){
   if(cartItems.length){
    
    itemsContainer.innerHTML+=`
    ${cartItems.map(cartItem=>{
      return(
        `<div class='cart-item'>${cartItem}</div>`
      )
    }).join("")}
    `
   }

   else{
    itemsContainer.innerHTML=''
   }
}

const inputBox = document.querySelector(".add-box");
const addBtn = document.querySelector(".add-btn");
const itemsContainer = document.querySelector(".container");





function clearInput(){
   inputBox.value = "";
}

function displayCartItem(){
    itemsContainer.innerHTML+=`<div  class='cart-item'>${inputBox.value}</div>`
}





addBtn.addEventListener("click", () => {
  if (inputBox.value.trim()) {
     displayCartItem()
    push(cartDb,inputBox.value)
   clearInput()
  
   
  }
});

 
let men={
  first_man:'ahmed',
  second_man:'ahmedingo',
  third_man:'ahmedinha',

}

let arrayOfMen=Object.entries(men)
console.log(arrayOfMen[0][0])
