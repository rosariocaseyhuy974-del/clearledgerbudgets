// ClearLedger Studio - Centralized Live Checkout Links (Lava.top)
window.CLEARLEDGER_LINKS = {
  lavaProfile: "https://app.lava.top/clearledgerbudgets",
  product01: "https://app.lava.top/products/3082840a-3c61-4102-8737-4d3f54b9b854", // 2027 Budget Dashboard ($11)
  product02: "https://app.lava.top/products/791bada5-d379-472d-a6a3-e16037abdfde", // Debt Payoff Calculator ($11)
  product03: "https://app.lava.top/products/1af811ec-89a6-4c06-ab44-76e09eae06ab", // Freelancer Bookkeeping ($14)
  product04: "https://app.lava.top/products/06a12535-4d14-4211-ab12-f116607e86db", // Complete 2027 Bundle ($24)
};

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-checkout]").forEach(function (el) {
    var key = el.getAttribute("data-checkout");
    if (window.CLEARLEDGER_LINKS[key]) {
      el.setAttribute("href", window.CLEARLEDGER_LINKS[key]);
    }
  });
});
