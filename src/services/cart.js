// CASOS DE USO DO CARRINHO

function formatCurrency(value) {
  return `R$ ${value.toFixed(2)}`;
}

// Adiciona item; se já existir (mesmo name), incrementa a quantidade
function addItem(userCart, item) {
  const existing = userCart.find((cartItem) => cartItem.name === item.name);

  if (existing) {
    existing.quantity += item.quantity;
    return;
  }

  userCart.push(item);
}

// Calcula o total sem efeito colateral de exibição
function getTotal(userCart) {
  return userCart.reduce((total, item) => total + item.subtotal(), 0);
}

// Exibe o total no console
function calculateTotal(userCart) {
  const result = getTotal(userCart);
  console.log("\nShopee Cart TOTAL IS:");
  console.log(`Total: ${formatCurrency(result)}`);
  return result;
}

// Remove o item pelo nome (primeira ocorrência)
function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);

  if (index === -1) {
    console.log("item não encontrado");
    return false;
  }

  userCart.splice(index, 1);
  return true;
}

// Diminui uma unidade; se chegar a 0, remove a linha
function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  if (indexFound === -1) {
    console.log("item não encontrado");
    return false;
  }

  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return true;
  }

  userCart.splice(indexFound, 1);
  return true;
}

// Lista todos os itens do carrinho
function displayCart(userCart) {
  console.log("\nShopee cart list:");

  if (userCart.length === 0) {
    console.log("Carrinho vazio");
    return;
  }

  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - ${formatCurrency(item.price)} | ${
        item.quantity
      }x | Subtotal = ${formatCurrency(item.subtotal())}`
    );
  });
}

function clearCart(userCart) {
  userCart.length = 0;
}

function getItemCount(userCart) {
  return userCart.reduce((count, item) => count + item.quantity, 0);
}

export {
  addItem,
  calculateTotal,
  getTotal,
  deleteItem,
  removeItem,
  displayCart,
  clearCart,
  getItemCount,
  formatCurrency,
};
