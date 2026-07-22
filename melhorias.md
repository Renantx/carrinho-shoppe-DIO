# Melhorias aplicadas

Documento das alterações feitas no projeto **06-shopee-cart** com base na análise da lógica do carrinho.

## Como rodar

```bash
npm start   # demo no terminal
npm test    # testes unitários (Node Test Runner)
```

---

## 1. Bug crítico: subtotal desatualizado

**Antes:** `subtotal` usava `quantity` capturado por closure na criação do item. Ao diminuir a quantidade com `removeItem`, o subtotal continuava com o valor antigo.

**Depois:** `subtotal` usa `this.price * this.quantity`, refletindo alterações no objeto.

Arquivo: `src/services/item.js`

---

## 2. Merge ao adicionar item

**Antes:** `addItem` sempre fazia `push`, gerando linhas duplicadas do mesmo produto.

**Depois:** se já existir um item com o mesmo `name`, a quantidade é somada.

Arquivo: `src/services/cart.js`

---

## 3. Remoção de `async`/`await` desnecessários

Não havia I/O real. As funções passaram a ser síncronas, simplificando a API e a demo em `src/index.js`.

---

## 4. Naming e código morto

| Antes | Depois |
|-------|--------|
| `displaycart` | `displayCart` |
| `myWhishList` (não usada) | removida da demo |

---

## 5. Separação cálculo × exibição

- `getTotal(userCart)` — retorna o número do total
- `calculateTotal(userCart)` — exibe no console e retorna o total

Isso facilita testes e reuso sem depender de `console.log`.

---

## 6. Novas operações do carrinho

- `clearCart(userCart)` — esvazia o carrinho
- `getItemCount(userCart)` — soma as unidades de todos os itens
- `formatCurrency(value)` — formata valores como `R$ X.XX`
- Mensagem de carrinho vazio em `displayCart`

---

## 7. Validação de entrada

`createItem` passa a validar:

- nome (string não vazia)
- preço (número > 0)
- quantidade (inteiro > 0)

Erros lançam `Error` com mensagem clara.

---

## 8. DX do projeto

Em `package.json`:

- `"main": "src/index.js"` (antes apontava para `index.js` inexistente na raiz)
- `"start": "node src/index.js"`
- `"test": "node --test"`

Também foi adicionado `.gitignore` básico.

---

## 9. Testes unitários

Arquivo: `test/cart.test.js`

Cobertura principal:

- criação de item e atualização de subtotal após mudar `quantity`
- validação de preço/quantidade inválidos
- add com merge
- remove (diminui qty e remove linha)
- delete por nome
- `clearCart` e `getItemCount`

---

## 10. Demo atualizada (`src/index.js`)

A demo agora mostra:

1. Adição de dois produtos
2. Merge ao adicionar de novo a Ferrari (+2 unidades)
3. Remoção de 1 unidade da Lamborghini (subtotal atualizado)
4. Listagem, contagem de itens e total formatado

---

## Observações

- `documentação.md` (referência de classes CSS) permanece no repositório, mas **não** faz parte da lógica do carrinho.
- Melhorias opcionais futuras: wishlist real, cupom/frete, persistência, CLI interativa ou UI.
