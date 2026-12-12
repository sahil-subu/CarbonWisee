
document.addEventListener("DOMContentLoaded", function () {

  var mode = document.getElementById("mode");
  var peopleBox = document.getElementById("peopleBox");
  var calculateBtn = document.getElementById("calculateBtn");
  var results = document.getElementById("results");
  var errorBox = document.getElementById("error");

  // Show family size when family mode is selected.
  mode.addEventListener("change", function () {
    if (mode.value === "family") {
      peopleBox.classList.remove("hidden");
    } else {
      peopleBox.classList.add("hidden");
    }
  });

  // Read and validate numbers.
  function getValue(id) {
    var field = document.getElementById(id);
    var value = field.value.trim();

    if (value === "") {
      return 0;
    }

    var number = Number(value);

    if (!Number.isFinite(number) || number < 0) {
      throw new Error("Please enter valid non-negative numbers.");
    }

    return number;
  }

  // Format numbers.
  function format(value) {
    return value.toLocaleString("en-IN", {
      maximumFractionDigits: 2
    });
  }

  // Calculate footprint.
  calculateBtn.addEventListener("click", function () {

    errorBox.textContent = "";
    results.classList.add("hidden");

    try {

      var people = 1;

      if (mode.value === "family") {
        people = getValue("people");

        if (people < 1 || people > 30 || !Number.isInteger(people)) {
          throw new Error("Enter a whole number of family members between 1 and 30.");
        }
      }

      var electricity = getValue("electricity");
      var lpg = getValue("lpg");
      var petrol = getValue("petrol");
      var diesel = getValue("diesel");
      var transport = getValue("publicTransport");
      var flights = getValue("flights");
      var waste = getValue("waste");

      var diet = Number(document.getElementById("diet").value);

      // Illustrative emission factors.
      var emissions = {
        "Electricity": electricity * 0.82,
        "LPG": lpg * 3.0,
        "Petrol": petrol * 2.31,
        "Diesel": diesel * 2.68,
        "Public Transport": transport * 0.08,
        "Air Travel": flights * 0.15,
        "Food": diet * 30 * people,
        "Waste": waste * 0.5
      };

      // Add all emissions.
      var monthlyTotal = 0;

      for (var category in emissions) {
        monthlyTotal += emissions[category];
      }

      var yearlyTotal = monthlyTotal * 12;
      var perPerson = monthlyTotal / people;

      // Display totals.
      document.getElementById("monthly").textContent =
        format(monthlyTotal);

      document.getElementById("yearly").textContent =
        format(yearlyTotal) + " kg";

      document.getElementById("perPerson").textContent =
        format(perPerson) + " kg";

      // Display emission breakdown.
      var breakdown = document.getElementById("breakdown");
      breakdown.innerHTML = "";

      for (var name in emissions) {

        var value = emissions[name];

        var percentage = monthlyTotal > 0
          ? (value / monthlyTotal) * 100
          : 0;

        var row = document.createElement("div");
        row.className = "breakdownRow";

        var label = document.createElement("div");
        label.className = "breakdownLabel";

        var category = document.createElement("span");
        category.textContent = name;

        var amount = document.createElement("strong");
        amount.textContent = format(value) + " kg";

        label.appendChild(category);
        label.appendChild(amount);

        var bar = document.createElement("div");
        bar.className = "bar";

        var fill = document.createElement("div");
        fill.className = "barFill";
        fill.style.width = percentage + "%";

        bar.appendChild(fill);
        row.appendChild(label);
        row.appendChild(bar);

        breakdown.appendChild(row);
      }

      // Generate green suggestions.
      var tips = [];

      if (electricity > 0) {
        tips.push("Switch off unused lights and use LED bulbs.");
      }

      if (lpg > 0) {
        tips.push("Use efficient cooking practices to save LPG.");
      }

      if (petrol + diesel > 0) {
        tips.push("Try walking, cycling or carpooling for suitable trips.");
      }

      if (transport > 0) {
        tips.push("Continue using public transport where practical.");
      }

      if (flights > 0) {
        tips.push("Consider train journeys for suitable shorter trips.");
      }

      if (diet >= 3) {
        tips.push("Try including more seasonal vegetables and pulses.");
      }

      if (waste > 0) {
        tips.push("Separate wet and dry waste and compost kitchen waste.");
      }

      tips.push("Track your carbon footprint every month.");

      var tipsList = document.getElementById("tips");
      tipsList.innerHTML = "";

      for (var i = 0; i < tips.length; i++) {
        var li = document.createElement("li");
        li.textContent = tips[i];
        tipsList.appendChild(li);
      }

      // Show results.
      results.classList.remove("hidden");

      results.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    } catch (error) {
      errorBox.textContent = error.message;
    }

  });

});
