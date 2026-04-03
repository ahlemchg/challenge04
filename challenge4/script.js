document.addEventListener("DOMContentLoaded", () => {
  const amountInput = document.getElementById("amount");
  const fromCurrencySelect = document.getElementById("from-currency");
  const toCurrencySelect = document.getElementById("to-currency");
  const convertBtn = document.getElementById("convert-btn");
  const resetBtn = document.getElementById("reset-btn");
  const resultDisplay = document.getElementById("result-display");

  const rates = {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 151.6,
    DZD: 134.5,
  };

  convertBtn.addEventListener("click", () => {
    const amount = parseFloat(amountInput.value);
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    if (isNaN(amount) || amount <= 0) {
      resultDisplay.textContent = "Veuillez entrer un montant valide.";
      resultDisplay.style.color = "red";
      return;
    }

    const amountInUSD = amount / rates[fromCurrency];
    const convertedAmount = amountInUSD * rates[toCurrency];

    resultDisplay.textContent = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
    resultDisplay.style.color = "#333";
  });

  resetBtn.addEventListener("click", () => {
    amountInput.value = "";
    fromCurrencySelect.selectedIndex = 0;
    toCurrencySelect.selectedIndex = 0;
    resultDisplay.textContent = "";
  });
});
