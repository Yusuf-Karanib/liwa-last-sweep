// @ts-check
"use strict";

/** @param {string} selector */
function element(selector) {
  const node = document.querySelector(selector);
  if (!(node instanceof HTMLElement)) throw new Error("Missing element " + selector);
  return node;
}

const heading = element("#heading");
const instruction = element("#instruction");
const areas = [
  { title: heading.textContent, text: instruction.textContent, position: "0%" },
  {
    title: "Tent & pegs",
    text: "Follow each tent rope to its peg. As you pack them away, look for loose cord, ties and small pieces of plastic.",
    position: "50%",
  },
  {
    title: "Pitch edge",
    text: "Walk just inside the edge of your campsite. Look for bags, tissues and wrappers the wind may have blown there.",
    position: "100%",
  },
];

const step = element("#step");
const review = element("#review");
const photo = element("#camp");
const counter = element("#counter");
const total = element("#total");
const results = element("#results");
const stops = document.querySelectorAll(".stop");
const back = element("#back");
const confirmReset = document.querySelector("#confirm");
if (!(confirmReset instanceof HTMLDialogElement)) {
  throw new Error("Missing reset confirmation");
}

/** @type {("Checked" | "Skipped" | null)[]} */
const answers = areas.map(() => null);
let current = 0;
let editing = false;

function showArea(index = 0, fromReview = false) {
  current = index;
  editing = fromReview;
  step.hidden = false;
  review.hidden = true;
  const area = areas[current];
  counter.textContent = "Step " + (current + 1) + " of " + areas.length;
  heading.textContent = area.title;
  heading.setAttribute("aria-label", counter.textContent + ". " + area.title);
  instruction.textContent = area.text;
  photo.style.objectPosition = area.position + " center";
  back.toggleAttribute("disabled", !editing && current === 0);
  stops.forEach((stop, i) => {
    stop.classList.toggle("current", i === current);
    stop.classList.toggle("checked", i !== current && answers[i] === "Checked");
    stop.classList.toggle("skipped", i !== current && answers[i] === "Skipped");
  });
  heading.focus();
}

function showReview() {
  step.hidden = true;
  review.hidden = false;
  photo.style.objectPosition = "50% center";
  const count = answers.filter(answer => answer === "Checked").length;
  total.textContent = count + " of " + areas.length + " checked";
  element("#advice").textContent = count === areas.length
    ? "You checked all three areas. Tap any area to change its result."
    : "Tap a skipped area to check it if you can. Leave unsafe items for campsite staff.";
  results.replaceChildren();
  areas.forEach((area, index) => {
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    const label = document.createElement("span");
    label.textContent = area.title;
    const status = document.createElement("span");
    status.className = answers[index] === "Checked" ? "done" : "missed";
    status.textContent = answers[index];
    button.append(label, status);
    button.addEventListener("click", () => showArea(index, true));
    row.append(button);
    results.append(row);
  });
  total.focus();
}

/** @param {"Checked" | "Skipped"} answer */
function answerArea(answer) {
  answers[current] = answer;
  if (editing || current === areas.length - 1) {
    showReview();
  } else {
    showArea(current + 1);
  }
}

function reset() {
  answers.fill(null);
  showArea();
}

element("#check").addEventListener("click", () => answerArea("Checked"));
element("#skip").addEventListener("click", () => answerArea("Skipped"));
back.addEventListener("click", () => {
  if (editing) showReview();
  else showArea(current - 1);
});
element("#reset").addEventListener("click", () => {
  if (answers.every(answer => answer === null)) {
    reset();
    return;
  }
  confirmReset.returnValue = "cancel";
  confirmReset.showModal();
});
confirmReset.addEventListener("close", () => {
  if (confirmReset.returnValue === "reset") reset();
});
element("#again").addEventListener("click", reset);
