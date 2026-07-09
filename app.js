const DEFAULT_FIXED_COST = 70;
const DEFAULT_OFFICE_RATE = 1.5;
const REPAIR_COST_PER_PANEL = 15;

const elements = {
  retailPrice: document.querySelector("#retailPrice"),
  bidPrice: document.querySelector("#bidPrice"),
  repairPanels: document.querySelector("#repairPanels"),
  officeRate: document.querySelector("#officeRate"),
  fixedCost: document.querySelector("#fixedCost"),
  errorMessage: document.querySelector("#errorMessage"),
  calculateButton: document.querySelector("#calculateButton"),
  resetButton: document.querySelector("#resetButton"),
  priceGap: document.querySelector("#priceGap"),
  auctionFee: document.querySelector("#auctionFee"),
  acquisitionTax: document.querySelector("#acquisitionTax"),
  officeFee: document.querySelector("#officeFee"),
  repairCost: document.querySelector("#repairCost"),
  totalCost: document.querySelector("#totalCost"),
  netProfit: document.querySelector("#netProfit"),
  offlineStatus: document.querySelector("#offlineStatus"),
};

function parseNumber(input, label, allowDecimal = false) {
  const rawValue = input.value.trim();
  if (rawValue === "") return 0;

  const normalized = rawValue.replaceAll(",", "").replaceAll(" ", "");
  const pattern = allowDecimal ? /^\d+(\.\d+)?$/ : /^\d+$/;

  if (!pattern.test(normalized)) {
    throw new Error(`${label}\uC5D0\uB294 \uC22B\uC790\uB9CC \uC785\uB825\uD574 \uC8FC\uC138\uC694.`);
  }

  return allowDecimal ? Number(normalized) : Number.parseInt(normalized, 10);
}

function formatInput(input, allowDecimal = false) {
  const rawValue = input.value.trim();
  if (rawValue === "") return;

  const normalized = rawValue.replaceAll(",", "").replaceAll(" ", "");
  const value = allowDecimal ? Number(normalized) : Number.parseInt(normalized, 10);

  if (!Number.isFinite(value) || value < 0) return;

  input.value = allowDecimal ? formatPlainNumber(value) : value.toLocaleString("ko-KR");
}

function formatPlainNumber(value) {
  if (Number.isInteger(value)) return value.toLocaleString("ko-KR");
  return value.toLocaleString("ko-KR", { maximumFractionDigits: 2 });
}

function formatManwon(value) {
  return `${Math.round(value).toLocaleString("ko-KR")}\uB9CC\uC6D0`;
}

function auctionFee(bidPrice) {
  if (bidPrice <= 0) return 0;
  if (bidPrice <= 1000) return 22;
  if (bidPrice <= 5000) return Math.min(bidPrice * 0.022, 55);
  return 55;
}

function acquisitionTax(bidPrice) {
  if (bidPrice >= 3130) return bidPrice * 0.0095;
  return 0;
}

function officeFee(retailPrice, officeRate) {
  return retailPrice * officeRate / 100;
}

function repairCost(repairPanels) {
  return repairPanels * REPAIR_COST_PER_PANEL;
}

function setError(message) {
  elements.errorMessage.textContent = message;
}

function clearError() {
  setError("");
}

function renderResults(results) {
  elements.priceGap.textContent = formatManwon(results.priceGap);
  elements.auctionFee.textContent = formatManwon(results.auctionFee);
  elements.acquisitionTax.textContent = formatManwon(results.acquisitionTax);
  elements.officeFee.textContent = formatManwon(results.officeFee);
  elements.repairCost.textContent = formatManwon(results.repairCost);
  elements.totalCost.textContent = formatManwon(results.totalCost);
  elements.netProfit.textContent = formatManwon(results.netProfit);
}

function calculate() {
  try {
    clearError();

    if (elements.bidPrice.value.trim() === "") {
      setError("\uC785\uCC30\uAC00\uACA9\uC744 \uC785\uB825\uD558\uC138\uC694.");
      elements.bidPrice.focus();
      return;
    }

    const retailPrice = parseNumber(elements.retailPrice, "\uC608\uC0C1 \uC18C\uB9E4\uAC00\uACA9");
    const bidPrice = parseNumber(elements.bidPrice, "\uC785\uCC30\uAC00\uACA9");
    const repairPanels = parseNumber(elements.repairPanels, "\uC218\uB9AC\uD310\uC218");
    const officeRate = parseNumber(elements.officeRate, "\uC0AC\uBB34\uC2E4 \uC218\uC218\uB8CC\uC728", true);
    const fixedCost = parseNumber(elements.fixedCost, "\uACE0\uC815\uBE44\uC6A9");

    const calculatedAuctionFee = auctionFee(bidPrice);
    const calculatedAcquisitionTax = acquisitionTax(bidPrice);
    const calculatedOfficeFee = officeFee(retailPrice, officeRate);
    const calculatedRepairCost = repairCost(repairPanels);
    const totalCost = calculatedAuctionFee + calculatedAcquisitionTax + calculatedOfficeFee + fixedCost + calculatedRepairCost;
    const priceGap = retailPrice - bidPrice;
    const netProfit = retailPrice - bidPrice - totalCost;

    renderResults({
      priceGap,
      auctionFee: calculatedAuctionFee,
      acquisitionTax: calculatedAcquisitionTax,
      officeFee: calculatedOfficeFee,
      repairCost: calculatedRepairCost,
      totalCost,
      netProfit,
    });

    formatAllInputs();
  } catch (error) {
    setError(error.message);
  }
}

function reset() {
  elements.retailPrice.value = "";
  elements.bidPrice.value = "";
  elements.repairPanels.value = "";
  elements.officeRate.value = formatPlainNumber(DEFAULT_OFFICE_RATE);
  elements.fixedCost.value = DEFAULT_FIXED_COST.toLocaleString("ko-KR");
  clearError();
  renderResults({
    priceGap: 0,
    auctionFee: 0,
    acquisitionTax: 0,
    officeFee: 0,
    repairCost: 0,
    totalCost: 0,
    netProfit: 0,
  });
  elements.retailPrice.focus();
}

function formatAllInputs() {
  formatInput(elements.retailPrice);
  formatInput(elements.bidPrice);
  formatInput(elements.repairPanels);
  formatInput(elements.officeRate, true);
  formatInput(elements.fixedCost);
}

[elements.retailPrice, elements.bidPrice, elements.repairPanels, elements.fixedCost].forEach((input) => {
  input.addEventListener("blur", () => formatInput(input));
});
elements.officeRate.addEventListener("blur", () => formatInput(elements.officeRate, true));

elements.calculateButton.addEventListener("click", calculate);
elements.resetButton.addEventListener("click", reset);

window.addEventListener("online", () => {
  elements.offlineStatus.textContent = "\uC624\uD504\uB77C\uC778 \uAC00\uB2A5";
});

window.addEventListener("offline", () => {
  elements.offlineStatus.textContent = "\uC624\uD504\uB77C\uC778 \uC0AC\uC6A9 \uC911";
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {
      elements.offlineStatus.textContent = "\uBE0C\uB77C\uC6B0\uC800 \uC2E4\uD589";
    });
  });
}

reset();