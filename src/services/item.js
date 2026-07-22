// CASOS DE USO DOS ITENS

function createItem(name, price, quantity) {
  if (typeof name !== "string" || name.trim() === "") {
    throw new Error("Nome do item inválido");
  }

  if (typeof price !== "number" || Number.isNaN(price) || price <= 0) {
    throw new Error("Preço do item inválido");
  }

  if (
    typeof quantity !== "number" ||
    !Number.isInteger(quantity) ||
    quantity <= 0
  ) {
    throw new Error("Quantidade do item inválida");
  }

  return {
    name: name.trim(),
    price,
    quantity,
    // Usa this para refletir alterações futuras em quantity/price
    subtotal() {
      return this.price * this.quantity;
    },
  };
}

export default createItem;
