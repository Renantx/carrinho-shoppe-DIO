import { describe, it } from "node:test";
import assert from "node:assert/strict";
import createItem from "../src/services/item.js";
import {
  addItem,
  removeItem,
  deleteItem,
  getTotal,
  clearCart,
  getItemCount,
} from "../src/services/cart.js";

describe("createItem", () => {
  it("cria item com subtotal correto", () => {
    const item = createItem("produto", 10, 3);
    assert.equal(item.subtotal(), 30);
  });

  it("atualiza subtotal após mudar quantity", () => {
    const item = createItem("produto", 10, 3);
    item.quantity = 2;
    assert.equal(item.subtotal(), 20);
  });

  it("rejeita preço inválido", () => {
    assert.throws(() => createItem("produto", -1, 1), /Preço/);
  });

  it("rejeita quantidade inválida", () => {
    assert.throws(() => createItem("produto", 10, 0), /Quantidade/);
  });
});

describe("cart", () => {
  it("adiciona item novo", () => {
    const cart = [];
    addItem(cart, createItem("a", 5, 1));
    assert.equal(cart.length, 1);
  });

  it("faz merge quando o mesmo name já existe", () => {
    const cart = [];
    addItem(cart, createItem("a", 5, 1));
    addItem(cart, createItem("a", 5, 2));
    assert.equal(cart.length, 1);
    assert.equal(cart[0].quantity, 3);
  });

  it("removeItem diminui quantidade e atualiza subtotal", () => {
    const cart = [];
    const item = createItem("a", 10, 3);
    addItem(cart, item);
    removeItem(cart, item);
    assert.equal(cart[0].quantity, 2);
    assert.equal(cart[0].subtotal(), 20);
    assert.equal(getTotal(cart), 20);
  });

  it("removeItem remove a linha quando quantity chega a 1", () => {
    const cart = [];
    const item = createItem("a", 10, 1);
    addItem(cart, item);
    removeItem(cart, item);
    assert.equal(cart.length, 0);
  });

  it("deleteItem remove pelo nome", () => {
    const cart = [];
    addItem(cart, createItem("a", 10, 2));
    addItem(cart, createItem("b", 5, 1));
    deleteItem(cart, "a");
    assert.equal(cart.length, 1);
    assert.equal(cart[0].name, "b");
  });

  it("clearCart e getItemCount", () => {
    const cart = [];
    addItem(cart, createItem("a", 10, 2));
    addItem(cart, createItem("b", 5, 3));
    assert.equal(getItemCount(cart), 5);
    clearCart(cart);
    assert.equal(cart.length, 0);
    assert.equal(getItemCount(cart), 0);
  });
});
