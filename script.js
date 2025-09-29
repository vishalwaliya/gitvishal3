document.addEventListener("DOMContentLoaded", function() {
  const buttons = document.querySelectorAll(".service-card .learn-more");

  buttons.forEach(btn => {
    btn.addEventListener("click", function(event) {
      const card = event.target.closest(".service-card");
      const serviceKey = card.getAttribute("data-service");
      alert("You clicked Learn More for service: " + serviceKey);
      // You can instead open a modal or navigate to a service-specific page
    });
  });
});
