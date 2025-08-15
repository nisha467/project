document.addEventListener("DOMContentLoaded", () => {
  // ===================== NAVBAR ACTIVE LINK =====================
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

  // ===================== CART LOGIC =====================
  const cartCountElement = document.getElementById("cart-count");
  const cartSection = document.getElementById("cart");
  const cartItems = [];

  function updateCartCount() {
    const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    cartCountElement.textContent = totalQuantity;
  }

  function renderCart() {
    cartSection.innerHTML = `<h2>Your Cart</h2>`;

    if (cartItems.length === 0) {
      const p = document.createElement("p");
      p.textContent = "Your cart is empty.";
      cartSection.appendChild(p);
      return;
    }

    const cartContainer = document.createElement("div");
    cartContainer.style.display = "flex";
    cartContainer.style.flexWrap = "wrap";
    cartContainer.style.justifyContent = "center";
    cartContainer.style.gap = "20px";
    cartContainer.style.marginTop = "20px";

    let totalPrice = 0;

    cartItems.forEach((item, index) => {
      const cartItemCard = document.createElement("div");
      cartItemCard.style.border = "1px solid #ccc";
      cartItemCard.style.borderRadius = "10px";
      cartItemCard.style.width = "220px";
      cartItemCard.style.padding = "10px";
      cartItemCard.style.textAlign = "center";
      cartItemCard.style.backgroundColor = "#fff";
      cartItemCard.style.position = "relative";

      const img = document.createElement("img");
      img.src = item.img;
      img.alt = item.name;
      img.style.width = "100%";
      img.style.height = "120px";
      img.style.objectFit = "contain";
      img.style.borderRadius = "5px";

      const name = document.createElement("h4");
      name.textContent = item.name;
      name.style.margin = "10px 0 5px";

      const priceNum = Number(item.price.replace(/[₹,]/g, ""));
      totalPrice += priceNum * item.quantity;

      const price = document.createElement("p");
      price.textContent = `₹${priceNum.toLocaleString()} x ${item.quantity}`;
      price.style.color = "#007bff";
      price.style.fontWeight = "bold";

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.className = "remove-btn";
      removeBtn.addEventListener("click", () => {
        if (item.quantity > 1) item.quantity -= 1;
        else cartItems.splice(index, 1);
        updateCartCount();
        renderCart();
      });

      cartItemCard.append(img, name, price, removeBtn);
      cartContainer.appendChild(cartItemCard);
    });

    const totalPriceEl = document.createElement("h3");
    totalPriceEl.textContent = `Total: ₹${totalPrice.toLocaleString()}`;
    totalPriceEl.style.marginTop = "30px";
    totalPriceEl.style.color = "#28a745";

    const continueBtn = document.createElement("button");
    continueBtn.textContent = "Proceed to Buy";
    continueBtn.style.marginTop = "20px";
    continueBtn.style.padding = "10px 20px";
    continueBtn.style.backgroundColor = "#007bff";
    continueBtn.style.color = "white";
    continueBtn.style.border = "none";
    continueBtn.style.borderRadius = "25px";
    continueBtn.style.fontWeight = "700";
    continueBtn.style.cursor = "pointer";

    continueBtn.addEventListener("mouseenter", () => continueBtn.style.backgroundColor = "#0056b3");
    continueBtn.addEventListener("mouseleave", () => continueBtn.style.backgroundColor = "#007bff");
    continueBtn.addEventListener("click", showPaymentForm);

    cartSection.append(cartContainer, totalPriceEl, continueBtn);
  }

  // ===================== PAYMENT MODAL =====================
  function showPaymentForm() {
    const modalOverlay = document.createElement("div");
    modalOverlay.style = `
      position: fixed;
      top:0; left:0;
      width:100vw; height:100vh;
      background: rgba(0,0,0,0.5);
      display:flex; justify-content:center; align-items:center;
      z-index:10000;
    `;

    const formContainer = document.createElement("div");
    formContainer.style = `
      background:#fff; padding:30px; border-radius:10px;
      width:320px; box-shadow:0 0 15px rgba(0,0,0,0.3);
      position:relative;
    `;

    const closeModalBtn = document.createElement("button");
    closeModalBtn.textContent = "×";
    closeModalBtn.style = `
      position:absolute; top:10px; right:15px;
      font-size:24px; background:none; border:none; cursor:pointer; font-weight:700;
    `;
    closeModalBtn.addEventListener("click", () => document.body.removeChild(modalOverlay));

    const title = document.createElement("h3");
    title.textContent = "Payment Details";
    title.style = "text-align:center; margin-bottom:20px; color:#007bff";

    const paymentForm = document.createElement("form");
    paymentForm.id = "payment-form";

    const paymentSelect = document.createElement("select");
    paymentSelect.required = true;
    paymentSelect.innerHTML = `
      <option value="">Select Payment Method</option>
      <option value="Cash on Delivery">Cash on Delivery</option>
      <option value="PhonePe">PhonePe</option>
    `;
    paymentSelect.style = "width:100%; padding:8px; margin-bottom:15px; border-radius:5px; border:1px solid #ccc";

    const nameInput = document.createElement("input");
    nameInput.type = "text"; nameInput.required = true; nameInput.placeholder = "Name";
    nameInput.style = "width:100%; padding:8px; margin-bottom:15px; border-radius:5px; border:1px solid #ccc";

    const phoneInput = document.createElement("input");
    phoneInput.type = "tel"; phoneInput.required = true; phoneInput.pattern="[0-9]{10}"; phoneInput.placeholder="10 digit mobile number";
    phoneInput.style = "width:100%; padding:8px; margin-bottom:15px; border-radius:5px; border:1px solid #ccc";

    const addressInput = document.createElement("textarea");
    addressInput.rows = 3; addressInput.required = true; addressInput.placeholder="Address";
    addressInput.style = "width:100%; padding:8px; margin-bottom:15px; border-radius:5px; border:1px solid #ccc; resize:vertical";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit"; submitBtn.textContent = "Submit Payment";
    submitBtn.style = "width:100%; padding:10px; background:#007bff; color:#fff; font-weight:700; border:none; border-radius:25px; cursor:pointer";
    submitBtn.addEventListener("mouseenter", () => submitBtn.style.backgroundColor="#0056b3");
    submitBtn.addEventListener("mouseleave", () => submitBtn.style.backgroundColor="#007bff");

    paymentForm.append(paymentSelect, nameInput, phoneInput, addressInput, submitBtn);

    paymentForm.addEventListener("submit", (e) => {
      e.preventDefault();

      formContainer.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto; fill:#28a745;" width="80" height="80" viewBox="0 0 24 24"><path d="M20.285 6.708l-11.034 11.58-5.535-5.55 1.419-1.414 4.122 4.122 9.615-10.125z"/></svg>
        <h3 style="text-align:center; color:#28a745;">Order Successful!</h3>
        <p style="text-align:center; font-weight:600;">Thank you for your purchase. We will reach out to you soon.</p>
        <button style="display:block; margin:20px auto 0; padding:10px 25px; border:none; border-radius:25px; background-color:#007bff; color:white; font-weight:700; cursor:pointer;" id="closeSuccess">Close</button>
      `;
      const closeBtn = formContainer.querySelector("#closeSuccess");
      closeBtn.addEventListener("click", () => {
        document.body.removeChild(modalOverlay);
        cartItems.length = 0;
        updateCartCount();
        renderCart();
      });
    });

    formContainer.append(closeModalBtn, title, paymentForm);
    modalOverlay.appendChild(formContainer);
    document.body.appendChild(modalOverlay);
  }

  // ===================== ADD TO CART / BUY NOW =====================
  document.body.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-to-cart")) {
      const productCard = e.target.closest(".product-card");
      const productName = productCard.querySelector("h3").textContent;
      const productPrice = productCard.querySelector(".price").textContent;
      const productImg = productCard.querySelector("img").src;

      const existingItem = cartItems.find(item => item.name === productName);
      if (existingItem) existingItem.quantity += 1;
      else cartItems.push({ name: productName, price: productPrice, img: productImg, quantity: 1 });

      updateCartCount();
      renderCart();

      e.target.textContent = "Added!";
      e.target.disabled = true;
      setTimeout(() => { e.target.textContent = "Add to Cart"; e.target.disabled = false; }, 1000);
    }

    if (e.target.classList.contains("buy-now")) {
      const productCard = e.target.closest(".product-card");
      const productName = productCard.querySelector("h3").textContent;
      const productPrice = productCard.querySelector(".price").textContent;
      const productImg = productCard.querySelector("img").src;

      cartItems.length = 0;
      cartItems.push({ name: productName, price: productPrice, img: productImg, quantity: 1 });

      updateCartCount();
      renderCart();

      setTimeout(showPaymentForm, 300);
    }
  });

  updateCartCount();
  renderCart();

  // ===================== CAROUSEL SCROLL =====================
  const carousel = document.getElementById("product-carousel");
  const leftBtn = document.getElementById("left-btn");
  const rightBtn = document.getElementById("right-btn");
  if (carousel && leftBtn && rightBtn) {
    leftBtn.addEventListener("click", () => carousel.scrollBy({ left: -270, behavior: "smooth" }));
    rightBtn.addEventListener("click", () => carousel.scrollBy({ left: 270, behavior: "smooth" }));
  }

  // ===================== CONTACT FORM TO GOOGLE SHEET =====================
  document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const statusMsg = document.getElementById("form-status");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Prepare form data
    const formData = new FormData(contactForm);

    // Send data to Google Apps Script
    fetch("https://script.google.com/macros/s/AKfycbyfvBKyLflx1sUVgH4DfLMNnGLwIE_kZ5hEeznUChqknfZlkSid_CNGvJQjDwI5B2Gb/exec", { // Replace with your Web App URL
      method: "POST",
      body: formData
    })
    .then(res => res.text())
    .then(data => {
      statusMsg.textContent = "Message sent successfully!";
      statusMsg.style.color = "green";
      contactForm.reset();
    })
    .catch(err => {
      statusMsg.textContent = "Error sending message!";
      statusMsg.style.color = "red";
      console.error(err);
    });
  });
});



  // ===================== IMAGE SLIDESHOW =====================
  const imageStrip = document.querySelector(".image-strip");
  if (imageStrip) {
    const images = imageStrip.querySelectorAll("img");
    let currentIndex = 0;
    setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      imageStrip.style.transform = `translateX(-${currentIndex * 100}vw)`;
      imageStrip.style.transition = "transform 0.5s ease";
    }, 5000);
  }
});
