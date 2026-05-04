const unitsInput = document.getElementById("units");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");
const quoteForm = document.getElementById("quoteForm");

function getSolarPlan(units) {
  if (units <= 150) {
    return {
      size: "1 kW",
      subsidy: "up to Rs. 30,000",
      note: "This is suitable for a small home with basic electricity use."
    };
  }

  if (units <= 300) {
    return {
      size: "2 kW",
      subsidy: "up to Rs. 60,000",
      note: "This is a good option for a medium home."
    };
  }

  if (units <= 450) {
    return {
      size: "3 kW",
      subsidy: "up to Rs. 78,000",
      note: "This is a popular choice for larger homes."
    };
  }

  return {
    size: "5 kW or above",
    subsidy: "central subsidy usually capped at Rs. 78,000",
    note: "This is suitable for high monthly electricity use."
  };
}

calculateBtn.addEventListener("click", () => {
  const units = Number(unitsInput.value);

  if (!units || units < 1) {
    result.textContent = "Please enter your monthly electricity units.";
    return;
  }

  const plan = getSolarPlan(units);
  result.innerHTML = `
    <strong>Suggested system: ${plan.size}</strong><br>
    Estimated subsidy: ${plan.subsidy}<br>
    ${plan.note}
  `;
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const city = document.getElementById("customerCity").value.trim();
  const bill = document.getElementById("customerBill").value.trim();

  const message = `Solar quotation request
Name: ${name}
Phone: ${phone}
City / Area: ${city}
Monthly bill: ${bill}`;

  const whatsappUrl = `https://wa.me/918610609475?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
});
