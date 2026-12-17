document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", links.classList.contains("open"));
    });
  }

  let cartCount = Number(localStorage.getItem("laptopCenterCart") || 0);
  const cartLabels = document.querySelectorAll(".cart-count");
  const updateCart = () => {
    cartLabels.forEach(label => label.textContent = cartCount);
    localStorage.setItem("laptopCenterCart", cartCount);
  };
  updateCart();

  document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
      const product = button.dataset.product || "Producto";
      cartCount++;
      updateCart();
      alert(product + " se agregó a tu carrito. ¡Gracias por elegir LAPTOP CENTER!");
    });
  });

  document.querySelectorAll(".quote-btn").forEach(button => {
    button.addEventListener("click", () => {
      const service = button.dataset.service || "el servicio";
      alert("Tu solicitud de " + service + " está lista. Completa el formulario de contacto para cotizar.");
      window.location.href = "contacto.html";
    });
  });

  const form = document.querySelector("#contactForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const name = document.querySelector("#nombre").value.trim();
      const notice = document.querySelector("#formNotice");
      notice.textContent = "¡Gracias, " + name + "! Tu solicitud fue registrada correctamente. Nos comunicaremos contigo pronto.";
      notice.className = "notice success";
      form.reset();
    });
  }

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
});
