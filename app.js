(function () {
  "use strict";

  const STORAGE_KEY = "barkeeper-calculations-v1";
  const DRAFT_KEY = "barkeeper-current-draft-v1";
  const LANGUAGE_KEY = "barkeeper-language-v1";
  const translations = {
    de: {
      "app.title": "Barkeeper Event-Kalkulation",
      "app.eyebrow": "Event-Angebot und interne Kalkulation",
      "language.label": "Sprache",
      "language.aria": "Sprache auswählen",
      "action.new": "Neu",
      "action.save": "Speichern",
      "action.exportPdf": "PDF exportieren",
      "action.exportExcel": "Excel exportieren",
      "action.load": "Laden",
      "action.deleteSelected": "Ausgewählte löschen",
      "action.addStaff": "Personal hinzufügen",
      "action.addRecipe": "Rezept hinzufügen",
      "action.addIngredient": "Zutat hinzufügen",
      "action.addGlass": "Glastyp hinzufügen",
      "action.addEquipment": "Equipment hinzufügen",
      "action.addSideCost": "Nebenkosten hinzufügen",
      "summary.aria": "Kostenübersicht",
      "summary.title": "Gesamtbudget",
      "summary.goods": "Wareneinsatz",
      "summary.cubesIce": "Eisbedarf Cubes",
      "summary.crushedIce": "Eisbedarf Crushed",
      "summary.iceCost": "Eiskosten",
      "summary.staff": "Personal",
      "summary.equipment": "Equipment/Miete",
      "summary.sideCosts": "Nebenkosten",
      "summary.buffer": "Puffer",
      "summary.breakEven": "Kostendeckend pro Cocktail",
      "summary.profitable": "Angebotspreis mit Gewinn",
      "summary.expectedProfit": "Erwarteter Gewinn",
      "saved.title": "Gespeicherte Kalkulationen",
      "saved.selectAria": "Gespeicherte Kalkulation auswählen",
      "saved.placeholder": "Auswahl",
      "saved.unsaved": "ungespeichert",
      "section.event.title": "Eventdaten",
      "section.event.description": "Grundwerte für Mengenplanung, Personalzeit und Exportbezeichnung.",
      "section.staff.title": "Personal",
      "section.staff.description": "Barkeeper-Honorar und zusätzliche Rollen mit Stundensätzen.",
      "section.recipes.title": "Getränke und Zutaten",
      "section.recipes.description": "Rezepte, Zutatenmengen pro Drink und Einkaufspreise pro Gebinde.",
      "section.equipment.title": "Equipment und Miete",
      "section.equipment.description": "Gläser, Barequipment, mobile Bar, Kühlung und Beleuchtung.",
      "section.glasses.title": "Gläser",
      "section.barEquipment.title": "Barequipment",
      "section.sideCosts.title": "Neben- und Logistikkosten",
      "section.sideCosts.description": "Aufbau, Transport, Wartezeiten, Verbrauchsmaterialien und Dekoration.",
      "field.calculationName": "Kalkulationsname",
      "field.calculationName.placeholder": "Sommerfest 2026",
      "field.guests": "Gästezahl",
      "field.duration": "Eventdauer (Stunden)",
      "field.cocktailsPerGuest": "Cocktails pro Gast",
      "field.bufferPercent": "Puffer Bruch/Schwund (%)",
      "field.profitMarkupPercent": "Gewinnaufschlag (%)",
      "field.note": "Steuer/Notiz",
      "field.note.placeholder": "z. B. Netto-Angebot",
      "field.plannedDrinks": "Geplante Cocktails gesamt",
      "field.breakEvenPrice": "Kostendeckender Preis pro Cocktail",
      "field.profitablePrice": "Preis pro Cocktail mit Gewinn",
      "field.iceSafetyLevel": "Eis-Sicherheitsniveau",
      "field.cubesPrice": "Preis Cubes Eis (€/kg)",
      "field.crushedPrice": "Preis Crushed Ice (€/kg)",
      "field.bartenderFee": "Barkeeper-Honorar",
      "field.bartenderHourlyRate": "Stundensatz Barkeeper (€)",
      "field.bartenderFlatFee": "Pauschale Barkeeper (€)",
      "field.bartenderCost": "Barkeeper-Kosten",
      "field.mobileBar": "Mobile Bar/Theke",
      "field.cooling": "Kühlung",
      "field.lighting": "Beleuchtung",
      "field.mobileBarCostAria": "Kosten mobile Bar",
      "field.coolingCostAria": "Kosten Kühlung",
      "field.lightingCostAria": "Kosten Beleuchtung",
      "option.hourly": "Pro Stunde",
      "option.flat": "Pauschale",
      "option.expected": "{value} % Erwartungswert",
      "option.safety": "{value} % Sicherheitsmenge",
      "table.role": "Rolle",
      "table.quantity": "Anzahl",
      "table.hours": "Stunden",
      "table.hourlyRate": "Stundensatz (€)",
      "table.total": "Summe",
      "table.glassType": "Glastyp",
      "table.rentalPriceEach": "Mietpreis/Stück (€)",
      "table.item": "Artikel",
      "table.costType": "Kostenart",
      "table.description": "Beschreibung",
      "table.amountEuro": "Betrag (€)",
      "recipe.empty": "Noch keine Rezepte angelegt.",
      "recipe.name": "Cocktailname",
      "recipe.share": "Anteil am Cocktailmix (%)",
      "recipe.plannedServings": "Geplante Drinks dieser Sorte",
      "recipe.glassType": "Glastyp",
      "recipe.iceType": "Eissorte",
      "recipe.plannedDrinks": "Geplante Drinks",
      "recipe.goods": "Wareneinsatz",
      "recipe.iceDemand": "Eisbedarf",
      "recipe.removeAria": "Rezept entfernen",
      "recipe.sliderTitle": "Maximal {count} Drinks, abhängig von den anderen Rezepten",
      "ingredient.name": "Zutat",
      "ingredient.amountPerDrink": "Menge/Drink",
      "ingredient.unit": "Einheit",
      "ingredient.packageSize": "Gebindegröße",
      "ingredient.packageUnit": "Gebinde-Einheit",
      "ingredient.purchasePrice": "Einkaufspreis (€)",
      "ingredient.costPerDrink": "Kosten/Drink",
      "ingredient.total": "Gesamt",
      "ingredient.empty": "Noch keine Zutaten für dieses Rezept.",
      "ingredient.add": "Zutat hinzufügen",
      "a11y.role": "Rolle",
      "a11y.quantity": "Anzahl",
      "a11y.hours": "Stunden",
      "a11y.hourlyRate": "Stundensatz",
      "a11y.removeStaff": "Personalzeile entfernen",
      "a11y.iceTypeFor": "Eissorte für {name}",
      "a11y.recipe": "Rezept",
      "a11y.ingredient": "Zutat",
      "a11y.amountPerDrink": "Menge pro Drink",
      "a11y.packageSize": "Gebindegröße",
      "a11y.packageUnit": "Gebinde-Einheit",
      "a11y.purchasePrice": "Einkaufspreis",
      "a11y.removeIngredient": "Zutat entfernen",
      "a11y.glassType": "Glastyp",
      "a11y.glassQuantity": "Glasanzahl",
      "a11y.glassRentalPrice": "Mietpreis Glas",
      "a11y.removeGlass": "Glaszeile entfernen",
      "a11y.equipment": "Equipment",
      "a11y.equipmentQuantity": "Equipmentanzahl",
      "a11y.equipmentRentalPrice": "Mietpreis Equipment",
      "a11y.removeEquipment": "Equipmentzeile entfernen",
      "a11y.costType": "Kostenart",
      "a11y.description": "Beschreibung",
      "a11y.amount": "Betrag",
      "a11y.removeSideCost": "Nebenkosten entfernen",
      "validation.guestsPositive": "Die Gästezahl muss größer als 0 sein.",
      "validation.durationPositive": "Die Eventdauer muss größer als 0 sein.",
      "validation.cocktailsNonNegative": "Cocktails pro Gast darf nicht negativ sein.",
      "validation.bufferNonNegative": "Der Puffer darf nicht negativ sein.",
      "validation.profitNonNegative": "Der Gewinnaufschlag darf nicht negativ sein.",
      "validation.cubesPriceNonNegative": "Der Preis für Cubes Eis darf nicht negativ sein.",
      "validation.crushedPriceNonNegative": "Der Preis für Crushed Ice darf nicht negativ sein.",
      "validation.iceSafetyInvalid": "Das Eis-Sicherheitsniveau muss 50 %, 80 %, 90 % oder 95 % sein.",
      "validation.recipeRequired": "Für geplante Cocktails muss mindestens ein Rezept angelegt sein.",
      "validation.shareTotal": "Die Rezeptanteile müssen zusammen 100 % ergeben. Aktuell sind es {share} %.",
      "validation.recipeNameRequired": "Rezept {index} benötigt einen Namen.",
      "validation.recipeIceType": "Rezept \"{name}\" benötigt eine gültige Eissorte.",
      "validation.recipeShareNonNegative": "Der Anteil für Rezept \"{name}\" darf nicht negativ sein.",
      "validation.recipeIngredientRequired": "Rezept \"{name}\" benötigt mindestens eine Zutat.",
      "validation.unnamedIngredientWarning": "Eine Zutat in \"{recipe}\" hat keinen Namen.",
      "validation.ingredientAmountNonNegative": "{label}: Die Menge pro Drink darf nicht negativ sein.",
      "validation.ingredientPriceNonNegative": "{label}: Der Einkaufspreis darf nicht negativ sein.",
      "validation.packageSizePositive": "{label}: Die Gebindegröße muss größer als 0 sein.",
      "validation.unitMismatch": "{label}: Mengeneinheit und Gebindeeinheit passen nicht zusammen.",
      "validation.staffQuantity": "Personalzeile {index}: Anzahl darf nicht negativ sein.",
      "validation.staffHours": "Personalzeile {index}: Stunden dürfen nicht negativ sein.",
      "validation.staffRate": "Personalzeile {index}: Stundensatz darf nicht negativ sein.",
      "validation.bartenderFees": "Barkeeper-Honorarwerte dürfen nicht negativ sein.",
      "validation.glassQuantity": "Glaszeile {index}: Anzahl darf nicht negativ sein.",
      "validation.glassPrice": "Glaszeile {index}: Mietpreis darf nicht negativ sein.",
      "validation.equipmentQuantity": "Equipmentzeile {index}: Anzahl darf nicht negativ sein.",
      "validation.equipmentPrice": "Equipmentzeile {index}: Mietpreis darf nicht negativ sein.",
      "validation.optionalEquipment": "Optionale Equipmentkosten dürfen nicht negativ sein.",
      "validation.sideCostAmount": "Nebenkostenzeile {index}: Betrag darf nicht negativ sein.",
      "validation.check": "Bitte prüfen:",
      "validation.notice": "Hinweis:",
      "status.saved": "Kalkulation gespeichert.",
      "status.saveFailed": "Speichern fehlgeschlagen: {message}",
      "status.noSelection": "Keine gespeicherte Kalkulation ausgewählt.",
      "status.loaded": "Kalkulation geladen.",
      "status.loadFailed": "Laden fehlgeschlagen: {message}",
      "status.deleted": "Kalkulation gelöscht.",
      "status.deleteFailed": "Löschen fehlgeschlagen: {message}",
      "status.draftFailed": "Entwurf konnte nicht automatisch gespeichert werden.",
      "status.exportStopped": "Export gestoppt: Bitte behebe zuerst die Validierungsfehler.",
      "status.xlsxMissing": "Excel-Bibliothek konnte nicht geladen werden. Bitte Internetverbindung prüfen und erneut versuchen.",
      "status.xlsxCreated": "Excel-Datei wurde erstellt.",
      "status.exportFailed": "Export fehlgeschlagen: {message}",
      "status.pdfStopped": "PDF-Export gestoppt: Bitte behebe zuerst die Validierungsfehler.",
      "status.pdfPopupBlocked": "PDF-Export konnte nicht geöffnet werden. Bitte Pop-ups für diese Seite erlauben.",
      "status.pdfOpened": "PDF-Zusammenfassung wurde geöffnet.",
      "status.newStarted": "Neue Kalkulation gestartet.",
      "default.calculationName": "Neue Barkeeper-Kalkulation",
      "default.note": "Netto-Kalkulation",
      "default.serviceStaff": "Servicekraft",
      "default.limeJuice": "Limettensaft",
      "default.saltGarnish": "Salz/Garnitur",
      "default.lemonJuice": "Zitronensaft",
      "default.simpleSyrup": "Zuckersirup",
      "default.basil": "Basilikum",
      "default.wineGlass": "Weinglas",
      "default.barSpoon": "Barlöffel",
      "default.tongs": "Zangen",
      "default.cuttingBoard": "Schneidbrett",
      "default.knife": "Messer",
      "default.iceBin": "Eisbehälter",
      "default.strainer": "Seiher",
      "default.setupBreakdown": "Aufbau und Abbau",
      "default.transport": "Transport/Anfahrt",
      "default.waitingTimes": "Wartezeiten",
      "default.consumables": "Verbrauchsmaterialien",
      "default.consumablesDescription": "Servietten, Strohhalme, Müllbeutel, Reinigung",
      "default.decoration": "Dekoration",
      "default.calculationDateName": "Kalkulation {date}",
      "default.unnamedIngredient": "Zutat {index}",
      "default.unnamedRecipe": "Unbenanntes Rezept",
      "default.unnamedIngredientName": "Unbenannte Zutat",
      "default.extraStaff": "Zusatzpersonal",
      "unit.pieces": "Stk",
      "ice.none": "Kein Eis",
      "ice.cubes": "Cubes",
      "ice.crushed": "Crushed",
      "ice.both": "Beides",
      "export.sheet.summary": "Übersicht",
      "export.sheet.event": "Eventdaten",
      "export.sheet.staff": "Personal",
      "export.sheet.recipes": "Rezepte",
      "export.sheet.shoppingList": "Einkaufsliste",
      "export.sheet.ice": "Eisplanung",
      "export.sheet.equipment": "Equipment",
      "export.sheet.sideCosts": "Nebenkosten",
      "export.fileFallback": "barkeeper-kalkulation",
      "excel.title": "Barkeeper Event-Kalkulation",
      "excel.calculationName": "Kalkulationsname",
      "excel.exportDate": "Exportdatum",
      "excel.costArea": "Kostenbereich",
      "excel.amount": "Betrag",
      "excel.goodsIngredients": "Wareneinsatz Zutaten",
      "excel.iceCosts": "Eiskosten",
      "excel.goodsTotal": "Gesamtwareneinsatz",
      "excel.staffTotal": "Gesamtpersonalkosten",
      "excel.equipmentTotal": "Gesamtequipment- und Mietkosten",
      "excel.sideCostsTotal": "Summe aller Nebenkosten",
      "excel.bufferWithPercent": "Puffer ({value} %)",
      "excel.grandTotal": "Gesamtbudget",
      "excel.priceCalculation": "Preiskalkulation",
      "excel.breakEven": "Kostendeckender Preis pro Cocktail",
      "excel.profitableWithMarkup": "Angebotspreis pro Cocktail mit {value} % Gewinnaufschlag",
      "excel.expectedProfit": "Erwarteter Gewinn bei diesem Angebotspreis",
      "excel.field": "Feld",
      "excel.value": "Wert",
      "excel.guests": "Gästezahl",
      "excel.duration": "Eventdauer (Stunden)",
      "excel.cocktailsPerGuest": "Cocktails pro Gast",
      "excel.plannedDrinks": "Geplante Cocktails gesamt",
      "excel.bufferPercent": "Puffer Bruch/Schwund (%)",
      "excel.profitPercent": "Gewinnaufschlag (%)",
      "excel.iceSafetyPercent": "Eis-Sicherheitsniveau (%)",
      "excel.cubesPrice": "Preis Cubes Eis (€/kg)",
      "excel.crushedPrice": "Preis Crushed Ice (€/kg)",
      "excel.cubesRecommended": "Empfohlene Cubes-Menge (kg)",
      "excel.crushedRecommended": "Empfohlene Crushed-Menge (kg)",
      "excel.priceWithProfit": "Preis pro Cocktail mit Gewinn",
      "excel.expectedProfitShort": "Erwarteter Gewinn",
      "excel.note": "Notiz",
      "excel.position": "Position",
      "excel.mode": "Modus",
      "excel.quantity": "Anzahl",
      "excel.hours": "Stunden",
      "excel.hourlyRate": "Stundensatz",
      "excel.flatFee": "Pauschale",
      "excel.sum": "Summe",
      "excel.bartender": "Barkeeper",
      "excel.hourly": "Pro Stunde",
      "excel.flat": "Pauschale",
      "excel.cocktail": "Cocktail",
      "excel.sharePercent": "Anteil (%)",
      "excel.glassType": "Glastyp",
      "excel.iceType": "Eissorte",
      "excel.iceSafetyKg": "Eis Sicherheitsmenge (kg)",
      "excel.ingredient": "Zutat",
      "excel.amountPerDrink": "Menge/Drink",
      "excel.unit": "Einheit",
      "excel.packageSize": "Gebindegröße",
      "excel.packageUnit": "Gebinde-Einheit",
      "excel.purchasePrice": "Einkaufspreis",
      "excel.costPerDrink": "Kosten/Drink",
      "excel.totalCost": "Gesamtkosten",
      "excel.shoppingTitle": "Einkaufsliste",
      "excel.calculation": "Kalkulation",
      "excel.category": "Kategorie",
      "excel.item": "Artikel",
      "excel.neededAmount": "Benötigte Menge",
      "excel.packagesToBuy": "Gebinde kaufen",
      "excel.pricePerPackage": "Preis/Gebinde",
      "excel.consumptionCosts": "Verbrauchskosten",
      "excel.roundedPurchaseCosts": "Einkaufskosten aufgerundet",
      "excel.usedIn": "Verwendet in",
      "excel.ingredientCategory": "Zutat",
      "excel.iceCategory": "Eis",
      "excel.cubesIce": "Cubes Eis",
      "excel.crushedIce": "Crushed Ice",
      "excel.centralIcePlanning": "Zentrale Eisplanung",
      "excel.consumptionCostsTotal": "Summe Verbrauchskosten",
      "excel.roundedPurchaseCostsTotal": "Summe Einkaufskosten aufgerundet",
      "excel.icePlanning": "Eisplanung",
      "excel.safetyLevelPercent": "Sicherheitsniveau (%)",
      "excel.iceExpectedKg": "Erwartungswert (kg)",
      "excel.safetyAmountKg": "Sicherheitsmenge (kg)",
      "excel.costs": "Kosten",
      "excel.total": "Gesamt",
      "excel.cubesExpected": "Cubes erwartet (kg)",
      "excel.cubesSafe": "Cubes sicher (kg)",
      "excel.crushedExpected": "Crushed erwartet (kg)",
      "excel.crushedSafe": "Crushed sicher (kg)",
      "excel.area": "Bereich",
      "excel.rentalPriceEach": "Mietpreis/Stück",
      "excel.glasses": "Gläser",
      "excel.barEquipment": "Barequipment",
      "excel.optional": "Optional",
      "excel.mobileBar": "Mobile Bar/Theke",
      "excel.cooling": "Kühlung",
      "excel.lighting": "Beleuchtung",
      "excel.costType": "Kostenart",
      "excel.description": "Beschreibung",
      "pdf.documentTitleSuffix": "Zusammenfassung",
      "pdf.costIngredientsIce": "Zutaten und Eis",
      "pdf.costStaffDescription": "Barkeeper und Zusatzpersonal",
      "pdf.costEquipmentDescription": "Gläser, Barequipment und Optionen",
      "pdf.costSideCostsDescription": "Logistik und sonstige Kosten",
      "pdf.costBufferDescription": "Bruch, Schwund und Reserve",
      "pdf.meta": "{guests} Gäste · {duration} Stunden · {drinks} geplante Cocktails",
      "pdf.exportedAt": "Exportiert am {date} · {note}",
      "pdf.breakEvenMetric": "Kostendeckend/Cocktail",
      "pdf.profitableMetric": "Angebot/Cocktail",
      "pdf.iceTotalMetric": "Eis gesamt",
      "pdf.costStructure": "Kostenstruktur",
      "pdf.eventData": "Eventdaten",
      "pdf.cocktailMix": "Cocktailmix",
      "pdf.share": "Anteil",
      "pdf.drinks": "Drinks",
      "pdf.glass": "Glas",
      "pdf.ice": "Eis",
      "pdf.scope": "Umfang",
      "pdf.equipmentSideCosts": "Equipment und Nebenkosten",
      "pdf.equipmentTotal": "Equipment/Miete gesamt",
      "pdf.sideCostsTotal": "Nebenkosten gesamt",
      "pdf.shoppingIce": "Einkauf und Eis",
      "pdf.needed": "Benötigt",
      "pdf.package": "Gebinde",
      "pdf.consumption": "Verbrauch",
      "pdf.purchase": "Einkauf",
      "pdf.footer": "Zusammenfassung auf Basis der aktuellen Browser-Kalkulation. Alle Beträge in Euro.",
      "format.percent": "{value} %",
    },
    en: {
      "app.title": "Bartender Event Calculator",
      "app.eyebrow": "Event quote and internal calculation",
      "language.label": "Language",
      "language.aria": "Select language",
      "action.new": "New",
      "action.save": "Save",
      "action.exportPdf": "Export PDF",
      "action.exportExcel": "Export Excel",
      "action.load": "Load",
      "action.deleteSelected": "Delete selected",
      "action.addStaff": "Add staff",
      "action.addRecipe": "Add recipe",
      "action.addIngredient": "Add ingredient",
      "action.addGlass": "Add glass type",
      "action.addEquipment": "Add equipment",
      "action.addSideCost": "Add side cost",
      "summary.aria": "Cost overview",
      "summary.title": "Total budget",
      "summary.goods": "Cost of goods",
      "summary.cubesIce": "Cubes ice demand",
      "summary.crushedIce": "Crushed ice demand",
      "summary.iceCost": "Ice costs",
      "summary.staff": "Staff",
      "summary.equipment": "Equipment/rental",
      "summary.sideCosts": "Side costs",
      "summary.buffer": "Buffer",
      "summary.breakEven": "Break-even per cocktail",
      "summary.profitable": "Offer price with profit",
      "summary.expectedProfit": "Expected profit",
      "saved.title": "Saved calculations",
      "saved.selectAria": "Select saved calculation",
      "saved.placeholder": "Select",
      "saved.unsaved": "unsaved",
      "section.event.title": "Event data",
      "section.event.description": "Base values for quantity planning, staff time, and export naming.",
      "section.staff.title": "Staff",
      "section.staff.description": "Bartender fee and additional roles with hourly rates.",
      "section.recipes.title": "Drinks and ingredients",
      "section.recipes.description": "Recipes, ingredient quantities per drink, and purchase prices per package.",
      "section.equipment.title": "Equipment and rental",
      "section.equipment.description": "Glassware, bar equipment, mobile bar, cooling, and lighting.",
      "section.glasses.title": "Glassware",
      "section.barEquipment.title": "Bar equipment",
      "section.sideCosts.title": "Side and logistics costs",
      "section.sideCosts.description": "Setup, transport, waiting time, consumables, and decoration.",
      "field.calculationName": "Calculation name",
      "field.calculationName.placeholder": "Summer party 2026",
      "field.guests": "Guest count",
      "field.duration": "Event duration (hours)",
      "field.cocktailsPerGuest": "Cocktails per guest",
      "field.bufferPercent": "Breakage/shrinkage buffer (%)",
      "field.profitMarkupPercent": "Profit markup (%)",
      "field.note": "Tax/note",
      "field.note.placeholder": "e.g. net quote",
      "field.plannedDrinks": "Planned cocktails total",
      "field.breakEvenPrice": "Break-even price per cocktail",
      "field.profitablePrice": "Price per cocktail with profit",
      "field.iceSafetyLevel": "Ice safety level",
      "field.cubesPrice": "Cubes ice price (€/kg)",
      "field.crushedPrice": "Crushed ice price (€/kg)",
      "field.bartenderFee": "Bartender fee",
      "field.bartenderHourlyRate": "Bartender hourly rate (€)",
      "field.bartenderFlatFee": "Bartender flat fee (€)",
      "field.bartenderCost": "Bartender costs",
      "field.mobileBar": "Mobile bar/counter",
      "field.cooling": "Cooling",
      "field.lighting": "Lighting",
      "field.mobileBarCostAria": "Mobile bar costs",
      "field.coolingCostAria": "Cooling costs",
      "field.lightingCostAria": "Lighting costs",
      "option.hourly": "Hourly",
      "option.flat": "Flat fee",
      "option.expected": "{value}% expected value",
      "option.safety": "{value}% safety amount",
      "table.role": "Role",
      "table.quantity": "Quantity",
      "table.hours": "Hours",
      "table.hourlyRate": "Hourly rate (€)",
      "table.total": "Total",
      "table.glassType": "Glass type",
      "table.rentalPriceEach": "Rental price/item (€)",
      "table.item": "Item",
      "table.costType": "Cost type",
      "table.description": "Description",
      "table.amountEuro": "Amount (€)",
      "recipe.empty": "No recipes added yet.",
      "recipe.name": "Cocktail name",
      "recipe.share": "Share of cocktail mix (%)",
      "recipe.plannedServings": "Planned drinks of this type",
      "recipe.glassType": "Glass type",
      "recipe.iceType": "Ice type",
      "recipe.plannedDrinks": "Planned drinks",
      "recipe.goods": "Cost of goods",
      "recipe.iceDemand": "Ice demand",
      "recipe.removeAria": "Remove recipe",
      "recipe.sliderTitle": "Maximum {count} drinks, depending on the other recipes",
      "ingredient.name": "Ingredient",
      "ingredient.amountPerDrink": "Amount/drink",
      "ingredient.unit": "Unit",
      "ingredient.packageSize": "Package size",
      "ingredient.packageUnit": "Package unit",
      "ingredient.purchasePrice": "Purchase price (€)",
      "ingredient.costPerDrink": "Cost/drink",
      "ingredient.total": "Total",
      "ingredient.empty": "No ingredients for this recipe yet.",
      "ingredient.add": "Add ingredient",
      "a11y.role": "Role",
      "a11y.quantity": "Quantity",
      "a11y.hours": "Hours",
      "a11y.hourlyRate": "Hourly rate",
      "a11y.removeStaff": "Remove staff row",
      "a11y.iceTypeFor": "Ice type for {name}",
      "a11y.recipe": "recipe",
      "a11y.ingredient": "Ingredient",
      "a11y.amountPerDrink": "Amount per drink",
      "a11y.packageSize": "Package size",
      "a11y.packageUnit": "Package unit",
      "a11y.purchasePrice": "Purchase price",
      "a11y.removeIngredient": "Remove ingredient",
      "a11y.glassType": "Glass type",
      "a11y.glassQuantity": "Glass quantity",
      "a11y.glassRentalPrice": "Glass rental price",
      "a11y.removeGlass": "Remove glass row",
      "a11y.equipment": "Equipment",
      "a11y.equipmentQuantity": "Equipment quantity",
      "a11y.equipmentRentalPrice": "Equipment rental price",
      "a11y.removeEquipment": "Remove equipment row",
      "a11y.costType": "Cost type",
      "a11y.description": "Description",
      "a11y.amount": "Amount",
      "a11y.removeSideCost": "Remove side cost",
      "validation.guestsPositive": "Guest count must be greater than 0.",
      "validation.durationPositive": "Event duration must be greater than 0.",
      "validation.cocktailsNonNegative": "Cocktails per guest cannot be negative.",
      "validation.bufferNonNegative": "Buffer cannot be negative.",
      "validation.profitNonNegative": "Profit markup cannot be negative.",
      "validation.cubesPriceNonNegative": "Cubes ice price cannot be negative.",
      "validation.crushedPriceNonNegative": "Crushed ice price cannot be negative.",
      "validation.iceSafetyInvalid": "Ice safety level must be 50%, 80%, 90%, or 95%.",
      "validation.recipeRequired": "At least one recipe is required for planned cocktails.",
      "validation.shareTotal": "Recipe shares must add up to 100%. Current total is {share}%.",
      "validation.recipeNameRequired": "Recipe {index} needs a name.",
      "validation.recipeIceType": "Recipe \"{name}\" needs a valid ice type.",
      "validation.recipeShareNonNegative": "The share for recipe \"{name}\" cannot be negative.",
      "validation.recipeIngredientRequired": "Recipe \"{name}\" needs at least one ingredient.",
      "validation.unnamedIngredientWarning": "An ingredient in \"{recipe}\" has no name.",
      "validation.ingredientAmountNonNegative": "{label}: Amount per drink cannot be negative.",
      "validation.ingredientPriceNonNegative": "{label}: Purchase price cannot be negative.",
      "validation.packageSizePositive": "{label}: Package size must be greater than 0.",
      "validation.unitMismatch": "{label}: Amount unit and package unit do not match.",
      "validation.staffQuantity": "Staff row {index}: quantity cannot be negative.",
      "validation.staffHours": "Staff row {index}: hours cannot be negative.",
      "validation.staffRate": "Staff row {index}: hourly rate cannot be negative.",
      "validation.bartenderFees": "Bartender fee values cannot be negative.",
      "validation.glassQuantity": "Glass row {index}: quantity cannot be negative.",
      "validation.glassPrice": "Glass row {index}: rental price cannot be negative.",
      "validation.equipmentQuantity": "Equipment row {index}: quantity cannot be negative.",
      "validation.equipmentPrice": "Equipment row {index}: rental price cannot be negative.",
      "validation.optionalEquipment": "Optional equipment costs cannot be negative.",
      "validation.sideCostAmount": "Side cost row {index}: amount cannot be negative.",
      "validation.check": "Please check:",
      "validation.notice": "Note:",
      "status.saved": "Calculation saved.",
      "status.saveFailed": "Save failed: {message}",
      "status.noSelection": "No saved calculation selected.",
      "status.loaded": "Calculation loaded.",
      "status.loadFailed": "Load failed: {message}",
      "status.deleted": "Calculation deleted.",
      "status.deleteFailed": "Delete failed: {message}",
      "status.draftFailed": "Draft could not be saved automatically.",
      "status.exportStopped": "Export stopped: please fix the validation errors first.",
      "status.xlsxMissing": "Excel library could not be loaded. Please check your internet connection and try again.",
      "status.xlsxCreated": "Excel file was created.",
      "status.exportFailed": "Export failed: {message}",
      "status.pdfStopped": "PDF export stopped: please fix the validation errors first.",
      "status.pdfPopupBlocked": "PDF export could not be opened. Please allow pop-ups for this page.",
      "status.pdfOpened": "PDF summary was opened.",
      "status.newStarted": "New calculation started.",
      "default.calculationName": "New bartender calculation",
      "default.note": "Net calculation",
      "default.serviceStaff": "Service staff",
      "default.limeJuice": "Lime juice",
      "default.saltGarnish": "Salt/garnish",
      "default.lemonJuice": "Lemon juice",
      "default.simpleSyrup": "Simple syrup",
      "default.basil": "Basil",
      "default.wineGlass": "Wine glass",
      "default.barSpoon": "Bar spoon",
      "default.tongs": "Tongs",
      "default.cuttingBoard": "Cutting board",
      "default.knife": "Knife",
      "default.iceBin": "Ice bin",
      "default.strainer": "Strainer",
      "default.setupBreakdown": "Setup and teardown",
      "default.transport": "Transport/travel",
      "default.waitingTimes": "Waiting time",
      "default.consumables": "Consumables",
      "default.consumablesDescription": "Napkins, straws, trash bags, cleaning",
      "default.decoration": "Decoration",
      "default.calculationDateName": "Calculation {date}",
      "default.unnamedIngredient": "Ingredient {index}",
      "default.unnamedRecipe": "Unnamed recipe",
      "default.unnamedIngredientName": "Unnamed ingredient",
      "default.extraStaff": "Additional staff",
      "unit.pieces": "pcs",
      "ice.none": "No ice",
      "ice.cubes": "Cubes",
      "ice.crushed": "Crushed",
      "ice.both": "Both",
      "export.sheet.summary": "Summary",
      "export.sheet.event": "Event data",
      "export.sheet.staff": "Staff",
      "export.sheet.recipes": "Recipes",
      "export.sheet.shoppingList": "Shopping list",
      "export.sheet.ice": "Ice planning",
      "export.sheet.equipment": "Equipment",
      "export.sheet.sideCosts": "Side costs",
      "export.fileFallback": "bartender-calculation",
      "excel.title": "Bartender Event Calculator",
      "excel.calculationName": "Calculation name",
      "excel.exportDate": "Export date",
      "excel.costArea": "Cost area",
      "excel.amount": "Amount",
      "excel.goodsIngredients": "Ingredient cost of goods",
      "excel.iceCosts": "Ice costs",
      "excel.goodsTotal": "Total cost of goods",
      "excel.staffTotal": "Total staff costs",
      "excel.equipmentTotal": "Total equipment and rental costs",
      "excel.sideCostsTotal": "Total side costs",
      "excel.bufferWithPercent": "Buffer ({value}%)",
      "excel.grandTotal": "Total budget",
      "excel.priceCalculation": "Price calculation",
      "excel.breakEven": "Break-even price per cocktail",
      "excel.profitableWithMarkup": "Offer price per cocktail with {value}% profit markup",
      "excel.expectedProfit": "Expected profit at this offer price",
      "excel.field": "Field",
      "excel.value": "Value",
      "excel.guests": "Guest count",
      "excel.duration": "Event duration (hours)",
      "excel.cocktailsPerGuest": "Cocktails per guest",
      "excel.plannedDrinks": "Planned cocktails total",
      "excel.bufferPercent": "Breakage/shrinkage buffer (%)",
      "excel.profitPercent": "Profit markup (%)",
      "excel.iceSafetyPercent": "Ice safety level (%)",
      "excel.cubesPrice": "Cubes ice price (€/kg)",
      "excel.crushedPrice": "Crushed ice price (€/kg)",
      "excel.cubesRecommended": "Recommended cubes amount (kg)",
      "excel.crushedRecommended": "Recommended crushed amount (kg)",
      "excel.priceWithProfit": "Price per cocktail with profit",
      "excel.expectedProfitShort": "Expected profit",
      "excel.note": "Note",
      "excel.position": "Position",
      "excel.mode": "Mode",
      "excel.quantity": "Quantity",
      "excel.hours": "Hours",
      "excel.hourlyRate": "Hourly rate",
      "excel.flatFee": "Flat fee",
      "excel.sum": "Sum",
      "excel.bartender": "Bartender",
      "excel.hourly": "Hourly",
      "excel.flat": "Flat fee",
      "excel.cocktail": "Cocktail",
      "excel.sharePercent": "Share (%)",
      "excel.glassType": "Glass type",
      "excel.iceType": "Ice type",
      "excel.iceSafetyKg": "Ice safety amount (kg)",
      "excel.ingredient": "Ingredient",
      "excel.amountPerDrink": "Amount/drink",
      "excel.unit": "Unit",
      "excel.packageSize": "Package size",
      "excel.packageUnit": "Package unit",
      "excel.purchasePrice": "Purchase price",
      "excel.costPerDrink": "Cost/drink",
      "excel.totalCost": "Total costs",
      "excel.shoppingTitle": "Shopping list",
      "excel.calculation": "Calculation",
      "excel.category": "Category",
      "excel.item": "Item",
      "excel.neededAmount": "Needed amount",
      "excel.packagesToBuy": "Packages to buy",
      "excel.pricePerPackage": "Price/package",
      "excel.consumptionCosts": "Consumption costs",
      "excel.roundedPurchaseCosts": "Rounded purchase costs",
      "excel.usedIn": "Used in",
      "excel.ingredientCategory": "Ingredient",
      "excel.iceCategory": "Ice",
      "excel.cubesIce": "Cubes ice",
      "excel.crushedIce": "Crushed ice",
      "excel.centralIcePlanning": "Central ice planning",
      "excel.consumptionCostsTotal": "Total consumption costs",
      "excel.roundedPurchaseCostsTotal": "Total rounded purchase costs",
      "excel.icePlanning": "Ice planning",
      "excel.safetyLevelPercent": "Safety level (%)",
      "excel.iceExpectedKg": "Expected amount (kg)",
      "excel.safetyAmountKg": "Safety amount (kg)",
      "excel.costs": "Costs",
      "excel.total": "Total",
      "excel.cubesExpected": "Cubes expected (kg)",
      "excel.cubesSafe": "Cubes safe (kg)",
      "excel.crushedExpected": "Crushed expected (kg)",
      "excel.crushedSafe": "Crushed safe (kg)",
      "excel.area": "Area",
      "excel.rentalPriceEach": "Rental price/item",
      "excel.glasses": "Glassware",
      "excel.barEquipment": "Bar equipment",
      "excel.optional": "Optional",
      "excel.mobileBar": "Mobile bar/counter",
      "excel.cooling": "Cooling",
      "excel.lighting": "Lighting",
      "excel.costType": "Cost type",
      "excel.description": "Description",
      "pdf.documentTitleSuffix": "summary",
      "pdf.costIngredientsIce": "Ingredients and ice",
      "pdf.costStaffDescription": "Bartender and additional staff",
      "pdf.costEquipmentDescription": "Glassware, bar equipment, and options",
      "pdf.costSideCostsDescription": "Logistics and other costs",
      "pdf.costBufferDescription": "Breakage, shrinkage, and reserve",
      "pdf.meta": "{guests} guests · {duration} hours · {drinks} planned cocktails",
      "pdf.exportedAt": "Exported on {date} · {note}",
      "pdf.breakEvenMetric": "Break-even/cocktail",
      "pdf.profitableMetric": "Offer/cocktail",
      "pdf.iceTotalMetric": "Ice total",
      "pdf.costStructure": "Cost structure",
      "pdf.eventData": "Event data",
      "pdf.cocktailMix": "Cocktail mix",
      "pdf.share": "Share",
      "pdf.drinks": "Drinks",
      "pdf.glass": "Glass",
      "pdf.ice": "Ice",
      "pdf.scope": "Scope",
      "pdf.equipmentSideCosts": "Equipment and side costs",
      "pdf.equipmentTotal": "Equipment/rental total",
      "pdf.sideCostsTotal": "Side costs total",
      "pdf.shoppingIce": "Shopping and ice",
      "pdf.needed": "Needed",
      "pdf.package": "Package",
      "pdf.consumption": "Consumption",
      "pdf.purchase": "Purchase",
      "pdf.footer": "Summary based on the current browser calculation. All amounts in euros.",
      "format.percent": "{value}%",
    },
  };
  const units = ["ml", "cl", "l", "g", "kg", "Stk"];
  const supportedLanguages = Object.keys(translations);
  let currentLanguage = getInitialLanguage();
  let currencyFormat;
  let numberFormat;
  updateFormatters();

  const iceTypes = [
    { value: "none", labelKey: "ice.none" },
    { value: "cubes", labelKey: "ice.cubes" },
    { value: "crushed", labelKey: "ice.crushed" },
    { value: "both", labelKey: "ice.both" },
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

  let state = loadDraft() || createDefaultState();

  const form = document.querySelector("#calculatorForm");
  const validationErrors = document.querySelector("#validationErrors");
  const storageStatus = document.querySelector("#storageStatus");

  function getInitialLanguage() {
    try {
      const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
      if (supportedLanguages.includes(savedLanguage)) return savedLanguage;
    } catch {
      // Fall back to browser language if localStorage is unavailable.
    }
    const browserLanguage = (navigator.language || "").slice(0, 2).toLowerCase();
    return supportedLanguages.includes(browserLanguage) ? browserLanguage : "de";
  }

  function getLocale() {
    return currentLanguage === "en" ? "en-US" : "de-DE";
  }

  function updateFormatters() {
    const locale = currentLanguage === "en" ? "en-US" : "de-DE";
    currencyFormat = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "EUR",
    });
    numberFormat = new Intl.NumberFormat(locale, {
      maximumFractionDigits: 1,
    });
  }

  function t(key, replacements = {}) {
    const dictionary = translations[currentLanguage] || translations.de;
    const fallback = translations.de[key] || key;
    const template = dictionary[key] || fallback;
    return Object.entries(replacements).reduce((text, [name, value]) => {
      return text.replaceAll(`{${name}}`, value);
    }, template);
  }

  function translateStaticDom() {
    document.documentElement.lang = currentLanguage;
    document.title = t("app.title");
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const replacements = element.dataset.i18nValue ? { value: element.dataset.i18nValue } : {};
      element.textContent = t(element.dataset.i18n, replacements);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
    });
    const languageSelect = document.querySelector("#languageSelect");
    if (languageSelect) languageSelect.value = currentLanguage;
  }

  function setLanguage(language) {
    if (!supportedLanguages.includes(language) || language === currentLanguage) return;
    currentLanguage = language;
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // Language switching still works for the current session.
    }
    updateFormatters();
    renderAll();
  }

  function formatDate(value, options) {
    return new Date(value).toLocaleString(getLocale(), options);
  }

  function formatUnit(unit) {
    return unit === "Stk" ? t("unit.pieces") : unit;
  }

  function getIceTypeLabel(value) {
    const iceType = iceTypes.find((type) => type.value === value);
    return iceType ? t(iceType.labelKey) : value;
  }

  function createStaticDefaults() {
    return {
      glasses: [
        { type: "Tumbler", quantity: 0, price: 0 },
        { type: "Coupette", quantity: 0, price: 0 },
        { type: "Longdrink", quantity: 0, price: 0 },
        { type: t("default.wineGlass"), quantity: 0, price: 0 },
      ],
      equipment: [
        { name: "Shaker", quantity: 1, price: 0 },
        { name: "Jigger", quantity: 1, price: 0 },
        { name: t("default.barSpoon"), quantity: 1, price: 0 },
        { name: t("default.tongs"), quantity: 1, price: 0 },
        { name: t("default.cuttingBoard"), quantity: 1, price: 0 },
        { name: t("default.knife"), quantity: 1, price: 0 },
        { name: t("default.iceBin"), quantity: 1, price: 0 },
        { name: t("default.strainer"), quantity: 1, price: 0 },
      ],
      sideCosts: [
        { type: t("default.setupBreakdown"), description: "", amount: 0 },
        { type: t("default.transport"), description: "", amount: 0 },
        { type: t("default.waitingTimes"), description: "", amount: 0 },
        { type: t("default.consumables"), description: t("default.consumablesDescription"), amount: 0 },
        { type: t("default.decoration"), description: "", amount: 0 },
      ],
    };
  }

  function createDefaultState() {
    const staticDefaults = createStaticDefaults();
    return {
      id: createId(),
      savedAt: "",
      event: {
        name: t("default.calculationName"),
        guests: 80,
        duration: 6,
        cocktailsPerGuest: 3,
        bufferPercent: 8,
        profitMarkupPercent: 20,
        iceSafetyLevel: 90,
        cubesPricePerKg: 1.8,
        crushedPricePerKg: 2.2,
        note: t("default.note"),
      },
      staff: {
        bartenderFeeMode: "hourly",
        bartenderHourlyRate: 55,
        bartenderFlatFee: 0,
        additional: [
          { id: createId(), role: t("default.serviceStaff"), quantity: 1, hours: 6, hourlyRate: 28 },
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
            { id: createId(), name: t("default.limeJuice"), amount: 25, unit: "ml", packageSize: 1, packageUnit: "l", packagePrice: 5 },
            { id: createId(), name: t("default.saltGarnish"), amount: 1, unit: "Stk", packageSize: 100, packageUnit: "Stk", packagePrice: 6 },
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
            { id: createId(), name: t("default.lemonJuice"), amount: 25, unit: "ml", packageSize: 1, packageUnit: "l", packagePrice: 4 },
            { id: createId(), name: t("default.simpleSyrup"), amount: 20, unit: "ml", packageSize: 0.7, packageUnit: "l", packagePrice: 7 },
            { id: createId(), name: t("default.basil"), amount: 1, unit: "Stk", packageSize: 40, packageUnit: "Stk", packagePrice: 3 },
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

    requiredPositive(state.event.guests, "guests", t("validation.guestsPositive"));
    requiredPositive(state.event.duration, "duration", t("validation.durationPositive"));
    requiredZeroOrPositive(
      state.event.cocktailsPerGuest,
      "cocktailsPerGuest",
      t("validation.cocktailsNonNegative")
    );
    requiredZeroOrPositive(state.event.bufferPercent, "bufferPercent", t("validation.bufferNonNegative"));
    requiredZeroOrPositive(
      state.event.profitMarkupPercent,
      "profitMarkupPercent",
      t("validation.profitNonNegative")
    );
    requiredZeroOrPositive(
      state.event.cubesPricePerKg,
      "cubesPricePerKg",
      t("validation.cubesPriceNonNegative")
    );
    requiredZeroOrPositive(
      state.event.crushedPricePerKg,
      "crushedPricePerKg",
      t("validation.crushedPriceNonNegative")
    );
    if (!iceSafetyZ[Math.round(num(state.event.iceSafetyLevel))] && Math.round(num(state.event.iceSafetyLevel)) !== 50) {
      errors.push(t("validation.iceSafetyInvalid"));
      invalidKeys.add("iceSafetyLevel");
    }

    if (plannedDrinks > 0 && state.recipes.length === 0) {
      errors.push(t("validation.recipeRequired"));
    }

    const shareTotal = state.recipes.reduce((sum, recipe) => sum + num(recipe.sharePercent), 0);
    if (state.recipes.length > 0 && Math.abs(shareTotal - 100) > 0.5) {
      errors.push(t("validation.shareTotal", { share: numberFormat.format(shareTotal) }));
    }

    state.recipes.forEach((recipe, recipeIndex) => {
      const recipeLabel = recipe.name || recipeIndex + 1;
      if (!String(recipe.name || "").trim()) {
        errors.push(t("validation.recipeNameRequired", { index: recipeIndex + 1 }));
      }
      if (!iceProfiles[recipe.iceType]) {
        errors.push(t("validation.recipeIceType", { name: recipeLabel }));
      }
      requiredZeroOrPositive(
        recipe.sharePercent,
        `recipes.${recipe.id}.sharePercent`,
        t("validation.recipeShareNonNegative", { name: recipeLabel })
      );
      if (num(recipe.sharePercent) > 0 && recipe.ingredients.length === 0) {
        errors.push(t("validation.recipeIngredientRequired", { name: recipeLabel }));
      }

      recipe.ingredients.forEach((ingredient, ingredientIndex) => {
        const label = ingredient.name || t("default.unnamedIngredient", { index: ingredientIndex + 1 });
        if (!String(ingredient.name || "").trim()) {
          warnings.push(t("validation.unnamedIngredientWarning", { recipe: recipeLabel }));
        }
        requiredZeroOrPositive(
          ingredient.amount,
          `ingredients.${ingredient.id}.amount`,
          t("validation.ingredientAmountNonNegative", { label })
        );
        requiredZeroOrPositive(
          ingredient.packagePrice,
          `ingredients.${ingredient.id}.packagePrice`,
          t("validation.ingredientPriceNonNegative", { label })
        );
        if (num(ingredient.amount) > 0 || num(ingredient.packagePrice) > 0) {
          requiredPositive(
            ingredient.packageSize,
            `ingredients.${ingredient.id}.packageSize`,
            t("validation.packageSizePositive", { label })
          );
        }
        const perDrink = convertToBase(ingredient.amount, ingredient.unit);
        const packageAmount = convertToBase(ingredient.packageSize, ingredient.packageUnit);
        if (
          num(ingredient.amount) > 0 &&
          num(ingredient.packageSize) > 0 &&
          perDrink.kind !== packageAmount.kind
        ) {
          errors.push(t("validation.unitMismatch", { label }));
        }
      });
    });

    state.staff.additional.forEach((row, index) => {
      requiredZeroOrPositive(row.quantity, `staff.${row.id}.quantity`, t("validation.staffQuantity", { index: index + 1 }));
      requiredZeroOrPositive(row.hours, `staff.${row.id}.hours`, t("validation.staffHours", { index: index + 1 }));
      requiredZeroOrPositive(
        row.hourlyRate,
        `staff.${row.id}.hourlyRate`,
        t("validation.staffRate", { index: index + 1 })
      );
    });

    ["bartenderHourlyRate", "bartenderFlatFee"].forEach((field) => {
      requiredZeroOrPositive(state.staff[field], field, t("validation.bartenderFees"));
    });

    state.glasses.forEach((row, index) => {
      requiredZeroOrPositive(row.quantity, `glasses.${row.id}.quantity`, t("validation.glassQuantity", { index: index + 1 }));
      requiredZeroOrPositive(row.price, `glasses.${row.id}.price`, t("validation.glassPrice", { index: index + 1 }));
    });

    state.equipment.forEach((row, index) => {
      requiredZeroOrPositive(row.quantity, `equipment.${row.id}.quantity`, t("validation.equipmentQuantity", { index: index + 1 }));
      requiredZeroOrPositive(row.price, `equipment.${row.id}.price`, t("validation.equipmentPrice", { index: index + 1 }));
    });

    Object.entries(state.optionalEquipment).forEach(([key, value]) => {
      if (!key.endsWith("Cost")) return;
      requiredZeroOrPositive(value, key, t("validation.optionalEquipment"));
    });

    state.sideCosts.forEach((row, index) => {
      requiredZeroOrPositive(row.amount, `sideCosts.${row.id}.amount`, t("validation.sideCostAmount", { index: index + 1 }));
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
    translateStaticDom();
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
            <td><input data-collection="staff" data-id="${row.id}" data-prop="role" type="text" value="${escapeHtml(row.role)}" aria-label="${escapeHtml(t("a11y.role"))}"></td>
            <td><input data-collection="staff" data-id="${row.id}" data-prop="quantity" type="number" min="0" step="1" value="${escapeHtml(row.quantity)}" aria-label="${escapeHtml(t("a11y.quantity"))}"></td>
            <td><input data-collection="staff" data-id="${row.id}" data-prop="hours" type="number" min="0" step="0.5" value="${escapeHtml(row.hours)}" aria-label="${escapeHtml(t("a11y.hours"))}"></td>
            <td><input data-collection="staff" data-id="${row.id}" data-prop="hourlyRate" type="number" min="0" step="0.01" value="${escapeHtml(row.hourlyRate)}" aria-label="${escapeHtml(t("a11y.hourlyRate"))}"></td>
            <td class="total-cell" data-total-for="staff-${row.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="staff" data-id="${row.id}" aria-label="${escapeHtml(t("a11y.removeStaff"))}">×</button></td>
          </tr>
        `
      )
      .join("");
  }

  function renderRecipes() {
    const container = document.querySelector("#recipeCards");
    if (state.recipes.length === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(t("recipe.empty"))}</div>`;
      return;
    }

    container.innerHTML = state.recipes
      .map(
        (recipe) => `
          <article class="recipe-card">
            <div class="recipe-card-header">
              <label class="field">
                <span>${escapeHtml(t("recipe.name"))}</span>
                <input data-collection="recipes" data-id="${recipe.id}" data-prop="name" type="text" value="${escapeHtml(recipe.name)}">
              </label>
              <label class="field">
                <span>${escapeHtml(t("recipe.share"))}</span>
                <input data-collection="recipes" data-id="${recipe.id}" data-prop="sharePercent" type="number" min="0" step="0.5" value="${escapeHtml(recipe.sharePercent)}">
              </label>
              <label class="field recipe-slider">
                <span>${escapeHtml(t("recipe.plannedServings"))}</span>
                <input data-recipe-slider="${recipe.id}" type="range" min="0" max="0" step="1" value="0">
              </label>
              <label class="field">
                <span>${escapeHtml(t("recipe.glassType"))}</span>
                <input data-collection="recipes" data-id="${recipe.id}" data-prop="glassType" type="text" value="${escapeHtml(recipe.glassType)}">
              </label>
              <label class="field">
                <span>${escapeHtml(t("recipe.iceType"))}</span>
                ${renderIceSelect(recipe)}
              </label>
              <div class="recipe-meta">
                <span>${escapeHtml(t("recipe.plannedDrinks"))}</span>
                <strong data-recipe-planned="${recipe.id}">0</strong>
                <span>${escapeHtml(t("recipe.goods"))}</span>
                <strong data-recipe-cost="${recipe.id}">0,00 €</strong>
                <span>${escapeHtml(t("recipe.iceDemand"))}</span>
                <strong data-recipe-ice="${recipe.id}">0 kg</strong>
              </div>
              <button class="icon-button" type="button" data-remove="recipe" data-id="${recipe.id}" aria-label="${escapeHtml(t("recipe.removeAria"))}">×</button>
            </div>
            <div class="table-shell">
              <table>
                <thead>
                  <tr>
                    <th>${escapeHtml(t("ingredient.name"))}</th>
                    <th>${escapeHtml(t("ingredient.amountPerDrink"))}</th>
                    <th>${escapeHtml(t("ingredient.unit"))}</th>
                    <th>${escapeHtml(t("ingredient.packageSize"))}</th>
                    <th>${escapeHtml(t("ingredient.packageUnit"))}</th>
                    <th>${escapeHtml(t("ingredient.purchasePrice"))}</th>
                    <th>${escapeHtml(t("ingredient.costPerDrink"))}</th>
                    <th>${escapeHtml(t("ingredient.total"))}</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${renderIngredientRows(recipe)}
                </tbody>
              </table>
            </div>
            <div class="inline-actions">
              <button class="button button-secondary" type="button" data-add="ingredient" data-recipe-id="${recipe.id}">${escapeHtml(t("ingredient.add"))}</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderIceSelect(recipe) {
    return `
      <select data-collection="recipes" data-id="${recipe.id}" data-prop="iceType" aria-label="${escapeHtml(t("a11y.iceTypeFor", { name: recipe.name || t("a11y.recipe") }))}">
        ${iceTypes
          .map((type) => `<option value="${type.value}" ${recipe.iceType === type.value ? "selected" : ""}>${escapeHtml(t(type.labelKey))}</option>`)
          .join("")}
      </select>
    `;
  }

  function renderIngredientRows(recipe) {
    if (recipe.ingredients.length === 0) {
      return `
        <tr>
          <td colspan="9" class="empty-state">${escapeHtml(t("ingredient.empty"))}</td>
        </tr>
      `;
    }
    return recipe.ingredients
      .map(
        (ingredient) => `
          <tr>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="name" type="text" value="${escapeHtml(ingredient.name)}" aria-label="${escapeHtml(t("a11y.ingredient"))}"></td>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="amount" type="number" min="0" step="0.01" value="${escapeHtml(ingredient.amount)}" aria-label="${escapeHtml(t("a11y.amountPerDrink"))}"></td>
            <td>${renderUnitSelect("unit", ingredient.unit, recipe.id, ingredient.id)}</td>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="packageSize" type="number" min="0" step="0.01" value="${escapeHtml(ingredient.packageSize)}" aria-label="${escapeHtml(t("a11y.packageSize"))}"></td>
            <td>${renderUnitSelect("packageUnit", ingredient.packageUnit, recipe.id, ingredient.id)}</td>
            <td><input data-collection="ingredients" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" data-prop="packagePrice" type="number" min="0" step="0.01" value="${escapeHtml(ingredient.packagePrice)}" aria-label="${escapeHtml(t("a11y.purchasePrice"))}"></td>
            <td class="total-cell" data-total-for="ingredient-drink-${ingredient.id}">0,00 €</td>
            <td class="total-cell" data-total-for="ingredient-total-${ingredient.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="ingredient" data-recipe-id="${recipe.id}" data-id="${ingredient.id}" aria-label="${escapeHtml(t("a11y.removeIngredient"))}">×</button></td>
          </tr>
        `
      )
      .join("");
  }

  function renderUnitSelect(prop, selected, recipeId, ingredientId) {
    return `
      <select data-collection="ingredients" data-recipe-id="${recipeId}" data-id="${ingredientId}" data-prop="${prop}" aria-label="${prop === "unit" ? escapeHtml(t("ingredient.unit")) : escapeHtml(t("a11y.packageUnit"))}">
        ${units
          .map((unit) => `<option value="${unit}" ${selected === unit ? "selected" : ""}>${escapeHtml(formatUnit(unit))}</option>`)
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
            <td><input data-collection="glasses" data-id="${row.id}" data-prop="type" type="text" value="${escapeHtml(row.type)}" aria-label="${escapeHtml(t("a11y.glassType"))}"></td>
            <td><input data-collection="glasses" data-id="${row.id}" data-prop="quantity" type="number" min="0" step="1" value="${escapeHtml(row.quantity)}" aria-label="${escapeHtml(t("a11y.glassQuantity"))}"></td>
            <td><input data-collection="glasses" data-id="${row.id}" data-prop="price" type="number" min="0" step="0.01" value="${escapeHtml(row.price)}" aria-label="${escapeHtml(t("a11y.glassRentalPrice"))}"></td>
            <td class="total-cell" data-total-for="glass-${row.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="glass" data-id="${row.id}" aria-label="${escapeHtml(t("a11y.removeGlass"))}">×</button></td>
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
            <td><input data-collection="equipment" data-id="${row.id}" data-prop="name" type="text" value="${escapeHtml(row.name)}" aria-label="${escapeHtml(t("a11y.equipment"))}"></td>
            <td><input data-collection="equipment" data-id="${row.id}" data-prop="quantity" type="number" min="0" step="1" value="${escapeHtml(row.quantity)}" aria-label="${escapeHtml(t("a11y.equipmentQuantity"))}"></td>
            <td><input data-collection="equipment" data-id="${row.id}" data-prop="price" type="number" min="0" step="0.01" value="${escapeHtml(row.price)}" aria-label="${escapeHtml(t("a11y.equipmentRentalPrice"))}"></td>
            <td class="total-cell" data-total-for="equipment-${row.id}">0,00 €</td>
            <td><button class="icon-button" type="button" data-remove="equipment" data-id="${row.id}" aria-label="${escapeHtml(t("a11y.removeEquipment"))}">×</button></td>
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
            <td><input data-collection="sideCosts" data-id="${row.id}" data-prop="type" type="text" value="${escapeHtml(row.type)}" aria-label="${escapeHtml(t("a11y.costType"))}"></td>
            <td><input data-collection="sideCosts" data-id="${row.id}" data-prop="description" type="text" value="${escapeHtml(row.description)}" aria-label="${escapeHtml(t("a11y.description"))}"></td>
            <td><input data-collection="sideCosts" data-id="${row.id}" data-prop="amount" type="number" min="0" step="0.01" value="${escapeHtml(row.amount)}" aria-label="${escapeHtml(t("a11y.amount"))}"></td>
            <td><button class="icon-button" type="button" data-remove="sideCost" data-id="${row.id}" aria-label="${escapeHtml(t("a11y.removeSideCost"))}">×</button></td>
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
        slider.title = t("recipe.sliderTitle", { count: numberFormat.format(maxServings) });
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
      ? `<strong>${errors.length ? t("validation.check") : t("validation.notice")}</strong><ul>${messages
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
      copy.event.name =
        copy.event.name?.trim() ||
        t("default.calculationDateName", { date: new Date().toLocaleDateString(getLocale()) });
      const existingIndex = saved.findIndex((item) => item.id === copy.id);
      if (existingIndex >= 0) {
        saved[existingIndex] = copy;
      } else {
        saved.push(copy);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      state = copy;
      setStorageStatus(t("status.saved"));
      renderSavedCalculations();
      persistDraft();
    } catch (error) {
      setStorageStatus(t("status.saveFailed", { message: error.message }));
    }
  }

  function loadCalculation(id) {
    try {
      const saved = readSavedCalculations();
      const selected = saved.find((item) => item.id === id);
      if (!selected) {
        setStorageStatus(t("status.noSelection"));
        return;
      }
      state = normalizeState(selected);
      setStorageStatus(t("status.loaded"));
      renderAll();
    } catch (error) {
      setStorageStatus(t("status.loadFailed", { message: error.message }));
    }
  }

  function deleteCalculation(id) {
    try {
      const saved = readSavedCalculations().filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      setStorageStatus(t("status.deleted"));
      renderSavedCalculations();
    } catch (error) {
      setStorageStatus(t("status.deleteFailed", { message: error.message }));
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
      `<option value="">${escapeHtml(t("saved.placeholder"))}</option>` +
      saved
        .map((item) => {
          const savedAt = item.savedAt ? formatDate(item.savedAt) : t("saved.unsaved");
          return `<option value="${item.id}">${escapeHtml(item.event.name)} (${escapeHtml(savedAt)})</option>`;
        })
        .join("");
  }

  function persistDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {
      setStorageStatus(t("status.draftFailed"));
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
      setStorageStatus(t("status.exportStopped"));
      return;
    }

    if (!window.XLSX) {
      setStorageStatus(t("status.xlsxMissing"));
      return;
    }

    try {
      const totals = calculate();
      const workbook = XLSX.utils.book_new();
      appendSheet(workbook, t("export.sheet.summary"), buildSummaryRows(totals));
      appendSheet(workbook, t("export.sheet.event"), buildEventRows(totals));
      appendSheet(workbook, t("export.sheet.staff"), buildStaffRows(totals));
      appendSheet(workbook, t("export.sheet.recipes"), buildRecipeRows(totals));
      appendSheet(workbook, t("export.sheet.shoppingList"), buildShoppingListRows(totals));
      appendSheet(workbook, t("export.sheet.ice"), buildIceRows(totals));
      appendSheet(workbook, t("export.sheet.equipment"), buildEquipmentRows(totals));
      appendSheet(workbook, t("export.sheet.sideCosts"), buildSideCostRows(totals));

      const fileName = `${sanitizeFileName(state.event.name || t("export.fileFallback"))}.xlsx`;
      XLSX.writeFile(workbook, fileName, { compression: true });
      setStorageStatus(t("status.xlsxCreated"));
    } catch (error) {
      setStorageStatus(t("status.exportFailed", { message: error.message }));
    }
  }

  function exportPdf() {
    const validation = validate();
    renderValidation(validation);
    if (validation.errors.length > 0) {
      setStorageStatus(t("status.pdfStopped"));
      return;
    }

    const totals = calculate();
    const pdfUrl = URL.createObjectURL(
      new Blob([buildPdfHtml(totals)], {
        type: "text/html;charset=utf-8",
      })
    );
    const printWindow = window.open(pdfUrl, "_blank");
    if (!printWindow) {
      URL.revokeObjectURL(pdfUrl);
      setStorageStatus(t("status.pdfPopupBlocked"));
      return;
    }

    printWindow.opener = null;
    window.setTimeout(() => URL.revokeObjectURL(pdfUrl), 60000);
    setStorageStatus(t("status.pdfOpened"));
  }

  function buildPdfHtml(totals) {
    const exportDate = formatDate(new Date());
    const title = state.event.name || t("export.fileFallback");
    const costRows = [
      [t("summary.goods"), totals.goodsTotal, t("pdf.costIngredientsIce")],
      [t("summary.staff"), totals.staffTotal, t("pdf.costStaffDescription")],
      [t("summary.equipment"), totals.equipmentTotal, t("pdf.costEquipmentDescription")],
      [t("summary.sideCosts"), totals.sideCostTotal, t("pdf.costSideCostsDescription")],
      [`${t("summary.buffer")} ${formatPercent(num(state.event.bufferPercent))}`, totals.bufferTotal, t("pdf.costBufferDescription")],
    ];
    const shoppingRows = buildShoppingListRows(totals)
      .filter((row) => row[0] === t("excel.ingredientCategory") || row[0] === t("excel.iceCategory"))
      .slice(0, 12);
    const sideCostRows = state.sideCosts.filter((row) => (totals.sideCostRows.get(row.id) || 0) > 0);
    const optionalEquipmentRows = [
      [t("field.mobileBar"), state.optionalEquipment.mobileBarEnabled, state.optionalEquipment.mobileBarCost],
      [t("field.cooling"), state.optionalEquipment.coolingEnabled, state.optionalEquipment.coolingCost],
      [t("field.lighting"), state.optionalEquipment.lightingEnabled, state.optionalEquipment.lightingCost],
    ].filter((row) => row[1]);

    return `<!doctype html>
      <html lang="de">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>${escapeHtml(sanitizeFileName(title) || t("export.fileFallback"))}-${escapeHtml(t("pdf.documentTitleSuffix"))}</title>
          <style>
            :root {
              color-scheme: light;
              --ink: #18231e;
              --muted: #637168;
              --line: #dbe5df;
              --paper: #fffdf8;
              --panel: #ffffff;
              --soft: #f2f7f3;
              --primary: #0f6b58;
              --accent: #c47735;
            }

            * {
              box-sizing: border-box;
            }

            body {
              margin: 0;
              background: #e9eee9;
              color: var(--ink);
              font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
              line-height: 1.45;
            }

            .pdf-page {
              width: min(100%, 210mm);
              min-height: 297mm;
              margin: 0 auto;
              background:
                linear-gradient(135deg, rgba(15, 107, 88, 0.1), rgba(196, 119, 53, 0.08) 34%, transparent 34%),
                var(--paper);
              padding: 18mm;
            }

            .hero {
              display: grid;
              grid-template-columns: minmax(0, 1.4fr) minmax(54mm, 0.8fr);
              gap: 10mm;
              align-items: end;
              border-bottom: 2px solid var(--primary);
              padding-bottom: 10mm;
            }

            .eyebrow {
              margin: 0 0 3mm;
              color: var(--primary);
              font-size: 9pt;
              font-weight: 800;
              letter-spacing: 0;
              text-transform: uppercase;
            }

            h1,
            h2,
            h3,
            p {
              margin-top: 0;
            }

            h1 {
              margin-bottom: 5mm;
              font-size: 26pt;
              line-height: 1.05;
            }

            h2 {
              margin-bottom: 4mm;
              font-size: 14pt;
            }

            h3 {
              margin-bottom: 2mm;
              font-size: 10pt;
            }

            .meta {
              display: grid;
              gap: 1.5mm;
              margin: 0;
              color: var(--muted);
              font-size: 9.5pt;
            }

            .hero-total {
              border: 1px solid var(--line);
              border-radius: 8px;
              background: rgba(255, 255, 255, 0.86);
              padding: 6mm;
            }

            .hero-total span {
              display: block;
              color: var(--muted);
              font-size: 9pt;
              font-weight: 800;
            }

            .hero-total strong {
              display: block;
              margin-top: 2mm;
              color: var(--primary);
              font-size: 25pt;
              line-height: 1;
            }

            .section {
              margin-top: 9mm;
              break-inside: avoid;
            }

            .cards {
              display: grid;
              grid-template-columns: repeat(4, minmax(0, 1fr));
              gap: 4mm;
            }

            .card,
            .panel {
              border: 1px solid var(--line);
              border-radius: 8px;
              background: rgba(255, 255, 255, 0.9);
            }

            .card {
              padding: 4mm;
            }

            .card span,
            .label {
              display: block;
              color: var(--muted);
              font-size: 8.5pt;
              font-weight: 800;
            }

            .card strong {
              display: block;
              margin-top: 1mm;
              font-size: 14pt;
            }

            .panel {
              padding: 5mm;
            }

            .split {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 5mm;
            }

            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 8.8pt;
            }

            th,
            td {
              border-bottom: 1px solid var(--line);
              padding: 2.4mm 2mm;
              text-align: left;
              vertical-align: top;
            }

            th {
              background: var(--soft);
              color: var(--muted);
              font-size: 7.8pt;
              text-transform: uppercase;
            }

            tr:last-child td {
              border-bottom: 0;
            }

            .number {
              text-align: right;
              white-space: nowrap;
            }

            .cost-row {
              display: grid;
              grid-template-columns: 31mm minmax(0, 1fr) 24mm;
              gap: 3mm;
              align-items: center;
              padding: 2.6mm 0;
              border-bottom: 1px solid var(--line);
              font-size: 9pt;
            }

            .cost-row:last-child {
              border-bottom: 0;
            }

            .bar {
              height: 4mm;
              overflow: hidden;
              border-radius: 999px;
              background: #e8eee9;
            }

            .bar span {
              display: block;
              height: 100%;
              border-radius: inherit;
              background: linear-gradient(90deg, var(--primary), var(--accent));
            }

            .note {
              margin-bottom: 0;
              color: var(--muted);
              font-size: 8.8pt;
            }

            .footer {
              margin-top: 10mm;
              border-top: 1px solid var(--line);
              padding-top: 4mm;
              color: var(--muted);
              font-size: 8pt;
            }

            @page {
              size: A4;
              margin: 0;
            }

            @media print {
              body {
                background: var(--paper);
              }

              .pdf-page {
                width: auto;
                min-height: auto;
                margin: 0;
              }
            }
          </style>
        </head>
        <body>
          <main class="pdf-page">
            <header class="hero">
              <div>
                <p class="eyebrow">${escapeHtml(t("app.title"))}</p>
                <h1>${escapeHtml(title)}</h1>
                <div class="meta">
                  <span>${escapeHtml(t("pdf.meta", {
                    guests: numberFormat.format(num(state.event.guests)),
                    duration: numberFormat.format(num(state.event.duration)),
                    drinks: numberFormat.format(totals.plannedDrinks),
                  }))}</span>
                  <span>${escapeHtml(t("pdf.exportedAt", { date: exportDate, note: state.event.note || t("default.note") }))}</span>
                </div>
              </div>
              <div class="hero-total">
                <span>${escapeHtml(t("summary.title"))}</span>
                <strong>${formatMoney(totals.grandTotal)}</strong>
              </div>
            </header>

            <section class="section cards">
              ${renderPdfMetric(t("pdf.breakEvenMetric"), formatMoney(totals.breakEvenPrice))}
              ${renderPdfMetric(t("pdf.profitableMetric"), formatMoney(totals.profitablePrice))}
              ${renderPdfMetric(t("summary.expectedProfit"), formatMoney(totals.expectedProfit))}
              ${renderPdfMetric(t("pdf.iceTotalMetric"), formatKg(totals.ice.totalRecommendedKg))}
            </section>

            <section class="section split">
              <div class="panel">
                <h2>${escapeHtml(t("pdf.costStructure"))}</h2>
                ${costRows.map((row) => renderPdfCostRow(row[0], row[1], row[2], totals.grandTotal)).join("")}
              </div>
              <div class="panel">
                <h2>${escapeHtml(t("pdf.eventData"))}</h2>
                <table>
                  <tbody>
                    ${renderPdfKeyValue(t("field.cocktailsPerGuest"), numberFormat.format(num(state.event.cocktailsPerGuest)))}
                    ${renderPdfKeyValue(t("field.bufferPercent"), formatPercent(num(state.event.bufferPercent)))}
                    ${renderPdfKeyValue(t("field.profitMarkupPercent"), formatPercent(num(state.event.profitMarkupPercent)))}
                    ${renderPdfKeyValue(t("field.iceSafetyLevel"), formatPercent(totals.ice.safetyLevel))}
                    ${renderPdfKeyValue(t("excel.cubesIce"), `${formatKg(totals.ice.cubesRecommendedKg)} · ${formatMoney(totals.ice.cubesCost)}`)}
                    ${renderPdfKeyValue(t("excel.crushedIce"), `${formatKg(totals.ice.crushedRecommendedKg)} · ${formatMoney(totals.ice.crushedCost)}`)}
                  </tbody>
                </table>
              </div>
            </section>

            <section class="section">
              <h2>${escapeHtml(t("pdf.cocktailMix"))}</h2>
              <table>
                <thead>
                  <tr>
                    <th>${escapeHtml(t("excel.cocktail"))}</th>
                    <th class="number">${escapeHtml(t("pdf.share"))}</th>
                    <th class="number">${escapeHtml(t("pdf.drinks"))}</th>
                    <th>${escapeHtml(t("pdf.glass"))}</th>
                    <th>${escapeHtml(t("pdf.ice"))}</th>
                    <th class="number">${escapeHtml(t("excel.costPerDrink"))}</th>
                    <th class="number">${escapeHtml(t("excel.sum"))}</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.recipes.map((recipe) => renderPdfRecipeRow(recipe, totals)).join("")}
                </tbody>
              </table>
            </section>

            <section class="section split">
              <div class="panel">
                <h2>${escapeHtml(t("summary.staff"))}</h2>
                <table>
                  <thead>
                    <tr>
                      <th>${escapeHtml(t("excel.position"))}</th>
                      <th class="number">${escapeHtml(t("pdf.scope"))}</th>
                      <th class="number">${escapeHtml(t("excel.sum"))}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${renderPdfStaffRows(totals)}
                  </tbody>
                </table>
              </div>
              <div class="panel">
                <h2>${escapeHtml(t("pdf.equipmentSideCosts"))}</h2>
                <table>
                  <tbody>
                    ${renderPdfKeyValue(t("pdf.equipmentTotal"), formatMoney(totals.equipmentTotal))}
                    ${optionalEquipmentRows
                      .map((row) => renderPdfKeyValue(row[0], formatMoney(num(row[2]))))
                      .join("")}
                    ${renderPdfKeyValue(t("pdf.sideCostsTotal"), formatMoney(totals.sideCostTotal))}
                    ${sideCostRows
                      .slice(0, 4)
                      .map((row) => renderPdfKeyValue(row.type || t("summary.sideCosts"), formatMoney(totals.sideCostRows.get(row.id) || 0)))
                      .join("")}
                  </tbody>
                </table>
              </div>
            </section>

            <section class="section">
              <h2>${escapeHtml(t("pdf.shoppingIce"))}</h2>
              <table>
                <thead>
                  <tr>
                    <th>${escapeHtml(t("excel.category"))}</th>
                    <th>${escapeHtml(t("excel.item"))}</th>
                    <th class="number">${escapeHtml(t("pdf.needed"))}</th>
                    <th class="number">${escapeHtml(t("pdf.package"))}</th>
                    <th class="number">${escapeHtml(t("pdf.consumption"))}</th>
                    <th class="number">${escapeHtml(t("pdf.purchase"))}</th>
                  </tr>
                </thead>
                <tbody>
                  ${shoppingRows.map(renderPdfShoppingRow).join("")}
                </tbody>
              </table>
            </section>

            <footer class="footer">
              ${escapeHtml(t("pdf.footer"))}
            </footer>
          </main>
          <script>
            window.addEventListener("load", function () {
              window.setTimeout(function () {
                window.print();
              }, 150);
            });
          </script>
        </body>
      </html>`;
  }

  function renderPdfMetric(label, value) {
    return `
      <div class="card">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>
    `;
  }

  function renderPdfCostRow(label, amount, description, grandTotal) {
    const percent = grandTotal > 0 ? Math.max(0, Math.min(100, (amount / grandTotal) * 100)) : 0;
    return `
      <div class="cost-row">
        <div>
          <strong>${escapeHtml(label)}</strong>
          <span class="label">${escapeHtml(description)}</span>
        </div>
        <div class="bar" aria-hidden="true"><span style="width: ${percent.toFixed(2)}%"></span></div>
        <strong class="number">${formatMoney(amount)}</strong>
      </div>
    `;
  }

  function renderPdfKeyValue(label, value) {
    return `
      <tr>
        <td>${escapeHtml(label)}</td>
        <td class="number"><strong>${escapeHtml(value)}</strong></td>
      </tr>
    `;
  }

  function renderPdfRecipeRow(recipe, totals) {
    const recipeTotal = totals.recipeTotals.get(recipe.id);
    const iceLabel = getIceTypeLabel(recipe.iceType);
    return `
      <tr>
        <td><strong>${escapeHtml(recipe.name || t("default.unnamedRecipe"))}</strong></td>
        <td class="number">${formatPercent(num(recipe.sharePercent))}</td>
        <td class="number">${numberFormat.format(recipeTotal?.plannedServings || 0)}</td>
        <td>${escapeHtml(recipe.glassType || "-")}</td>
        <td>${escapeHtml(iceLabel)}</td>
        <td class="number">${formatMoney(recipeTotal?.costPerDrink || 0)}</td>
        <td class="number"><strong>${formatMoney(recipeTotal?.totalCost || 0)}</strong></td>
      </tr>
    `;
  }

  function renderPdfStaffRows(totals) {
    const rows = [
      `
        <tr>
          <td><strong>${escapeHtml(t("excel.bartender"))}</strong></td>
          <td class="number">${
            state.staff.bartenderFeeMode === "flat"
              ? escapeHtml(t("excel.flat"))
              : `${numberFormat.format(num(state.event.duration))} h`
          }</td>
          <td class="number"><strong>${formatMoney(totals.bartenderCost)}</strong></td>
        </tr>
      `,
    ];
    state.staff.additional.forEach((row) => {
      rows.push(`
        <tr>
          <td>${escapeHtml(row.role || t("default.extraStaff"))}</td>
          <td class="number">${numberFormat.format(num(row.quantity))} × ${numberFormat.format(num(row.hours))} h</td>
          <td class="number"><strong>${formatMoney(totals.staffRows.get(row.id) || 0)}</strong></td>
        </tr>
      `);
    });
    return rows.join("");
  }

  function renderPdfShoppingRow(row) {
    const needed = `${numberFormat.format(row[2])} ${formatUnit(row[3])}`;
    const packageCount = `${numberFormat.format(row[6])} × ${numberFormat.format(row[4])} ${formatUnit(row[5])}`;
    return `
      <tr>
        <td>${escapeHtml(row[0])}</td>
        <td><strong>${escapeHtml(row[1])}</strong></td>
        <td class="number">${escapeHtml(needed)}</td>
        <td class="number">${escapeHtml(packageCount)}</td>
        <td class="number">${formatMoney(row[8])}</td>
        <td class="number"><strong>${formatMoney(row[9])}</strong></td>
      </tr>
    `;
  }

  function formatPercent(value) {
    return t("format.percent", { value: numberFormat.format(Number.isFinite(value) ? value : 0) });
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
          /Kosten|Preis|Betrag|Summe|Budget|Puffer|Wareneinsatz|Honorar|Miete|Stundensatz|Pauschale|Einkaufspreis|Gewinn|cost|costs|price|amount|sum|budget|buffer|rental|rate|fee|profit/i.test(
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
      [t("excel.title")],
      [t("excel.calculationName"), state.event.name],
      [t("excel.exportDate"), formatDate(new Date())],
      [],
      [t("excel.costArea"), t("excel.amount")],
      [t("excel.goodsIngredients"), totals.ingredientGoodsTotal],
      [t("excel.iceCosts"), totals.ice.totalCost],
      [t("excel.goodsTotal"), totals.goodsTotal],
      [t("excel.staffTotal"), totals.staffTotal],
      [t("excel.equipmentTotal"), totals.equipmentTotal],
      [t("excel.sideCostsTotal"), totals.sideCostTotal],
      [t("excel.bufferWithPercent", { value: num(state.event.bufferPercent) }), totals.bufferTotal],
      [t("excel.grandTotal"), totals.grandTotal],
      [],
      [t("excel.priceCalculation"), t("excel.amount")],
      [t("excel.breakEven"), totals.breakEvenPrice],
      [t("excel.profitableWithMarkup", { value: num(state.event.profitMarkupPercent) }), totals.profitablePrice],
      [t("excel.expectedProfit"), totals.expectedProfit],
    ];
  }

  function buildEventRows(totals) {
    return [
      [t("excel.field"), t("excel.value")],
      [t("excel.guests"), num(state.event.guests)],
      [t("excel.duration"), num(state.event.duration)],
      [t("excel.cocktailsPerGuest"), num(state.event.cocktailsPerGuest)],
      [t("excel.plannedDrinks"), totals.plannedDrinks],
      [t("excel.bufferPercent"), num(state.event.bufferPercent)],
      [t("excel.profitPercent"), num(state.event.profitMarkupPercent)],
      [t("excel.iceSafetyPercent"), totals.ice.safetyLevel],
      [t("excel.cubesPrice"), num(state.event.cubesPricePerKg)],
      [t("excel.crushedPrice"), num(state.event.crushedPricePerKg)],
      [t("excel.cubesRecommended"), totals.ice.cubesRecommendedKg],
      [t("excel.crushedRecommended"), totals.ice.crushedRecommendedKg],
      [t("excel.iceCosts"), totals.ice.totalCost],
      [t("excel.breakEven"), totals.breakEvenPrice],
      [t("excel.priceWithProfit"), totals.profitablePrice],
      [t("excel.expectedProfitShort"), totals.expectedProfit],
      [t("excel.note"), state.event.note],
    ];
  }

  function buildStaffRows(totals) {
    const rows = [
      [t("excel.position"), t("excel.mode"), t("excel.quantity"), t("excel.hours"), t("excel.hourlyRate"), t("excel.flatFee"), t("excel.sum")],
      [
        t("excel.bartender"),
        state.staff.bartenderFeeMode === "flat" ? t("excel.flat") : t("excel.hourly"),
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
        t("excel.hourly"),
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
        t("excel.cocktail"),
        t("excel.sharePercent"),
        t("excel.plannedDrinks"),
        t("excel.glassType"),
        t("excel.iceType"),
        t("excel.iceSafetyKg"),
        t("excel.iceCosts"),
        t("excel.ingredient"),
        t("excel.amountPerDrink"),
        t("excel.unit"),
        t("excel.packageSize"),
        t("excel.packageUnit"),
        t("excel.purchasePrice"),
        t("excel.costPerDrink"),
        t("excel.totalCost"),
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
          getIceTypeLabel(recipe.iceType),
          recipeTotal?.ice.totalRecommendedKg || 0,
          recipeTotal?.ice.cost || 0,
          ingredient.name,
          num(ingredient.amount),
          formatUnit(ingredient.unit),
          num(ingredient.packageSize),
          formatUnit(ingredient.packageUnit),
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
            name: ingredient.name || t("default.unnamedIngredientName"),
            totalAmount: 0,
            unit: ingredient.unit,
            packageSize: num(ingredient.packageSize),
            packageUnit: ingredient.packageUnit,
            packagePrice: num(ingredient.packagePrice),
            recipeNames: new Set(),
          };

        existing.totalAmount += totalAmount;
        existing.recipeNames.add(recipe.name || t("default.unnamedRecipe"));
        items.set(key, existing);
      });
    });

    const rows = [
      [t("excel.shoppingTitle")],
      [t("excel.calculation"), state.event.name],
      [t("excel.plannedDrinks"), totals.plannedDrinks],
      [],
      [
        t("excel.category"),
        t("excel.item"),
        t("excel.neededAmount"),
        t("excel.unit"),
        t("excel.packageSize"),
        t("excel.packageUnit"),
        t("excel.packagesToBuy"),
        t("excel.pricePerPackage"),
        t("excel.consumptionCosts"),
        t("excel.roundedPurchaseCosts"),
        t("excel.usedIn"),
      ],
    ];

    Array.from(items.values())
      .sort((a, b) => a.name.localeCompare(b.name, getLocale()))
      .forEach((item) => {
        const packageCount = calculatePackageCount(item.totalAmount, item.unit, item.packageSize, item.packageUnit);
        const exactCost = packageCount.exact * item.packagePrice;
        const roundedCost = packageCount.rounded * item.packagePrice;
        rows.push([
          t("excel.ingredientCategory"),
          item.name,
          item.totalAmount,
          formatUnit(item.unit),
          item.packageSize,
          formatUnit(item.packageUnit),
          packageCount.rounded,
          item.packagePrice,
          exactCost,
          roundedCost,
          Array.from(item.recipeNames).sort((a, b) => a.localeCompare(b, getLocale())).join(", "),
        ]);
      });

    if (totals.ice.cubesRecommendedKg > 0) {
      rows.push([
        t("excel.iceCategory"),
        t("excel.cubesIce"),
        totals.ice.cubesRecommendedKg,
        "kg",
        1,
        "kg",
        Math.ceil(totals.ice.cubesRecommendedKg),
        num(state.event.cubesPricePerKg),
        totals.ice.cubesCost,
        Math.ceil(totals.ice.cubesRecommendedKg) * num(state.event.cubesPricePerKg),
        t("excel.centralIcePlanning"),
      ]);
    }

    if (totals.ice.crushedRecommendedKg > 0) {
      rows.push([
        t("excel.iceCategory"),
        t("excel.crushedIce"),
        totals.ice.crushedRecommendedKg,
        "kg",
        1,
        "kg",
        Math.ceil(totals.ice.crushedRecommendedKg),
        num(state.event.crushedPricePerKg),
        totals.ice.crushedCost,
        Math.ceil(totals.ice.crushedRecommendedKg) * num(state.event.crushedPricePerKg),
        t("excel.centralIcePlanning"),
      ]);
    }

    const totalsStartRow = rows.length + 2;
    rows.push([]);
    rows.push([t("excel.consumptionCostsTotal"), "", "", "", "", "", "", "", sumColumn(rows, 8), "", ""]);
    rows.push([t("excel.roundedPurchaseCostsTotal"), "", "", "", "", "", "", "", "", sumColumn(rows.slice(0, totalsStartRow - 1), 9), ""]);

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
      [t("excel.icePlanning")],
      [t("excel.safetyLevelPercent"), totals.ice.safetyLevel],
      [t("excel.cubesPrice"), num(state.event.cubesPricePerKg)],
      [t("excel.crushedPrice"), num(state.event.crushedPricePerKg)],
      [],
      [t("excel.iceType"), t("excel.iceExpectedKg"), t("excel.safetyAmountKg"), t("excel.costs")],
      [t("ice.cubes"), totals.ice.cubesExpectedKg, totals.ice.cubesRecommendedKg, totals.ice.cubesCost],
      [t("ice.crushed"), totals.ice.crushedExpectedKg, totals.ice.crushedRecommendedKg, totals.ice.crushedCost],
      [t("excel.total"), totals.ice.totalExpectedKg, totals.ice.totalRecommendedKg, totals.ice.totalCost],
      [],
      [
        t("excel.cocktail"),
        t("excel.iceType"),
        t("excel.plannedDrinks"),
        t("excel.cubesExpected"),
        t("excel.cubesSafe"),
        t("excel.crushedExpected"),
        t("excel.crushedSafe"),
        t("excel.iceCosts"),
      ],
    ];
    state.recipes.forEach((recipe) => {
      const recipeTotal = totals.recipeTotals.get(recipe.id);
      rows.push([
        recipe.name,
        getIceTypeLabel(recipe.iceType),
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
    const rows = [[t("excel.area"), t("excel.item"), t("excel.quantity"), t("excel.rentalPriceEach"), t("excel.sum")]];
    state.glasses.forEach((row) => rows.push([t("excel.glasses"), row.type, num(row.quantity), num(row.price), totals.glassRows.get(row.id) || 0]));
    state.equipment.forEach((row) => rows.push([t("excel.barEquipment"), row.name, num(row.quantity), num(row.price), totals.equipmentRows.get(row.id) || 0]));
    rows.push([t("excel.optional"), t("excel.mobileBar"), state.optionalEquipment.mobileBarEnabled ? 1 : 0, num(state.optionalEquipment.mobileBarCost), state.optionalEquipment.mobileBarEnabled ? num(state.optionalEquipment.mobileBarCost) : 0]);
    rows.push([t("excel.optional"), t("excel.cooling"), state.optionalEquipment.coolingEnabled ? 1 : 0, num(state.optionalEquipment.coolingCost), state.optionalEquipment.coolingEnabled ? num(state.optionalEquipment.coolingCost) : 0]);
    rows.push([t("excel.optional"), t("excel.lighting"), state.optionalEquipment.lightingEnabled ? 1 : 0, num(state.optionalEquipment.lightingCost), state.optionalEquipment.lightingEnabled ? num(state.optionalEquipment.lightingCost) : 0]);
    return rows;
  }

  function buildSideCostRows(totals) {
    const rows = [[t("excel.costType"), t("excel.description"), t("excel.amount")]];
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
  document.querySelector("#exportPdfButton").addEventListener("click", exportPdf);
  document.querySelector("#languageSelect").addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });
  document.querySelector("#loadButton").addEventListener("click", () => {
    loadCalculation(document.querySelector("#savedCalculations").value);
  });
  document.querySelector("#deleteButton").addEventListener("click", () => {
    const id = document.querySelector("#savedCalculations").value;
    if (id) deleteCalculation(id);
  });
  document.querySelector("#newCalculationButton").addEventListener("click", () => {
    state = createDefaultState();
    setStorageStatus(t("status.newStarted"));
    renderAll();
  });

  state = normalizeState(state);
  renderAll();
})();
