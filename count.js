// @ts-check
"use strict";

/** @typedef {{time: string, group: string, read: string, seconds: number, counts: number[]}} Pitch */

/** @param {string} selector */
function node(selector) {
  const found = document.querySelector(selector);
  if (!(found instanceof HTMLElement)) throw new Error("Missing " + selector);
  return found;
}

/** @param {string} id */
function menu(id) {
  const select = node(id);
  if (!(select instanceof HTMLSelectElement)) throw new Error("Expected a menu");
  return select;
}

const categories = ["Whole bags", "Bottles", "Food", "Caps / wrappers", "Cord / ties", "Other"];
const setting = menu("#setting");
const group = menu("#group");
const noticed = menu("#noticed");
const groupNames = new Map(Array.from(group.options, option => [option.value, option.text]));
const timeInput = node("#seconds");
const tally = node("#tally");
if (!(timeInput instanceof HTMLInputElement) || !(tally instanceof HTMLFormElement)) {
  throw new Error("Missing pitch form");
}
const seconds = timeInput;
const feedback = node("#feedback");
const storageInfo = node("#storage");
const storageHint = storageInfo.textContent;
const save = node("#save");
const cancel = node("#cancel");
const counts = categories.map(() => 0);
const counters = categories.map(makeCounter);
const limit = 999;
/** @type {Pitch[]} */
let pitches = [];
let editing = -1;
let sheetKey = "";
let activeSetting = "";
let temporary = false;

/** @param {number[]} values */
function sum(values) {
  return values.reduce((total, value) => total + value, 0);
}

/** @param {number} total */
function itemText(total) {
  return total === 1 ? "1 item" : total + " items";
}

/** @param {string} name @param {number} index */
function makeCounter(name, index) {
  const row = document.createElement("div");
  row.className = "counter";
  const label = document.createElement("span");
  label.textContent = name;
  const amount = document.createElement("strong");

  /** @param {number} change */
  function control(change) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = change === 1 ? "+" : "−";
    button.setAttribute("aria-label", (change === 1 ? "Add one, " : "Remove one, ") + name);
    button.addEventListener("click", () => {
      counts[index] += change;
      feedback.textContent = "";
      updateCounts();
    });
    return button;
  }
  const minus = control(-1);
  const plus = control(1);
  row.append(label, minus, amount, plus);
  node("#categories").append(row);
  return { minus, amount, plus };
}

function updateCounts() {
  counters.forEach(({minus, amount, plus}, i) => {
    amount.textContent = String(counts[i]);
    minus.disabled = counts[i] === 0;
    plus.disabled = counts[i] >= limit;
  });
  node("#sum").textContent = itemText(sum(counts));
}

function tagQuestion() {
  const tagged = group.value === "T";
  node("#tag-question").hidden = !tagged;
  noticed.required = tagged;
  if (!tagged) noticed.value = "";
}

// A restored record may only contain the same fixed values as the form.
/** @param {Pitch} row */
function valid(row) {
  return row && typeof row.time === "string" &&
    /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(row.time) &&
    groupNames.has(row.group) && row.group !== "" &&
    (row.group === "T" ? ["Y","N","?"].includes(row.read) : row.read === "") &&
    Number.isInteger(row.seconds) && row.seconds > 0 && row.seconds <= 3600 &&
    Array.isArray(row.counts) && row.counts.length === categories.length &&
    row.counts.every(n => Number.isInteger(n) && n >= 0 && n <= limit);
}

function useMemory() {
  temporary = true;
  storageInfo.textContent = "Tab storage unavailable. Download before leaving. Reloading may restore an older copy.";
}

function loadSheet() {
  activeSetting = setting.value;
  sheetKey = "liwa-count-v1:" + activeSetting;
  pitches = [];
  temporary = false;
  storageInfo.textContent = storageHint;
  if (!setting.value) return;
  try {
    const rows = JSON.parse(sessionStorage.getItem(sheetKey) || "[]");
    if (!Array.isArray(rows) || !rows.every(valid)) throw new Error("Invalid sheet");
    pitches = rows;
  } catch {
    useMemory();
  }
}

/** @param {Pitch[]} next */
function storeSheet(next) {
  if (!temporary) {
    try {
      sessionStorage.setItem(sheetKey, JSON.stringify(next));
    } catch {
      useMemory();
    }
  }
  pitches = next;
}

function refreshLog() {
  const title = setting.value ? setting.selectedOptions[0].text : "Saved pitches";
  node("#log-title").textContent = title;
  const breakdown = node("#breakdown");
  const history = node("#history");
  breakdown.replaceChildren();
  history.replaceChildren();
  if (!pitches.length) {
    breakdown.textContent = setting.value ? "No pitches saved yet." : "Choose a setting to see its counts.";
  }
  for (const [code, name] of groupNames) {
    const rows = pitches.filter(row => row.group === code);
    if (!rows.length) continue;
    const byType = categories.map((_, i) => sum(rows.map(row => row.counts[i])));
    const total = sum(byType);
    const line = document.createElement("p");
    const label = document.createElement("strong");
    label.textContent = name;
    const units = rows.length === 1 ? " pitch" : " pitches";
    line.append(label, document.createElement("br"),
      rows.length + units + " · " + itemText(total) + " · " + (total / rows.length).toFixed(1) + " per pitch");
    if (code === "T") {
      const yes = rows.filter(row => row.read === "Y").length;
      const unknown = rows.filter(row => row.read === "?").length;
      line.append(document.createElement("br"), "Read unprompted: " + yes + " yes, " +
        (rows.length - yes - unknown) + " no, " + unknown + " unknown");
    }
    breakdown.append(line);
    const types = document.createElement("details");
    const toggle = document.createElement("summary");
    toggle.textContent = "Items by type";
    types.append(toggle);
    categories.forEach((category, i) => {
      const amount = document.createElement("p");
      amount.textContent = category + " · " + byType[i];
      types.append(amount);
    });
    breakdown.append(types);
  }
  pitches.forEach((row, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "#" + (index + 1) + " · " + row.group + " · " + row.time.slice(5) +
      " · " + itemText(sum(row.counts));
    button.addEventListener("click", () => {
      if (editing >= 0 || group.value || seconds.value || sum(counts)) {
        if (!window.confirm("Discard unsaved changes and edit this pitch?")) return;
      }
      showForm(index);
      feedback.textContent = "";
      group.focus();
    });
    history.prepend(button);
  });
  node("#download").toggleAttribute("disabled", !pitches.length || editing >= 0);
  node("#clear").toggleAttribute("disabled", !pitches.length || editing >= 0);
}

function showForm(index = -1) {
  editing = index;
  const row = pitches[index];
  setting.disabled = editing >= 0 || (temporary && pitches.length > 0);
  group.value = row?.group ?? "";
  tagQuestion();
  noticed.value = row?.read ?? "";
  seconds.value = row ? String(row.seconds) : "";
  categories.forEach((_, i) => { counts[i] = row?.counts[i] ?? 0; });
  const number = row ? editing + 1 : pitches.length + 1;
  node("#pitch").textContent = (row ? "Edit pitch " : "Pitch ") + number;
  save.textContent = row ? "Save changes" : "Save pitch";
  cancel.hidden = !row;
  updateCounts();
  refreshLog();
}

// Use the field sheet's local time even on a tester's phone set to a different zone.
function uaeTime() {
  const now = new Date(Date.now() + 4 * 3600 * 1000);
  return now.toISOString().slice(0, 16).replace("T", " ");
}

group.addEventListener("change", tagQuestion);
setting.addEventListener("change", () => {
  if (activeSetting && (group.value || seconds.value || sum(counts))) {
    if (!window.confirm("Discard this unsaved pitch and change settings?")) {
      setting.value = activeSetting;
      return;
    }
    loadSheet();
    showForm();
    feedback.textContent = "";
    return;
  }
  loadSheet();
  node("#pitch").textContent = "Pitch " + (pitches.length + 1);
  feedback.textContent = "";
  refreshLog();
});

tally.addEventListener("submit", event => {
  event.preventDefault();
  if (!tally.reportValidity()) return;
  const pitch = {
    time: pitches[editing]?.time ?? uaeTime(),
    group: group.value,
    read: noticed.value,
    seconds: seconds.valueAsNumber,
    counts: [...counts],
  };
  if (!valid(pitch) || !setting.value) {
    feedback.textContent = "Check the setting, group and search time.";
    return;
  }
  if (!sum(counts) && !window.confirm("Save this pitch with zero items left?")) return;
  const next = pitches.slice();
  const index = editing < 0 ? next.length : editing;
  next[index] = pitch;
  storeSheet(next);
  showForm();
  feedback.textContent = "Pitch " + (index + 1) + " saved · " + itemText(sum(pitch.counts)) + ".";
});

cancel.addEventListener("click", () => {
  showForm();
  group.focus();
});
node("#clear").addEventListener("click", () => {
  if (!window.confirm("Delete all saved pitches for " + setting.selectedOptions[0].text + " in this tab?")) return;
  // A previous write can fail after earlier rows have already been stored.
  try {
    sessionStorage.removeItem(sheetKey);
    loadSheet();
    feedback.textContent = "Sheet cleared.";
  } catch {
    pitches = [];
    useMemory();
    feedback.textContent = "Page cleared. Could not clear tab storage. Older rows may return on reload.";
  }
  showForm();
});
node("#download").addEventListener("click", () => {
  const label = setting.selectedOptions[0].text;
  const lines = [["Setting", "No.", "Time UAE", "Group", "Read?", ...categories, "Total", "Observer search seconds"]];
  pitches.forEach((row, index) => {
    lines.push([label, String(index + 1), row.time, row.group, row.read, ...row.counts.map(String),
      String(sum(row.counts)), String(row.seconds)]);
  });
  const data = lines.map(line => line.join(",")).join("\r\n") + "\r\n";
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([data], {type:"text/csv;charset=utf-8"}));
  link.download = "liwa-" + setting.value + "-" + uaeTime().slice(0,10) + ".csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
});

loadSheet();
showForm();
node(".entry").hidden = false;
node(".log").hidden = false;
