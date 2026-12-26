const menuData = [
  {
    id: 1,
    name: "A 餐：經典牛肉麵套餐",
    category: "combo",
    price: 210,
    desc: "紅燒牛肉麵 + 蒜炒花椰菜 + 古早味紅茶",
    image: "https://placehold.co/400x250/e67e22/ffffff?text=Combo+A"
  },
  {
    id: 2,
    name: "B 餐：香煎雞腿排套餐",
    category: "combo",
    price: 195,
    desc: "香煎雞腿排飯 + 黃金脆薯 + 無糖冷泡綠茶",
    image: "https://placehold.co/400x250/d35400/ffffff?text=Combo+B"
  },
  {
    id: 3,
    name: "紅燒牛肉麵",
    category: "main",
    price: 165,
    desc: "慢火燉煮牛腱肉搭配濃郁紅燒湯頭",
    image: "https://placehold.co/400x250/2c3e50/ffffff?text=Beef+Noodle"
  },
  {
    id: 4,
    name: "清燉排骨飯",
    category: "main",
    price: 130,
    desc: "軟嫩燉排骨配季節時蔬與白飯",
    image: "https://placehold.co/400x250/34495e/ffffff?text=Pork+Rib+Rice"
  },
  {
    id: 5,
    name: "蒜炒花椰菜",
    category: "side",
    price: 65,
    desc: "新鮮青花菜大火快炒蒜香十足",
    image: "https://placehold.co/400x250/27ae60/ffffff?text=Broccoli"
  },
  {
    id: 6,
    name: "滷味拼盤",
    category: "side",
    price: 85,
    desc: "豆干、海帶、滷蛋經典組合",
    image: "https://placehold.co/400x250/8e44ad/ffffff?text=Braised+Platter"
  },
  {
    id: 7,
    name: "古早味紅茶",
    category: "drink",
    price: 35,
    desc: "微糖順口，清涼解膩",
    image: "https://placehold.co/400x250/c0392b/ffffff?text=Black+Tea"
  },
  {
    id: 8,
    name: "無糖冷泡綠茶",
    category: "drink",
    price: 40,
    desc: "低溫萃取茶香回甘",
    image: "https://placehold.co/400x250/16a085/ffffff?text=Green+Tea"
  }
];

let cart = {};
let currentCategory = "all";

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = currentCategory === "all"
    ? menuData
    : menuData.filter(item => item.category === currentCategory);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="menu-img">
      <div class="menu-body">
        <div>
          <h3>${item.name}</h3>
          <p class="desc">${item.desc}</p>
        </div>
        <div class="menu-footer">
          <span class="price">NT$ ${item.price}</span>
          <button class="add-btn" onclick="addToCart(${item.id})">加入</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterMenu(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");
  renderMenu();
}

function addToCart(id) {
  if (!cart[id]) {
    const item = menuData.find(m => m.id === id);
    cart[id] = { ...item, qty: 1 };
  } else {
    cart[id].qty += 1;
  }
  renderCart();
}

function updateQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) {
    delete cart[id];
  }
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("totalPrice");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const items = Object.values(cart);
  if (items.length === 0) {
    container.innerHTML = '<div class="empty-msg">尚未選擇任何餐點</div>';
    totalEl.textContent = "NT$ 0";
    checkoutBtn.disabled = true;
    return;
  }

  container.innerHTML = "";
  let total = 0;

  items.forEach(item => {
    total += item.price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <div>${item.name}</div>
        <div class="cart-item-price">NT$ ${item.price} x ${item.qty}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    `;
    container.appendChild(row);
  });

  totalEl.textContent = "NT$ " + total;
  checkoutBtn.disabled = false;
}

function submitOrder() {
  const table = document.getElementById("tableNumber").value.trim();
  const note = document.getElementById("orderNote").value.trim();

  if (!table) {
    alert("請填寫桌號或外帶編號");
    return;
  }

  const items = Object.values(cart);
  const summary = items.map(i => `${i.name} x ${i.qty}`).join("\n");
  const total = document.getElementById("totalPrice").textContent;

  alert(
    "訂單已送出！\n\n" +
    "桌號 / 方式：" + table + "\n" +
    "餐點內容：\n" + summary + "\n" +
    "備註：" + (note || "無") + "\n" +
    "總金額：" + total
  );

  cart = {};
  document.getElementById("tableNumber").value = "";
  document.getElementById("orderNote").value = "";
  renderCart();
}

renderMenu();