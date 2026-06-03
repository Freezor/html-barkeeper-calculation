(function () {
  "use strict";

  const STORAGE_KEY = "barkeeper-calculations-v1";
  const DRAFT_KEY = "barkeeper-current-draft-v1";
  const units = ["ml", "cl", "l", "g", "kg", "Stk"];
  const currencyFormat = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  });
  const numberFormat = new Intl.NumberFormat("de-DE", {
    maximumFractionDigits: 1,
  });
  const iceTypes = [
    { value: "none", label: "Kein Eis" },
    { value: "cubes", label: "Cubes" },
    { value: "crushed", label: "Crushed" },
    { value: "both", label: "Beides" },
  ];
  const iceProfiles = {
    none: { cubesMean: 0, cubesStd: 0, crushedMean: 0, crushedStd: 0 },
    cubes: { cubesMean: 0.18, cubesStd: 0.04, crushedMean: 0, crushedStd: 0 },
    crushed: { cubesMean: 0, cubesStd: 0, crushedMean: 0.22, crushedStd: 0.05 },
    both: { cubesMean: 0.1, cubesStd: 0.025, crushedMean: 0.1, crushedStd: 0.03 },
  };
  const iceSafetyZ = {
    50: 0,
    80: 0.84,
    90: 1.28,
    95: 1.65,
  };

  const staticDefaults = {
    glasses: [
      { type: "Tumbler", quantity: 0, price: 0 },
      { type: "Coupette", quantity: 0, price: 0 },
      { type: "Longdrink", quantity: 0, price: 0 },
      { type: "Weinglas", quantity: 0, price: 0 },
    ],
    equipment: [
      { name: "Shaker", quantity: 1, price: 0 },
      { name: "Jigger", quantity: 1, price: 0 },
      { name: "Barlöffel", quantity: 1, price: 0 },
      { name: "Zangen", quantity: 1, price: 0 },
      { name: "Schneidbrett", quantity: 1, price: 0 },
      { name: "Messer", quantity: 1, price: 0 },
      { name: "Eisbehälter", quantity: 1, price: 0 },
      { name: "Seiher", quantity: 1, price: 0 },
    ],
    sideCosts: [
      { type: "Aufbau und Abbau", description: "", amount: 0 },
      { type: "Transport/Anfahrt", description: "", amount: 0 },
      { type: "Wartezeiten", description: "", amount: 0 },
      { type: "Verbrauchsmaterialien", description: "Servietten, Strohhalme, Müllbeutel, Reinigung", amount: 0 },
      { type: "Dekoration", description: "", amount: 0 },
    ],
  };

  let state = loadDraft() || createDefaultState();

  const form = document.querySelector("#calculatorForm");
  const validationErrors = document.querySelector("#validationErrors");
  const storageStatus = document.querySelector("#storageStatus");

  function createDefaultState() {
    return {
      id: createId(),
      savedAt: "",
      event: {
        name: "Neue Barkeeper-Kalkulation",
        guests: 80,
        duration: 6,
        cocktailsPerGuest: 3,
        bufferPercent: 8,
        profitMarkupPercent: 20,
        iceSafetyLevel: 90,
        cubesPricePerKg: 1.8,
        crushedPricePerKg: 2.2,
        note: "Netto-Kalkulation",
      },
      staff: {
        bartenderFeeMode: "hourly",
        bartenderHourlyRate: 55,
        bartenderFlatFee: 0,
        additional: [
          { id: createId(), role: "Servicekraft", quantity: 1, hours: 6, hourlyRate: 28 },
        ],
      },
      recipes: [
        {
          id: createId(),
          name: "Margarita",
          sharePercent: 50,
          glassType: "Coupette",
          iceType: "cubes",
          ingredients: [
            { id: createId(), name: "Tequila", amount: 50, unit: "ml", packageSize: 0.7, packageUnit: "l", packagePrice: 22 },
            { id: createId(), name: "Triple Sec", amount: 20, unit: "ml", packageSize: 0.7, packageUnit: "l", packagePrice: 16 },
            { id: createId(), name: "Limettensaft", amount: 25, unit: "ml", packageSize: 1, packageUnit: "l", packagePrice: 5 },
            { id: createId(), name: "Salz/Garnitur", amount: 1, unit: "Stk", packageSize: 100, packageUnit: "Stk", packagePrice: 6 },
          ],
        },
        {
          id: createId(),
          name: "Gin Basil Smash",
          sharePercent: 50,
          glassType: "Tumbler",
          iceType: "cubes",
          ingredients: [
            { id: createId(), name: "Gin", amount: 60, unit: "ml", packageSize: 0.7, packageUnit: "l", packagePrice: 20 },
            { id: createId(), name: "Zitronensaft", amount: 25, unit: "ml", packageSize: 1, packageUnit: "l", packagePrice: 4 },
            { id: createId(), name: "Zuckersirup", amount: 20, unit: "ml", packageSize: 0.7, packageUnit: "l", packagePrice: 7 },
            { id: createId(), name: "Basilikum", amount: 1, unit: "Stk", packageSize: 40, packageUnit: "Stk", packagePrice: 3 },
          ],
        },
      ],
      glasses: staticDefaults.glasses.map((item) => ({ id: createId(), ...item })),
      equipment: staticDefaults.equipment.map((item) => ({ id: createId(), ...item })),
      optionalEquipment: {
        mobileBarEnabled: true,
        mobileBarCost: 180,
        coolingEnabled: false,
        coolingCost: 0,
        lightingEnabled: false,
        lightingCost: 0,
      },
      sideCosts: staticDefaults.sideCosts.map((item) => ({ id: createId(), ...item })),
    };
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function cloneData(value) {
    if (typeof structuredClone === "function") {
      return structuredClone(value);
    }
    return JSON.parse(JSON.stringify(value));
  }

  function num(value) {
    if (value === "" || value === null || value === undefined) return 0;
    const parsed = Number(String(value).replace(",", "."));
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function formatMoney(value) {
    return currencyFormat.format(Number.isFinite(value) ? value : 0);
  }

  function formatKg(value) {
    return `${numberFormat.format(Number.isFinite(value) ? value : 0)} kg`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeState(input) {
    const normalized = cloneData(input || createDefaultState());
    normalized.id = normalized.id || createId();
    normalized.event = { ...createDefaultState().event, ...(normalized.event || {}) };
    normalized.staff = {
      bartenderFeeMode: normalized.staff?.bartenderFeeMode || "hourly",
      bartenderHourlyRate: normalized.staff?.bartenderHourlyRate ?? 0,
      bartenderFlatFee: normalized.staff?.bartenderFlatFee ?? 0,
      additional: Array.isArray(normalized.staff?.additional) ? normalized.staff.additional : [],
    };
    normalized.recipes = Array.isArray(normalized.recipes) ? normalized.recipes : [];
    normalized.glasses = Array.isArray(normalized.glasses) ? normalized.glasses : [];
    normalized.equipment = Array.isArray(normalized.equipment) ? normalized.equipment : [];
    normalized.optionalEquipment = {
      mobileBarEnabled: false,
      mobileBarCost: 0,
      coolingEnabled: false,
      coolingCost: 0,
      lightingEnabled: false,
      lightingCost: 0,
      ...(normalized.optionalEquipment || {}),
    };
    normalized.sideCosts = Array.isArray(normalized.sideCosts) ? normalized.sideCosts : [];
    normalized.staff.additional.forEach((item) => (item.id = item.id || createId()));
    normalized.recipes.forEach((recipe) => {
      recipe.id = recipe.id || createId();
      recipe.iceType = iceProfiles[recipe.iceType] ? recipe.iceType : "cubes";
      recipe.ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
      recipe.ingredients.forEach((ingredient) => (ingredient.id = ingredient.id || createId()));
    });
    ["glasses", "equipment", "sideCosts"].forEach((key) => {
      normalized[key].forEach((item) => (item.id = item.id || createId()));
    });
    return normalized;
  }

  function convertToBase(value, unit) {
    const amount = num(value);
    switch (unit) {
      case "ml":
        return { amount, kind: "volume" };
      case "cl":
        return { amount: amount * 10, kind: "volume" };
      case "l":
        return { amount: amount * 1000, kind: "volume" };
      case "g":
        return { amount, kind: "mass" };
      case "kg":
        return { amount: amount * 1000, kind: "mass" };
      case "Stk":
        return { amount, kind: "piece" };
      default:
        return { amount, kind: "unknown" };
    }
  }

  function isCentralizedIceIngredient(ingredient) {
    return /^(eis|ice|eiswuerfel|eiswürfel|crushed ice)$/i.test(String(ingredient.name || "").trim());
  }

  function calculate() {
    const plannedDrinks = num(state.event.guests) * num(state.event.cocktailsPerGuest);
    const recipeTotals = new Map();
    let ingredientGoodsTotal = 0;
    const iceTotals = {
      cubesExpectedKg: 0,
      cubesVariance: 0,
      crushedExpectedKg: 0,
      crushedVariance: 0,
      recipeRows: new Map(),
    };

    state.recipes.forEach((recipe) => {
      const plannedServings = plannedDrinks * (num(recipe.sharePercent) / 100);
      let costPerDrink = 0;
      const ingredientTotals = new Map();

      recipe.ingredients.forEach((ingredient) => {
        const perDrink = convertToBase(ingredient.amount, ingredient.unit);
        const packageAmount = convertToBase(ingredient.packageSize, ingredient.packageUnit);
        let ingredientCostPerDrink = 0;
        let totalCost = 0;

        if (
          !isCentralizedIceIngredient(ingredient) &&
          perDrink.kind === packageAmount.kind &&
          perDrink.kind !== "unknown" &&
          packageAmount.amount > 0
        ) {
          ingredientCostPerDrink = (perDrink.amount / packageAmount.amount) * num(ingredient.packagePrice);
          totalCost = ingredientCostPerDrink * plannedServings;
          costPerDrink += ingredientCostPerDrink;
          ingredientGoodsTotal += totalCost;
        }

        ingredientTotals.set(ingredient.id, {
          costPerDrink: ingredientCostPerDrink,
          totalCost,
        });
      });

      const iceProfile = iceProfiles[recipe.iceType] || iceProfiles.none;
      const recipeIce = {
        cubesExpectedKg: plannedServings * iceProfile.cubesMean,
        cubesVariance: plannedServings * Math.pow(iceProfile.cubesStd, 2),
        crushedExpectedKg: plannedServings * iceProfile.crushedMean,
        crushedVariance: plannedServings * Math.pow(iceProfile.crushedStd, 2),
      };
      iceTotals.cubesExpectedKg += recipeIce.cubesExpectedKg;
      iceTotals.cubesVariance += recipeIce.cubesVariance;
      iceTotals.crushedExpectedKg += recipeIce.crushedExpectedKg;
      iceTotals.crushedVariance += recipeIce.crushedVariance;

      recipeTotals.set(recipe.id, {
        plannedServings,
        costPerDrink,
        totalCost: costPerDrink * plannedServings,
        ice: recipeIce,
        ingredientTotals,
      });
    });

    const zScore = iceSafetyZ[Math.round(num(state.event.iceSafetyLevel))] ?? iceSafetyZ[90];
    const cubesRecommendedKg = iceTotals.cubesExpectedKg + zScore * Math.sqrt(iceTotals.cubesVariance);
    const crushedRecommendedKg = iceTotals.crushedExpectedKg + zScore * Math.sqrt(iceTotals.crushedVariance);
    const cubesIceCost = cubesRecommendedKg * num(state.event.cubesPricePerKg);
    const crushedIceCost = crushedRecommendedKg * num(state.event.crushedPricePerKg);
    const iceCostTotal = cubesIceCost + crushedIceCost;
    const goodsTotal = ingredientGoodsTotal + iceCostTotal;

    state.recipes.forEach((recipe) => {
      const recipeTotal = recipeTotals.get(recipe.id);
      const iceProfile = iceProfiles[recipe.iceType] || iceProfiles.none;
      const cubesRecommended = recipeTotal.ice.cubesExpectedKg + zScore * Math.sqrt(recipeTotal.ice.cubesVariance);
      const crushedRecommended =
        recipeTotal.ice.crushedExpectedKg + zScore * Math.sqrt(recipeTotal.ice.crushedVariance);
      const recipeIceCost =
        cubesRecommended * num(state.event.cubesPricePerKg) +
        crushedRecommended * num(state.event.crushedPricePerKg);
      recipeTotal.ice = {
        ...recipeTotal.ice,
        cubesRecommendedKg: cubesRecommended,
        crushedRecommendedKg: crushedRecommended,
        totalRecommendedKg: cubesRecommended + crushedRecommended,
        cost: recipeIceCost,
      };
      recipeTotal.totalCost += recipeIceCost;
      recipeTotal.costPerDrink += recipeTotal.plannedServings > 0 ? recipeIceCost / recipeTotal.plannedServings : 0;
    });

    const bartenderCost =
      state.staff.bartenderFeeMode === "flat"
        ? num(state.staff.bartenderFlatFee)
        : num(state.staff.bartenderHourlyRate) * num(state.event.duration);

    const staffRows = new Map();
    const additionalStaffTotal = state.staff.additional.reduce((sum, row) => {
      const total = num(row.quantity) * num(row.hours) * num(row.hourlyRate);
      staffRows.set(row.id, total);
      return sum + total;
    }, 0);

    const glassRows = new Map();
    const glassTotal = state.glasses.reduce((sum, row) => {
      const total = num(row.quantity) * num(row.price);
      glassRows.set(row.id, total);
      return sum + total;
    }, 0);

    const equipmentRows = new Map();
    const equipmentItemsTotal = state.equipment.reduce((sum, row) => {
      const total = num(row.quantity) * num(row.price);
      equipmentRows.set(row.id, total);
      return sum + total;
    }, 0);

    const optionalEquipmentTotal =
      (state.optionalEquipment.mobileBarEnabled ? num(state.optionalEquipment.mobileBarCost) : 0) +
      (state.optionalEquipment.coolingEnabled ? num(state.optionalEquipment.coolingCost) : 0) +
      (state.optionalEquipment.lightingEnabled ? num(state.optionalEquipment.lightingCost) : 0);

    const sideCostRows = new Map();
    const sideCostTotal = state.sideCosts.reduce((sum, row) => {
      const total = num(row.amount);
      sideCostRows.set(row.id, total);
      return sum + total;
    }, 0);

    const staffTotal = bartenderCost + additionalStaffTotal;
    const equipmentTotal = glassTotal + equipmentItemsTotal + optionalEquipmentTotal;
    const baseTotal = goodsTotal + staffTotal + equipmentTotal + sideCostTotal;
    const bufferTotal = baseTotal * (num(state.event.bufferPercent) / 100);
    const grandTotal = baseTotal + bufferTotal;
    const breakEvenPrice = plannedDrinks > 0 ? grandTotal / plannedDrinks : 0;
    const profitablePrice = breakEvenPrice * (1 + num(state.event.profitMarkupPercent) / 100);
    const expectedProfit = Math.max(0, profitablePrice * plannedDrinks - grandTotal);

    return {
      plannedDrinks,
      goodsTotal,
      ingredientGoodsTotal,
      ice: {
        cubesExpectedKg: iceTotals.cubesExpectedKg,
        cubesRecommendedKg,
        cubesCost: cubesIceCost,
        crushedExpectedKg: iceTotals.crushedExpectedKg,
        crushedRecommendedKg,
        crushedCost: crushedIceCost,
        totalExpectedKg: iceTotals.cubesExpectedKg + iceTotals.crushedExpectedKg,
        totalRecommendedKg: cubesRecommendedKg + crushedRecommendedKg,
        totalCost: iceCostTotal,
        safetyLevel: Math.round(num(state.event.iceSafetyLevel)) || 90,
      },
      bartenderCost,
      staffTotal,
      equipmentTotal,
      sideCostTotal,
      bufferTotal,
      grandTotal,
      breakEvenPrice,
      profitablePrice,
      expectedProfit,
      recipeTotals,
      staffRows,
      glassRows,
      equipmentRows,
      sideCostRows,
    };
  }

  function validate() {
    const errors = [];
    const warnings = [];
    const invalidKeys = new Set();
    const plannedDrinks = num(state.event.guests) * num(state.event.cocktailsPerGuest);

    requiredPositive(state.event.guests, "guests", "Die Gästezahl muss größer als 0 sein.");
    requiredPositive(state.event.duration, "duration", "Die Eventdauer muss größer als 0 sein.");
    requiredZeroOrPositive(
      state.event.cocktailsPerGuest,
      "cocktailsPerGuest",
      "Cocktails pro Gast darf nicht negativ sein."
    );
    requiredZeroOrPositive(state.event.bufferPercent, "bufferPercent", "Der Puffer darf nicht negativ sein.");
    requiredZeroOrPositive(
      state.event.profitMarkupPercent,
      "profitMarkupPercent",
      "Der Gewinnaufschlag darf nicht negativ sein."
    );
    requiredZeroOrPositive(
      state.event.cubesPricePerKg,
      "cubesPricePerKg",
      "Der Preis für Cubes Eis darf nicht negativ sein."
    );
    requiredZeroOrPositive(
      state.event.crushedPricePerKg,
      "crushedPricePerKg",
      "Der Preis für Crushed Ice darf nicht negativ sein."
    );
    if (!iceSafetyZ[Math.round(num(state.event.iceSafetyLevel))] && Math.round(num(state.event.iceSafetyLevel)) !== 50) {
      errors.push("Das Eis-Sicherheitsniveau muss 50 %, 80 %, 90 % oder 95 % sein.");
      invalidKeys.add("iceSafetyLevel");
    }

    if (plannedDrinks > 0 && state.recipes.length === 0) {
      errors.push("Für geplante Cocktails muss mindestens ein Rezept angelegt sein.");
    }

    const shareTotal = state.recipes.reduce((sum, recipe) => sum + num(recipe.sharePercent), 0);
    if (state.recipes.length > 0 && Math.abs(shareTotal - 100) > 0.5) {
      errors.push(`Die Rezeptanteile müssen zusammen 100 % ergeben. Aktuell sind es ${numberFormat.format(shareTotal)} %. `);
    }

    state.recipes.forEach((recipe, recipeIndex) => {
      if (!String(recipe.name || "").trim()) {
        errors.push(`Rezept ${recipeIndex + 1} benötigt einen Namen.`);
      }
      if (!iceProfiles[recipe.iceType]) {
        errors.push(`Rezept "${recipe.name || recipeIndex + 1}" benötigt eine gültige Eissorte.`);
      }
      requiredZeroOrPositive(
        recipe.sharePercent,
        `recipes.${recipe.id}.sharePercent`,
        `Der Anteil für Rezept "${recipe.name || recipeIndex + 1}" darf nicht negativ sein.`
      );
      if (num(recipe.sharePercent) > 0 && recipe.ingredients.length === 0) {
        errors.push(`Rezept "${recipe.name || recipeIndex + 1}" benötigt mindestens eine Zutat.`);
      }

      recipe.ingredients.forEach((ingredient, ingredientIndex) => {
        const label = ingredient.name || `Zutat ${ingredientIndex + 1}`;
        if (!String(ingredient.name || "").trim()) {
          warnings.push(`Eine Zutat in "${recipe.name || recipeIndex + 1}" hat keinen Namen.`);
        }
        requiredZeroOrPositive(
          ingredient.amount,
          `ingredients.${ingredient.id}.amount`,
          `${label}: Die Menge pro Drink darf nicht negativ sein.`
        );
        requiredZeroOrPositive(
          ingredient.packagePrice,
          `ingredients.${ingredient.id}.packagePrice`,
          `${label}: Der Einkaufspreis darf nicht negativ sein.`
        );
        if (num(ingredient.amount) > 0 || num(ingredient.packagePrice) > 0) {
          requiredPositive(
            ingredient.packageSize,
            `ingredients.${ingredient.id}.packageSize`,
            `${label}: Die Gebindegröße muss größer als 0 sein.`
          );
        }
        const perDrink = convertToBase(ingredient.amount, ingredient.unit);
        const packageAmount = convertToBase(ingredient.packageSize, ingredient.packageUnit);
        if (
          num(ingredient.amount) > 0 &&
          num(ingredient.packageSize) > 0 &&
          perDrink.kind !== packageAmount.kind
        ) {
          errors.push(`${label}: Mengeneinheit und Gebindeeinheit passen nicht zusammen.`);
        }
      });
    });

    state.staff.additional.forEach((row, index) => {
      requiredZeroOrPositive(row.quantity, `staff.${row.id}.quantity`, `Personalzeile ${index + 1}: Anzahl darf nicht negativ sein.`);
      requiredZeroOrPositive(row.hours, `staff.${row.id}.hours`, `Personalzeile ${index + 1}: Stunden dürfen nicht negativ sein.`);
      requiredZeroOrPositive(
        row.hourlyRate,
        `staff.${row.id}.hourlyRate`,
        `Personalzeile ${index + 1}: Stundensatz darf nicht negativ sein.`
      );
    });

    ["bartenderHourlyRate", "bartenderFlatFee"].forEach((field) => {
      requiredZeroOrPositive(state.staff[field], field, "Barkeeper-Honorarwerte dürfen nicht negativ sein.");
    });

    state.glasses.forEach((row, index) => {
      requiredZeroOrPositive(row.quantity, `glasses.${row.id}.quantity`, `Glaszeile ${index + 1}: Anzahl darf nicht negativ sein.`);
      requiredZeroOrPositive(row.price, `glasses.${row.id}.price`, `Glaszeile ${index + 1}: Mietpreis darf nicht negativ sein.`);
    });

    state.equipment.forEach((row, index) => {
      requiredZeroOrPositive(row.quantity, `equipment.${row.id}.quantity`, `Equipmentzeile ${index + 1}: Anzahl darf nicht negativ sein.`);
      requiredZeroOrPositive(row.price, `equipment.${row.id}.price`, `Equipmentzeile ${index + 1}: Mietpreis darf nicht negativ sein.`);
    });

    Object.entries(state.optionalEquipment).forEach(([key, value]) => {
      if (!key.endsWith("Cost")) return;
      requiredZeroOrPositive(value, key, "Optionale Equipmentkosten dürfen nicht negativ sein.");
    });

    state.sideCosts.forEach((row, index) => {
      requiredZeroOrPositive(row.amount, `sideCosts.${row.id}.amount`, `Nebenkostenzeile ${index + 1}: Betrag darf nicht negativ sein.`);
    });

    function requiredPositive(value, key, message) {
      if (num(value) <= 0) {
        errors.push(message);
        invalidKeys.add(key);
      }
    }

    function requiredZeroOrPositive(value, key, message) {
      if (String(value ?? "").trim() !== "" && num(value) < 0) {
        errors.push(message);
        invalidKeys.add(key);
      }
    }

    return { errors, warnings, invalidKeys };
  }

  function renderAll() {
    renderStaticFields();
    renderStaffRows();
    renderRecipes();
    renderGlassRows();
    renderEquipmentRows();
    renderSideCostRows();
    renderSavedCalculations();
    updateComputedViews();
  }

  function renderStaticFields() {
    setFieldValue("name", state.event.name);
    setFieldValue("guests", state.event.guests);
    setFieldValue("duration", state.event.duration);
    setFieldValue("cocktailsPerGuest", state.event.cocktailsPerGuest);
    setFieldValue("bufferPercent", state.event.bufferPercent);
    setFieldValue("profitMarkupPercent", state.event.profitMarkupPercent);
    setFieldValue("iceSafetyLevel", state.event.iceSafetyLevel);
    setFieldValue("cubesPricePerKg", state.event.cubesPricePerKg);
    setFieldValue("crushedPricePerKg", state.event.crushedPricePerKg);
    setFieldValue("note", state.event.note);
    setFieldValue("bartenderFeeMode", state.staff.bartenderFeeMode);
    setFieldValue("bartenderHourlyRate", state.staff.bartenderHourlyRate);
    setFieldValue("bartenderFlatFee", state.staff.bartenderFlatFee);
    Object.entries(state.optionalEquipment).forEach(([key, value]) => setFieldValue(key, value));
  }

  function setFieldValue(field, value) {
    const input = document.querySelector(`[data-field="${field}"]`);
    if (!input) return;
    if (input.type === "checkbox") {
      input.checked = Boolean(value);
    } else {
      input.value = value ?? "";
    }
  }

  function renderStaffRows() {
    const body = document.querySelector("#staffRows");
    body.innerHTML = state.staff.additional
      .map(
        (row) => `
          <tr>
            <td><input data-collection="staff" data-id="${row.id}" data-prop="role" type="text" value="${escapeHtml(row.role)}" aria-label="Rolle"></td>
            <td><input data-collection="staff" data-id="${row.id}" data-prop="quantity" type="number" min="0" step="1" value="${escapeHtml(row.quantity)}" aria-label="Anzahl"></td>
            <td><input data-collection="staff" data-id="${row.id}" data-prop="hours" type="number" min="0" step="0.5" value="${escapeHtml(row.hours)}" aria-label="Stunden"></td>
            <td><input data-collection="staff" data-id="${row.id}" data-prop="hourlyRate" type="number" min="0" step="0.01" value="${escapeHtml(row.hourlyRate)}" aria-label="Stundensatz"></td>
            <td class="total-cell" data-total-for="staff-${row.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="staff" data-id="${row.id}" aria-label="Personalzeile entfernen">×</button></td>
          </tr>
        `
      )
      .join("");
  }

  function renderRecipes() {
    const container = document.querySelector("#recipeCards");
    if (state.recipes.length === 0) {
      container.innerHTML = '<div class="empty-state">Noch keine Rezepte angelegt.</div>';
      return;
    }

    container.innerHTML = state.recipes
      .map(
        (recipe) => `
          <article class="recipe-card">
            <div class="recipe-card-header">
              <label class="field">
                <span>Cocktailname</span>
                <input data-collection="recipes" data-id="${recipe.id}" data-prop="name" type="text" value="${escapeHtml(recipe.name)}">
              </label>
              <label class="field">
                <span>Anteil am Cocktailmix (%)</span>
                <input data-collection="recipes" data-id="${recipe.id}" data-prop="sharePercent" type="number" min="0" step="0.5" value="${escapeHtml(recipe.sharePercent)}">
              </label>
              <label class="field recipe-slider">
                <span>Geplante Drinks dieser Sorte</span>
                <input data-recipe-slider="${recipe.id}" type="range" min="0" max="0" step="1" value="0">
              </label>
              <label class="field">
                <span>Glastyp</span>
                <input data-collection="recipes" data-id="${recipe.id}" data-prop="glassType" type="text" value="${escapeHtml(recipe.glassType)}">
              </label>
              <label class="field">
                <span>Eissorte</span>
                ${renderIceSelect(recipe)}
              </label>
              <div class="recipe-meta">
                <span>Geplante Drinks</span>
                <strong data-recipe-planned="${recipe.id}">0</strong>
                <span>Wareneinsatz</span>
                <strong data-recipe-cost="${recipe.id}">0,00 €</strong>
                <span>Eisbedarf</span>
                <strong data-recipe-ice="${recipe.id}">0 kg</strong>
              </div>
              <button class="icon-button" type="button" data-remove="recipe" data-id="${recipe.id}" aria-label="Rezept entfernen">×</button>
            </div>
            <div class="table-shell">
              <table>
                <thead>
                  <tr>
                    <th>Zutat</th>
                    <th>Menge/Drink</th>
                    <th>Einheit</th>
                    <th>Gebindegröße</th>
                    <th>Gebinde-Einheit</th>
                    <th>Einkaufspreis (€)</th>
                    <th>Kosten/Drink</th>
                    <th>Gesamt</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${renderIngredientRows(recipe)}
                </tbody>
              </table>
            </div>
            <div class="inline-actions">
              <button class="button button-secondary" type="button" data-add="ingredient" data-recipe-id="${recipe.id}">Zutat hinzufügen</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderIceSelect(recipe) {
    return `
      <select data-collection="recipes" data-id="${recipe.id}" data-prop="iceType" aria-label="Eissorte für ${escapeHtml(recipe.name || "Rezept")}">
        ${iceTypes
          .map((type) => `<option value="${type.value}" ${recipe.iceType === type.value ? "selected" : ""}>${type.label}</option>`)
          .join("")}
      </select>
    `;
  }

  function renderIngredientRows(recipe) {
    if (recipe.ingredients.length === 0) {
      return `
        <tr>
          <td colspan="9" class="empty-state">Noch keine Zutaten für dieses Rezept.</td>
        </tr>
      `;
    }
    return recipe.ingredients
      .map(
        (ingredient) => `
          <tr>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="name" type="text" value="${escapeHtml(ingredient.name)}" aria-label="Zutat"></td>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="amount" type="number" min="0" step="0.01" value="${escapeHtml(ingredient.amount)}" aria-label="Menge pro Drink"></td>
            <td>${renderUnitSelect("unit", ingredient.unit, recipe.id, ingredient.id)}</td>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="packageSize" type="number" min="0" step="0.01" value="${escapeHtml(ingredient.packageSize)}" aria-label="Gebindegröße"></td>
            <td>${renderUnitSelect("packageUnit", ingredient.packageUnit, recipe.id, ingredient.id)}</td>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="packagePrice" type="number" min="0" step="0.01" value="${escapeHtml(ingredient.packagePrice)}" aria-label="Einkaufspreis"></td>
            <td class="total-cell" data-total-for="ingredient-drink-${ingredient.id}">0,00 €</td>
            <td class="total-cell" data-total-for="ingredient-total-${ingredient.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="ingredient" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" aria-label="Zutat entfernen">×</button></td>
          </tr>
        `
      )
      .join("");
  }

  function renderUnitSelect(prop, selected, recipeId, ingredientId) {
    return `
      <select data-collection="ingredients" data-recipe-id="${recipeId}" data-id="${ingredientId}" data-prop="${prop}" aria-label="${prop === "unit" ? "Einheit" : "Gebinde-Einheit"}">
        ${units
          .map((unit) => `<option value="${unit}" ${selected === unit ? "selected" : ""}>${unit}</option>`)
          .join("")}
      </select>
    `;
  }

  function renderGlassRows() {
    const body = document.querySelector("#glassRows");
    body.innerHTML = state.glasses
      .map(
        (row) => `
          <tr>
            <td><input data-collection="glasses" data-id="${row.id}" data-prop="type" type="text" value="${escapeHtml(row.type)}" aria-label="Glastyp"></td>
            <td><input data-collection="glasses" data-id="${row.id}" data-prop="quantity" type="number" min="0" step="1" value="${escapeHtml(row.quantity)}" aria-label="Glasanzahl"></td>
            <td><input data-collection="glasses" data-id="${row.id}" data-prop="price" type="number" min="0" step="0.01" value="${escapeHtml(row.price)}" aria-label="Mietpreis Glas"></td>
            <td class="total-cell" data-total-for="glass-${row.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="glass" data-id="${row.id}" aria-label="Glaszeile entfernen">×</button></td>
          </tr>
        `
      )
      .join("");
  }

  function renderEquipmentRows() {
    const body = document.querySelector("#equipmentRows");
    body.innerHTML = state.equipment
      .map(
        (row) => `
          <tr>
            <td><input data-collection="equipment" data-id="${row.id}" data-prop="name" type="text" value="${escapeHtml(row.name)}" aria-label="Equipment"></td>
            <td><input data-collection="equipment" data-id="${row.id}" data-prop="quantity" type="number" min="0" step="1" value="${escapeHtml(row.quantity)}" aria-label="Equipmentanzahl"></td>
            <td><input data-collection="equipment" data-id="${row.id}" data-prop="price" type="number" min="0" step="0.01" value="${escapeHtml(row.price)}" aria-label="Mietpreis Equipment"></td>
            <td class="total-cell" data-total-for="equipment-${row.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="equipment" data-id="${row.id}" aria-label="Equipmentzeile entfernen">×</button></td>
          </tr>
        `
      )
      .join("");
  }

  function renderSideCostRows() {
    const body = document.querySelector("#sideCostRows");
    body.innerHTML = state.sideCosts
      .map(
        (row) => `
          <tr>
            <td><input data-collection="sideCosts" data-id="${row.id}" data-prop="type" type="text" value="${escapeHtml(row.type)}" aria-label="Kostenart"></td>
            <td><input data-collection="sideCosts" data-id="${row.id}" data-prop="description" type="text" value="${escapeHtml(row.description)}" aria-label="Beschreibung"></td>
            <td><input data-collection="sideCosts" data-id="${row.id}" data-prop="amount" type="number" min="0" step="0.01" value="${escapeHtml(row.amount)}" aria-label="Betrag"></td>
            <td><button class="icon-button" type="button" data-remove="sideCost" data-id="${row.id}" aria-label="Nebenkosten entfernen">×</button></td>
          </tr>
        `
      )
      .join("");
  }

  function updateComputedViews() {
    const totals = calculate();
    const validation = validate();
    document.querySelector("#plannedDrinks").textContent = numberFormat.format(totals.plannedDrinks);
    document.querySelector("#grandTotal").textContent = formatMoney(totals.grandTotal);
    document.querySelector("#goodsTotal").textContent = formatMoney(totals.goodsTotal);
    document.querySelector("#staffTotal").textContent = formatMoney(totals.staffTotal);
    document.querySelector("#equipmentTotal").textContent = formatMoney(totals.equipmentTotal);
    document.querySelector("#sideCostTotal").textContent = formatMoney(totals.sideCostTotal);
    document.querySelector("#bufferTotal").textContent = formatMoney(totals.bufferTotal);
    document.querySelector("#bartenderCost").textContent = formatMoney(totals.bartenderCost);
    document.querySelector("#cubesIceTotal").textContent = formatKg(totals.ice.cubesRecommendedKg);
    document.querySelector("#crushedIceTotal").textContent = formatKg(totals.ice.crushedRecommendedKg);
    document.querySelector("#iceCostTotal").textContent = formatMoney(totals.ice.totalCost);
    document.querySelector("#breakEvenPrice").textContent = formatMoney(totals.breakEvenPrice);
    document.querySelector("#profitablePrice").textContent = formatMoney(totals.profitablePrice);
    document.querySelector("#expectedProfit").textContent = formatMoney(totals.expectedProfit);
    document.querySelector("#breakEvenMetric").textContent = formatMoney(totals.breakEvenPrice);
    document.querySelector("#profitableMetric").textContent = formatMoney(totals.profitablePrice);

    totals.staffRows.forEach((total, id) => setTotal(`staff-${id}`, total));
    totals.glassRows.forEach((total, id) => setTotal(`glass-${id}`, total));
    totals.equipmentRows.forEach((total, id) => setTotal(`equipment-${id}`, total));
    totals.sideCostRows.forEach((total, id) => setTotal(`sideCost-${id}`, total));
    totals.recipeTotals.forEach((recipeTotal, recipeId) => {
      const recipe = state.recipes.find((item) => item.id === recipeId);
      const planned = document.querySelector(`[data-recipe-planned="${recipeId}"]`);
      const cost = document.querySelector(`[data-recipe-cost="${recipeId}"]`);
      const ice = document.querySelector(`[data-recipe-ice="${recipeId}"]`);
      if (planned) planned.textContent = numberFormat.format(recipeTotal.plannedServings);
      if (cost) cost.textContent = formatMoney(recipeTotal.totalCost);
      if (ice) ice.textContent = formatKg(recipeTotal.ice.totalRecommendedKg);
      const slider = document.querySelector(`[data-recipe-slider="${recipeId}"]`);
      if (slider && recipe) {
        const otherRecipeShare = state.recipes.reduce((sum, item) => {
          return item.id === recipeId ? sum : sum + num(item.sharePercent);
        }, 0);
        const maxShare = Math.max(0, 100 - otherRecipeShare);
        const maxServings = Math.round(totals.plannedDrinks * (maxShare / 100));
        const currentServings = Math.round(recipeTotal.plannedServings);
        slider.max = Math.max(0, maxServings);
        slider.value = Math.max(0, Math.min(currentServings, maxServings));
        slider.title = `Maximal ${numberFormat.format(maxServings)} Drinks, abhängig von den anderen Rezepten`;
      }
      recipeTotal.ingredientTotals.forEach((ingredientTotal, ingredientId) => {
        setTotal(`ingredient-drink-${ingredientId}`, ingredientTotal.costPerDrink);
        setTotal(`ingredient-total-${ingredientId}`, ingredientTotal.totalCost);
      });
    });

    renderValidation(validation);
    persistDraft();
  }

  function setTotal(key, value) {
    const target = document.querySelector(`[data-total-for="${key}"]`);
    if (target) target.textContent = formatMoney(value);
  }

  function renderValidation({ errors, warnings, invalidKeys }) {
    document.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
    invalidKeys.forEach((key) => {
      const input =
        document.querySelector(`[data-field="${key}"]`) ||
        document.querySelector(`[data-prop="${key.split(".").pop()}"][data-id="${key.split(".")[1]}"]`);
      if (input) input.setAttribute("aria-invalid", "true");
    });

    const messages = [...errors, ...warnings];
    validationErrors.classList.toggle("has-errors", messages.length > 0);
    validationErrors.innerHTML = messages.length
      ? `<strong>${errors.length ? "Bitte prüfen:" : "Hinweis:"}</strong><ul>${messages
          .map((message) => `<li>${escapeHtml(message)}</li>`)
          .join("")}</ul>`
      : "";
  }

  function handleInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLSelectElement)) return;

    if (target.dataset.recipeSlider) {
      updateRecipeSlider(target);
      updateComputedViews();
      return;
    }

    if (target.dataset.field) {
      updateTopLevelField(target);
      updateComputedViews();
      return;
    }

    if (target.dataset.collection) {
      updateCollectionField(target);
      updateComputedViews();
    }
  }

  function updateRecipeSlider(input) {
    const recipe = state.recipes.find((item) => item.id === input.dataset.recipeSlider);
    const plannedDrinks = num(state.event.guests) * num(state.event.cocktailsPerGuest);
    if (!recipe || plannedDrinks <= 0) return;
    const otherRecipeShare = state.recipes.reduce((sum, item) => {
      return item.id === recipe.id ? sum : sum + num(item.sharePercent);
    }, 0);
    const maxShare = Math.max(0, 100 - otherRecipeShare);
    const desiredShare = (num(input.value) / plannedDrinks) * 100;
    const cappedShare = Math.min(desiredShare, maxShare);
    recipe.sharePercent = cappedShare.toFixed(1);
    input.max = Math.round(plannedDrinks * (maxShare / 100));
    input.value = Math.round(plannedDrinks * (cappedShare / 100));
    const percentInput = document.querySelector(
      `[data-collection="recipes"][data-id="${recipe.id}"][data-prop="sharePercent"]`
    );
    if (percentInput) percentInput.value = recipe.sharePercent;
  }

  function updateTopLevelField(input) {
    const field = input.dataset.field;
    const value = input.type === "checkbox" ? input.checked : input.value;

    if (field in state.event) {
      state.event[field] = value;
      return;
    }
    if (field in state.staff) {
      state.staff[field] = value;
      return;
    }
    if (field in state.optionalEquipment) {
      state.optionalEquipment[field] = value;
    }
  }

  function updateCollectionField(input) {
    const { collection, id, prop, recipeId } = input.dataset;
    const value = input.type === "checkbox" ? input.checked : input.value;
    let row;

    if (collection === "staff") {
      row = state.staff.additional.find((item) => item.id === id);
    } else if (collection === "ingredients") {
      const recipe = state.recipes.find((item) => item.id === recipeId);
      row = recipe?.ingredients.find((item) => item.id === id);
    } else {
      row = state[collection]?.find((item) => item.id === id);
    }

    if (row && prop) {
      row[prop] = value;
    }
  }

  function addItem(type, recipeId) {
    if (type === "staff") {
      state.staff.additional.push({ id: createId(), role: "", quantity: 1, hours: state.event.duration, hourlyRate: 0 });
    }
    if (type === "recipe") {
      state.recipes.push({ id: createId(), name: "", sharePercent: 0, glassType: "", iceType: "cubes", ingredients: [] });
    }
    if (type === "ingredient") {
      const recipe = state.recipes.find((item) => item.id === recipeId);
      if (recipe) {
        recipe.ingredients.push({
          id: createId(),
          name: "",
          amount: 0,
          unit: "ml",
          packageSize: 0,
          packageUnit: "l",
          packagePrice: 0,
        });
      }
    }
    if (type === "glass") {
      state.glasses.push({ id: createId(), type: "", quantity: 0, price: 0 });
    }
    if (type === "equipment") {
      state.equipment.push({ id: createId(), name: "", quantity: 1, price: 0 });
    }
    if (type === "sideCost") {
      state.sideCosts.push({ id: createId(), type: "", description: "", amount: 0 });
    }
    renderAll();
  }

  function removeItem(type, id, recipeId) {
    if (type === "staff") state.staff.additional = state.staff.additional.filter((item) => item.id !== id);
    if (type === "recipe") state.recipes = state.recipes.filter((item) => item.id !== id);
    if (type === "ingredient") {
      const recipe = state.recipes.find((item) => item.id === recipeId);
      if (recipe) recipe.ingredients = recipe.ingredients.filter((item) => item.id !== id);
    }
    if (type === "glass") state.glasses = state.glasses.filter((item) => item.id !== id);
    if (type === "equipment") state.equipment = state.equipment.filter((item) => item.id !== id);
    if (type === "sideCost") state.sideCosts = state.sideCosts.filter((item) => item.id !== id);
    renderAll();
  }

  function saveCalculation() {
    try {
      const saved = readSavedCalculations();
      const copy = normalizeState(state);
      copy.savedAt = new Date().toISOString();
      copy.event.name = copy.event.name?.trim() || `Kalkulation ${new Date().toLocaleDateString("de-DE")}`;
      const existingIndex = saved.findIndex((item) => item.id === copy.id);
      if (existingIndex >= 0) {
        saved[existingIndex] = copy;
      } else {
        saved.push(copy);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      state = copy;
      setStorageStatus("Kalkulation gespeichert.");
      renderSavedCalculations();
      persistDraft();
    } catch (error) {
      setStorageStatus(`Speichern fehlgeschlagen: ${error.message}`);
    }
  }

  function loadCalculation(id) {
    try {
      const saved = readSavedCalculations();
      const selected = saved.find((item) => item.id === id);
      if (!selected) {
        setStorageStatus("Keine gespeicherte Kalkulation ausgewählt.");
        return;
      }
      state = normalizeState(selected);
      setStorageStatus("Kalkulation geladen.");
      renderAll();
    } catch (error) {
      setStorageStatus(`Laden fehlgeschlagen: ${error.message}`);
    }
  }

  function deleteCalculation(id) {
    try {
      const saved = readSavedCalculations().filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      setStorageStatus("Kalkulation gelöscht.");
      renderSavedCalculations();
    } catch (error) {
      setStorageStatus(`Löschen fehlgeschlagen: ${error.message}`);
    }
  }

  function readSavedCalculations() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.map(normalizeState) : [];
    } catch {
      return [];
    }
  }

  function renderSavedCalculations() {
    const select = document.querySelector("#savedCalculations");
    const saved = readSavedCalculations();
    select.innerHTML =
      '<option value="">Auswahl</option>' +
      saved
        .map((item) => {
          const savedAt = item.savedAt ? new Date(item.savedAt).toLocaleString("de-DE") : "ungespeichert";
          return `<option value="${item.id}">${escapeHtml(item.event.name)} (${escapeHtml(savedAt)})</option>`;
        })
        .join("");
  }

  function persistDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {
      setStorageStatus("Entwurf konnte nicht automatisch gespeichert werden.");
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  }

  function setStorageStatus(message) {
    storageStatus.textContent = message;
  }

  function exportWorkbook() {
    const validation = validate();
    renderValidation(validation);
    if (validation.errors.length > 0) {
      setStorageStatus("Export gestoppt: Bitte behebe zuerst die Validierungsfehler.");
      return;
    }

    if (!window.XLSX) {
      setStorageStatus("Excel-Bibliothek konnte nicht geladen werden. Bitte Internetverbindung prüfen und erneut versuchen.");
      return;
    }

    try {
      const totals = calculate();
      const workbook = XLSX.utils.book_new();
      appendSheet(workbook, "Übersicht", buildSummaryRows(totals));
      appendSheet(workbook, "Eventdaten", buildEventRows(totals));
      appendSheet(workbook, "Personal", buildStaffRows(totals));
      appendSheet(workbook, "Rezepte", buildRecipeRows(totals));
      appendSheet(workbook, "Einkaufsliste", buildShoppingListRows(totals));
      appendSheet(workbook, "Eisplanung", buildIceRows(totals));
      appendSheet(workbook, "Equipment", buildEquipmentRows(totals));
      appendSheet(workbook, "Nebenkosten", buildSideCostRows(totals));

      const fileName = `${sanitizeFileName(state.event.name || "barkeeper-kalkulation")}.xlsx`;
      XLSX.writeFile(workbook, fileName, { compression: true });
      setStorageStatus("Excel-Datei wurde erstellt.");
    } catch (error) {
      setStorageStatus(`Export fehlgeschlagen: ${error.message}`);
    }
  }

  function appendSheet(workbook, name, rows) {
    const sheet = XLSX.utils.aoa_to_sheet(rows);
    const maxWidth = rows.reduce((widths, row) => {
      row.forEach((cell, index) => {
        widths[index] = Math.max(widths[index] || 10, String(cell ?? "").length + 2);
      });
      return widths;
    }, []);
    sheet["!cols"] = maxWidth.map((wch) => ({ wch: Math.min(Math.max(wch, 12), 42) }));
    const range = XLSX.utils.decode_range(sheet["!ref"]);
    for (let row = 1; row <= range.e.r; row += 1) {
      for (let col = 0; col <= range.e.c; col += 1) {
        const address = XLSX.utils.encode_cell({ r: row, c: col });
        const cell = sheet[address];
        if (
          cell &&
          typeof cell.v === "number" &&
          /Kosten|Preis|Betrag|Summe|Budget|Puffer|Wareneinsatz|Honorar|Miete|Stundensatz|Pauschale|Einkaufspreis|Gewinn/i.test(
            String(rows[0][col] || rows[row][0] || "")
          )
        ) {
          cell.z = '#,##0.00 "€"';
        }
      }
    }
    XLSX.utils.book_append_sheet(workbook, sheet, name);
  }

  function buildSummaryRows(totals) {
    return [
      ["Barkeeper Event-Kalkulation"],
      ["Kalkulationsname", state.event.name],
      ["Exportdatum", new Date().toLocaleString("de-DE")],
      [],
      ["Kostenbereich", "Betrag"],
      ["Wareneinsatz Zutaten", totals.ingredientGoodsTotal],
      ["Eiskosten", totals.ice.totalCost],
      ["Gesamtwareneinsatz", totals.goodsTotal],
      ["Gesamtpersonalkosten", totals.staffTotal],
      ["Gesamtequipment- und Mietkosten", totals.equipmentTotal],
      ["Summe aller Nebenkosten", totals.sideCostTotal],
      [`Puffer (${num(state.event.bufferPercent)} %)`, totals.bufferTotal],
      ["Gesamtbudget", totals.grandTotal],
      [],
      ["Preiskalkulation", "Betrag"],
      ["Kostendeckender Preis pro Cocktail", totals.breakEvenPrice],
      [`Angebotspreis pro Cocktail mit ${num(state.event.profitMarkupPercent)} % Gewinnaufschlag`, totals.profitablePrice],
      ["Erwarteter Gewinn bei diesem Angebotspreis", totals.expectedProfit],
    ];
  }

  function buildEventRows(totals) {
    return [
      ["Feld", "Wert"],
      ["Gästezahl", num(state.event.guests)],
      ["Eventdauer (Stunden)", num(state.event.duration)],
      ["Cocktails pro Gast", num(state.event.cocktailsPerGuest)],
      ["Geplante Cocktails gesamt", totals.plannedDrinks],
      ["Puffer Bruch/Schwund (%)", num(state.event.bufferPercent)],
      ["Gewinnaufschlag (%)", num(state.event.profitMarkupPercent)],
      ["Eis-Sicherheitsniveau (%)", totals.ice.safetyLevel],
      ["Preis Cubes Eis (€/kg)", num(state.event.cubesPricePerKg)],
      ["Preis Crushed Ice (€/kg)", num(state.event.crushedPricePerKg)],
      ["Empfohlene Cubes-Menge (kg)", totals.ice.cubesRecommendedKg],
      ["Empfohlene Crushed-Menge (kg)", totals.ice.crushedRecommendedKg],
      ["Eiskosten", totals.ice.totalCost],
      ["Kostendeckender Preis pro Cocktail", totals.breakEvenPrice],
      ["Preis pro Cocktail mit Gewinn", totals.profitablePrice],
      ["Erwarteter Gewinn", totals.expectedProfit],
      ["Notiz", state.event.note],
    ];
  }

  function buildStaffRows(totals) {
    const rows = [
      ["Position", "Modus", "Anzahl", "Stunden", "Stundensatz", "Pauschale", "Summe"],
      [
        "Barkeeper",
        state.staff.bartenderFeeMode === "flat" ? "Pauschale" : "Pro Stunde",
        1,
        state.staff.bartenderFeeMode === "flat" ? "" : num(state.event.duration),
        state.staff.bartenderFeeMode === "flat" ? "" : num(state.staff.bartenderHourlyRate),
        state.staff.bartenderFeeMode === "flat" ? num(state.staff.bartenderFlatFee) : "",
        totals.bartenderCost,
      ],
    ];
    state.staff.additional.forEach((row) => {
      rows.push([
        row.role,
        "Pro Stunde",
        num(row.quantity),
        num(row.hours),
        num(row.hourlyRate),
        "",
        totals.staffRows.get(row.id) || 0,
      ]);
    });
    return rows;
  }

  function buildRecipeRows(totals) {
    const rows = [
      [
        "Cocktail",
        "Anteil (%)",
        "Geplante Drinks",
        "Glastyp",
        "Eissorte",
        "Eis Sicherheitsmenge (kg)",
        "Eiskosten",
        "Zutat",
        "Menge/Drink",
        "Einheit",
        "Gebindegröße",
        "Gebinde-Einheit",
        "Einkaufspreis",
        "Kosten/Drink",
        "Gesamtkosten",
      ],
    ];
    state.recipes.forEach((recipe) => {
      const recipeTotal = totals.recipeTotals.get(recipe.id);
      recipe.ingredients.forEach((ingredient) => {
        const ingredientTotal = recipeTotal?.ingredientTotals.get(ingredient.id);
        rows.push([
          recipe.name,
          num(recipe.sharePercent),
          recipeTotal?.plannedServings || 0,
          recipe.glassType,
          iceTypes.find((type) => type.value === recipe.iceType)?.label || recipe.iceType,
          recipeTotal?.ice.totalRecommendedKg || 0,
          recipeTotal?.ice.cost || 0,
          ingredient.name,
          num(ingredient.amount),
          ingredient.unit,
          num(ingredient.packageSize),
          ingredient.packageUnit,
          num(ingredient.packagePrice),
          ingredientTotal?.costPerDrink || 0,
          ingredientTotal?.totalCost || 0,
        ]);
      });
    });
    return rows;
  }

  function buildShoppingListRows(totals) {
    const items = new Map();

    state.recipes.forEach((recipe) => {
      const recipeTotal = totals.recipeTotals.get(recipe.id);
      const plannedServings = recipeTotal?.plannedServings || 0;

      recipe.ingredients.forEach((ingredient) => {
        if (isCentralizedIceIngredient(ingredient)) return;

        const totalAmount = num(ingredient.amount) * plannedServings;
        const key = [
          String(ingredient.name || "").trim().toLowerCase(),
          ingredient.unit,
          num(ingredient.packageSize),
          ingredient.packageUnit,
          num(ingredient.packagePrice),
        ].join("|");
        const existing =
          items.get(key) ||
          {
            name: ingredient.name || "Unbenannte Zutat",
            totalAmount: 0,
            unit: ingredient.unit,
            packageSize: num(ingredient.packageSize),
            packageUnit: ingredient.packageUnit,
            packagePrice: num(ingredient.packagePrice),
            recipeNames: new Set(),
          };

        existing.totalAmount += totalAmount;
        existing.recipeNames.add(recipe.name || "Unbenanntes Rezept");
        items.set(key, existing);
      });
    });

    const rows = [
      ["Einkaufsliste"],
      ["Kalkulation", state.event.name],
      ["Geplante Cocktails", totals.plannedDrinks],
      [],
      [
        "Kategorie",
        "Artikel",
        "Benötigte Menge",
        "Einheit",
        "Gebindegröße",
        "Gebinde-Einheit",
        "Gebinde kaufen",
        "Preis/Gebinde",
        "Verbrauchskosten",
        "Einkaufskosten aufgerundet",
        "Verwendet in",
      ],
    ];

    Array.from(items.values())
      .sort((a, b) => a.name.localeCompare(b.name, "de"))
      .forEach((item) => {
        const packageCount = calculatePackageCount(item.totalAmount, item.unit, item.packageSize, item.packageUnit);
        const exactCost = packageCount.exact * item.packagePrice;
        const roundedCost = packageCount.rounded * item.packagePrice;
        rows.push([
          "Zutat",
          item.name,
          item.totalAmount,
          item.unit,
          item.packageSize,
          item.packageUnit,
          packageCount.rounded,
          item.packagePrice,
          exactCost,
          roundedCost,
          Array.from(item.recipeNames).sort((a, b) => a.localeCompare(b, "de")).join(", "),
        ]);
      });

    if (totals.ice.cubesRecommendedKg > 0) {
      rows.push([
        "Eis",
        "Cubes Eis",
        totals.ice.cubesRecommendedKg,
        "kg",
        1,
        "kg",
        Math.ceil(totals.ice.cubesRecommendedKg),
        num(state.event.cubesPricePerKg),
        totals.ice.cubesCost,
        Math.ceil(totals.ice.cubesRecommendedKg) * num(state.event.cubesPricePerKg),
        "Zentrale Eisplanung",
      ]);
    }

    if (totals.ice.crushedRecommendedKg > 0) {
      rows.push([
        "Eis",
        "Crushed Ice",
        totals.ice.crushedRecommendedKg,
        "kg",
        1,
        "kg",
        Math.ceil(totals.ice.crushedRecommendedKg),
        num(state.event.crushedPricePerKg),
        totals.ice.crushedCost,
        Math.ceil(totals.ice.crushedRecommendedKg) * num(state.event.crushedPricePerKg),
        "Zentrale Eisplanung",
      ]);
    }

    const totalsStartRow = rows.length + 2;
    rows.push([]);
    rows.push(["Summe Verbrauchskosten", "", "", "", "", "", "", "", sumColumn(rows, 8), "", ""]);
    rows.push(["Summe Einkaufskosten aufgerundet", "", "", "", "", "", "", "", "", sumColumn(rows.slice(0, totalsStartRow - 1), 9), ""]);

    return rows;
  }

  function calculatePackageCount(totalAmount, unit, packageSize, packageUnit) {
    const totalBase = convertToBase(totalAmount, unit);
    const packageBase = convertToBase(packageSize, packageUnit);
    if (totalBase.kind !== packageBase.kind || packageBase.amount <= 0 || totalBase.kind === "unknown") {
      return { exact: 0, rounded: 0 };
    }
    const exact = totalBase.amount / packageBase.amount;
    return { exact, rounded: Math.ceil(exact) };
  }

  function sumColumn(rows, columnIndex) {
    return rows.reduce((sum, row) => {
      const value = row[columnIndex];
      return typeof value === "number" && Number.isFinite(value) ? sum + value : sum;
    }, 0);
  }

  function buildIceRows(totals) {
    const rows = [
      ["Eisplanung"],
      ["Sicherheitsniveau (%)", totals.ice.safetyLevel],
      ["Preis Cubes Eis (€/kg)", num(state.event.cubesPricePerKg)],
      ["Preis Crushed Ice (€/kg)", num(state.event.crushedPricePerKg)],
      [],
      ["Eissorte", "Erwartungswert (kg)", "Sicherheitsmenge (kg)", "Kosten"],
      ["Cubes", totals.ice.cubesExpectedKg, totals.ice.cubesRecommendedKg, totals.ice.cubesCost],
      ["Crushed", totals.ice.crushedExpectedKg, totals.ice.crushedRecommendedKg, totals.ice.crushedCost],
      ["Gesamt", totals.ice.totalExpectedKg, totals.ice.totalRecommendedKg, totals.ice.totalCost],
      [],
      ["Cocktail", "Eissorte", "Geplante Drinks", "Cubes erwartet (kg)", "Cubes sicher (kg)", "Crushed erwartet (kg)", "Crushed sicher (kg)", "Eiskosten"],
    ];
    state.recipes.forEach((recipe) => {
      const recipeTotal = totals.recipeTotals.get(recipe.id);
      rows.push([
        recipe.name,
        iceTypes.find((type) => type.value === recipe.iceType)?.label || recipe.iceType,
        recipeTotal?.plannedServings || 0,
        recipeTotal?.ice.cubesExpectedKg || 0,
        recipeTotal?.ice.cubesRecommendedKg || 0,
        recipeTotal?.ice.crushedExpectedKg || 0,
        recipeTotal?.ice.crushedRecommendedKg || 0,
        recipeTotal?.ice.cost || 0,
      ]);
    });
    return rows;
  }

  function buildEquipmentRows(totals) {
    const rows = [["Bereich", "Artikel", "Anzahl", "Mietpreis/Stück", "Summe"]];
    state.glasses.forEach((row) => rows.push(["Gläser", row.type, num(row.quantity), num(row.price), totals.glassRows.get(row.id) || 0]));
    state.equipment.forEach((row) => rows.push(["Barequipment", row.name, num(row.quantity), num(row.price), totals.equipmentRows.get(row.id) || 0]));
    rows.push(["Optional", "Mobile Bar/Theke", state.optionalEquipment.mobileBarEnabled ? 1 : 0, num(state.optionalEquipment.mobileBarCost), state.optionalEquipment.mobileBarEnabled ? num(state.optionalEquipment.mobileBarCost) : 0]);
    rows.push(["Optional", "Kühlung", state.optionalEquipment.coolingEnabled ? 1 : 0, num(state.optionalEquipment.coolingCost), state.optionalEquipment.coolingEnabled ? num(state.optionalEquipment.coolingCost) : 0]);
    rows.push(["Optional", "Beleuchtung", state.optionalEquipment.lightingEnabled ? 1 : 0, num(state.optionalEquipment.lightingCost), state.optionalEquipment.lightingEnabled ? num(state.optionalEquipment.lightingCost) : 0]);
    return rows;
  }

  function buildSideCostRows(totals) {
    const rows = [["Kostenart", "Beschreibung", "Betrag"]];
    state.sideCosts.forEach((row) => rows.push([row.type, row.description, totals.sideCostRows.get(row.id) || 0]));
    return rows;
  }

  function sanitizeFileName(value) {
    return String(value)
      .trim()
      .replace(/[\\/:*?"<>|]/g, "-")
      .replace(/\s+/g, "-")
      .toLowerCase()
      .slice(0, 80);
  }

  form.addEventListener("input", handleInput);
  form.addEventListener("change", handleInput);

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const addType = target.dataset.add;
    const removeType = target.dataset.remove;
    if (addType) addItem(addType, target.dataset.recipeId);
    if (removeType) removeItem(removeType, target.dataset.id, target.dataset.recipeId);
  });

  document.querySelector("#saveButton").addEventListener("click", saveCalculation);
  document.querySelector("#exportButton").addEventListener("click", exportWorkbook);
  document.querySelector("#loadButton").addEventListener("click", () => {
    loadCalculation(document.querySelector("#savedCalculations").value);
  });
  document.querySelector("#deleteButton").addEventListener("click", () => {
    const id = document.querySelector("#savedCalculations").value;
    if (id) deleteCalculation(id);
  });
  document.querySelector("#newCalculationButton").addEventListener("click", () => {
    state = createDefaultState();
    setStorageStatus("Neue Kalkulation gestartet.");
    renderAll();
  });

  state = normalizeState(state);
  renderAll();
})();
