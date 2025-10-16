document.addEventListener("DOMContentLoaded", () => {
  const benefits = [
    {
      icon: "🚀",
      title: "Envío rápido",
      text: "Recibe tus productos en tiempo récord.",
    },
    {
      icon: "💎",
      title: "Calidad garantizada",
      text: "Solo seleccionamos productos con estándares calidad.",
    },
    {
      icon: "🤖",
      title: "Atención 24/7",
      text: "Nuestro equipo están siempre listos para ayudarte.",
    },
  ];

  const container = document.getElementById("benefits-container");

  benefits.forEach(benefit => {
    const card = document.createElement("div");
    card.classList.add("benefit-card");

    card.innerHTML = `
      <div class="benefit-icon">${benefit.icon}</div>
      <h3 class="benefit-title">${benefit.title}</h3>
      <p class="benefit-text">${benefit.text}</p>
    `;

    container.appendChild(card);
  });
});
