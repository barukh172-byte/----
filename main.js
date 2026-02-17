const systemSettings = {
  failProbability: 0.2,
  currentBalance: 0,
};

const menu = [
  {
    id: 1,
    name: "Classic Margherita",
    price: 55,
    inStock: true,
    prepTime: 4000,
  },
  { id: 2, name: "Burger", price: 65, inStock: true, prepTime: 7000 },
  {
    id: 3,
    name: "Pesto Pasta",
    price: 52,
    inStock: false,
    prepTime: 5000,
  },
  {
    id: 4,
    name: "Greek Salad",
    price: 45,
    inStock: true,
    prepTime: 2000,
  },
];

const balanceEl = document.getElementById("revenueSum");
balanceEl.innerText = systemSettings.currentBalance;

function orderItem(price) {
  systemSettings.currentBalance += price;
  balanceEl.innerText = systemSettings.currentBalance;
}

const container = document.getElementById("menuContainer");

for (let i = 0; i < menu.length; i++) {
  const boxdiv = document.createElement("div");
  boxdiv.classList.add("MyBox");
  const p = document.createElement("p");
  p.classList.add("BoxName");
  p.innerText = menu[i].name;
  const button = document.createElement("button");
  button.classList.add("BoxButton");
  button.innerText = "order (" + menu[i].price + " USD)";
  button.addEventListener("click", () => orderItem(menu[i].price));
  boxdiv.append(p, button);
  if (!menu[i].inStock) {
    boxdiv.classList.add("out-of-order");
    button.setAttribute("disabled", true);
  }
  container.appendChild(boxdiv);
}
