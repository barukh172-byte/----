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

function orderItem(menuItem) {
  console.log(menuItem);
  const boxOrderEl = document.getElementById("box-order");
  const cookingServeDiv = document.createElement("div");
  cookingServeDiv.classList.add("cookingServe", "pending");
  let timerid = "timerid" + Math.random();
  cookingServeDiv.innerHTML = `
    <div class="cookingServeTitle">${menuItem.name}</div>
    <div class="cookingServeTimer">
      remaining: <span class="cookingServeTimerNumber" id="${timerid}">${menuItem.prepTime / 1000}</span>s
    </div>
    <div class="cookingServeStatus">
      status: <span class = "statusText">in progress</span>
    </div>
    `;

  boxOrderEl.appendChild(cookingServeDiv);

  const cookingServeTimerEl =
    cookingServeDiv.querySelector(".cookingServeTimer");
  const statusTextEl = cookingServeDiv.querySelector(".statusText");
  const timeridEl = document.getElementById(timerid);
  let prepTime = menuItem.prepTime / 1000;
  const intervalid = setInterval(() => {
    if (prepTime != 0) {
      prepTime = prepTime - 1;
      timeridEl.innerText = prepTime;
    } else {
      clearInterval(intervalid);
      if (systemSettings.failProbability < Math.random()) {
        cookingServeDiv.classList.remove("pending");
        cookingServeDiv.classList.add("success");
        systemSettings.currentBalance += menuItem.price;
        balanceEl.innerText = systemSettings.currentBalance;
        statusTextEl.innerText = `completed (+${menuItem.price} usd)`;
      } else {
        cookingServeDiv.classList.remove("pending");
        cookingServeDiv.classList.add("failure");
        statusTextEl.innerText = ` faild    `;
      }
      cookingServeTimerEl.style.display = "none";

      setTimeout(() => {
        cookingServeDiv.remove();
      }, 3000);
    }
  }, 1000);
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
  button.addEventListener("click", () => orderItem(menu[i]));
  boxdiv.append(p, button);
  if (!menu[i].inStock) {
    boxdiv.classList.add("out-of-order");
    button.setAttribute("disabled", true);
  }
  container.appendChild(boxdiv);
}
