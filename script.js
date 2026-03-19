const samplePreset = {
  offer: "Homepage rewrite plus onboarding message refresh",
  price: "4800",
  timeline: "3 weeks",
  buyer: "Head of Growth",
  approver: "CEO",
  outcome: "Clarify positioning, improve demo quality, and reduce wasted sales conversations.",
  urgency: "They want the new homepage live before the next campaign push",
  risk: "Another month of weak conversion quality and messaging drift",
  fallback: "Smaller phase-one rewrite of the homepage only",
  tone: "clear"
};

const toneMap = {
  clear: {
    angle: "Make the approval case easy to forward without adding explanation work for the buyer.",
    opener: "Sharing a short summary for approval"
  },
  executive: {
    angle: "Compress the decision to outcome, spend, timeline, and risk of waiting.",
    opener: "Summarizing the decision in one short note"
  },
  practical: {
    angle: "Frame the approval around what gets solved, what it costs, and why now matters.",
    opener: "Here is the clearest internal-forward version of the proposal"
  },
  supportive: {
    angle: "Help the buyer carry the case internally with minimal friction.",
    opener: "Putting this into an easier format to forward internally"
  }
};

const form = document.getElementById("approvalForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const internalSummary = document.getElementById("internalSummary");
const budgetNote = document.getElementById("budgetNote");
const forwardEmail = document.getElementById("forwardEmail");
const decisionBullets = document.getElementById("decisionBullets");
const approvalAsk = document.getElementById("approvalAsk");
const fallbackPath = document.getElementById("fallbackPath");

function clean(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function getValues() {
  const data = new FormData(form);
  return {
    offer: clean(data.get("offer")),
    price: Number(clean(data.get("price")) || 0),
    timeline: clean(data.get("timeline")),
    buyer: clean(data.get("buyer")),
    approver: clean(data.get("approver")),
    outcome: clean(data.get("outcome")),
    urgency: clean(data.get("urgency")),
    risk: clean(data.get("risk")),
    fallback: clean(data.get("fallback")),
    tone: clean(data.get("tone"))
  };
}

function buildInternalSummary(values) {
  return `Recommended approval: ${values.offer} at ${money(values.price)} over ${values.timeline}, aimed at ${values.outcome.toLowerCase()}.`;
}

function buildBudgetNote(values) {
  return `Budget note: ${money(values.price)} is being proposed to solve the near-term problem now, instead of absorbing ${values.risk.toLowerCase()}.`;
}

function buildForwardEmail(values, tone) {
  const lines = [
    `${tone.opener}.`,
    ``,
    `We are considering ${values.offer.toLowerCase()} for ${money(values.price)} over ${values.timeline}.`,
    ``,
    `The reason to approve it now is to ${values.outcome.toLowerCase()}, especially since ${values.urgency.toLowerCase()}.`,
    ``,
    `If we wait, the likely downside is ${values.risk.toLowerCase()}.`,
    ``,
    `If helpful, there is also a smaller fallback path: ${values.fallback.toLowerCase()}.`
  ];

  return lines.join("\n");
}

function buildDecisionBullets(values) {
  return `Decision bullets: 1) approve ${values.offer.toLowerCase()}, 2) spend ${money(values.price)}, 3) complete in ${values.timeline}, 4) pursue outcome of ${values.outcome.toLowerCase()}, 5) avoid ${values.risk.toLowerCase()}.`;
}

function buildApprovalAsk(values) {
  return `Approval ask: can ${values.approver.toLowerCase()} approve the ${money(values.price)} scope so ${values.buyer.toLowerCase()} can move this forward now?`;
}

function buildFallbackPath(values) {
  const lines = [
    `Fallback path`,
    `- If full approval is not ready, narrow the scope to: ${values.fallback}.`,
    `- Keep the main outcome in view: ${values.outcome}.`,
    `- Revisit the broader option after the first step or next review cycle.`
  ];

  return lines.join("\n");
}

function render() {
  const values = getValues();
  const tone = toneMap[values.tone];

  setActive(internalSummary, buildInternalSummary(values));
  setActive(budgetNote, buildBudgetNote(values));
  setActive(forwardEmail, buildForwardEmail(values, tone));
  setActive(decisionBullets, buildDecisionBullets(values));
  setActive(approvalAsk, buildApprovalAsk(values));
  setActive(fallbackPath, buildFallbackPath(values));
}

function resetOutput() {
  setMuted(internalSummary, "The internal summary will appear here.");
  setMuted(budgetNote, "The budget note will appear here.");
  setMuted(forwardEmail, "The forward email will appear here.");
  setMuted(decisionBullets, "The decision bullets will appear here.");
  setMuted(approvalAsk, "The approval ask will appear here.");
  setMuted(fallbackPath, "The fallback path will appear here.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });

  render();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = idleLabel;
  }, 1400);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const payload = [
    "ApprovalPack Lab",
    "",
    `Internal summary: ${internalSummary.textContent}`,
    "",
    `Budget note: ${budgetNote.textContent}`,
    "",
    "Forward email:",
    forwardEmail.textContent,
    "",
    `Decision bullets: ${decisionBullets.textContent}`,
    "",
    `Approval ask: ${approvalAsk.textContent}`,
    "",
    "Fallback path:",
    fallbackPath.textContent
  ].join("\n");

  copyText(payload, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
