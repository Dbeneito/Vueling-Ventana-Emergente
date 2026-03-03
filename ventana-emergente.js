(function () {

    setTimeout(function () {
  
      const popup = document.createElement("div");
      Object.assign(popup.style, {
        position: "fixed",
        top: "50%",
        right: "-500px",
        transform: "translateY(-50%)",
        width: "480px",
        background: "#efefef",
        borderRadius: "20px",
        padding: "40px 36px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
        zIndex: "9999",
        fontFamily: "Arial, Helvetica, sans-serif",
        transition: "right 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)",
        overflow: "hidden"
      });
  
      const yellowStripe = document.createElement("div");
      Object.assign(yellowStripe.style, {
        position: "absolute",
        left: "0",
        top: "0",
        width: "14px",
        height: "100%",
        backgroundColor: "#ffcc00",
        borderTopLeftRadius: "20px",
        borderBottomLeftRadius: "20px"
      });
  
      const closeBtn = document.createElement("span");
      closeBtn.innerHTML = "&times;";
      Object.assign(closeBtn.style, {
        position: "absolute",
        top: "18px",
        right: "22px",
        fontSize: "26px",
        cursor: "pointer",
        color: "#000"
      });
  
      closeBtn.addEventListener("click", function () {
        popup.style.right = "-500px";
        setTimeout(() => popup.remove(), 600);
      });
  
      const title = document.createElement("h2");
      title.innerHTML = "BUSCANDO OFERTAS PARA VOLAR?";
      Object.assign(title.style, {
        fontSize: "20px",
        fontWeight: "800",
        marginBottom: "20px",
        color: "#111",
        letterSpacing: "0.5px"
      });
  
      const text = document.createElement("p");
      text.innerHTML = "<strong>Suscribete a nuestra newsletter</strong> y solo tendras que esperar a que lleguen a tu bandeja de entrada.";
      Object.assign(text.style, {
        fontSize: "18px",
        lineHeight: "1.5",
        color: "#333",
        marginBottom: "30px"
      });
  
      const input = document.createElement("input");
      input.type = "email";
      input.placeholder = "Tu email";
      Object.assign(input.style, {
        width: "100%",
        padding: "14px",
        borderRadius: "10px",
        border: "1px solid #ccc",
        marginBottom: "20px",
        fontSize: "16px",
        boxSizing: "border-box"
      });
  
      const cta = document.createElement("a");
      cta.href = "https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela";
      cta.target = "_blank";
      cta.textContent = "APUNTARME";
      Object.assign(cta.style, {
        display: "block",
        width: "100%",
        textAlign: "center",
        backgroundColor: "#ffea00",
        color: "#000",
        padding: "18px",
        borderRadius: "50px",
        fontWeight: "800",
        fontSize: "18px",
        textDecoration: "none",
        transition: "transform 0.2s ease, box-shadow 0.2s ease"
      });
  
      cta.addEventListener("mouseenter", function () {
        cta.style.transform = "scale(1.03)";
        cta.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
      });
  
      cta.addEventListener("mouseleave", function () {
        cta.style.transform = "scale(1)";
        cta.style.boxShadow = "none";
      });
  
      popup.appendChild(yellowStripe);
      popup.appendChild(closeBtn);
      popup.appendChild(title);
      popup.appendChild(text);
      popup.appendChild(input);
      popup.appendChild(cta);
      document.body.appendChild(popup);

      setTimeout(function () {
        popup.style.right = "40px";
      }, 100);
  
    }, 3000);
  
  })();  