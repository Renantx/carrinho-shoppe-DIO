import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];

console.log("Welcome to your Shopee Cart!");

const item1 = createItem("hotwheels ferrari", 20.99, 1);
const item2 = createItem("hotwheels lamborghini", 39.99, 3);

cartService.addItem(myCart, item1);
cartService.addItem(myCart, item2);

// Demonstra merge: adicionar o mesmo produto soma a quantidade
cartService.addItem(myCart, createItem("hotwheels ferrari", 20.99, 2));

// Remove 1 unidade da lamborghini (3 -> 2) e valida subtotal atualizado
cartService.removeItem(myCart, item2);

cartService.displayCart(myCart);
console.log(`Itens no carrinho: ${cartService.getItemCount(myCart)}`);
cartService.calculateTotal(myCart);
