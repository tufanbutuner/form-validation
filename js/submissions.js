import { fields } from "./constants";

export function saveToLocalStorage(data) {
  data.id = crypto.randomUUID();

  const existingSubmissions = JSON.parse(
    localStorage.getItem("submissions") || "[]"
  );
  existingSubmissions.push(data);
  localStorage.setItem("submissions", JSON.stringify(existingSubmissions));
}

export function removeFromLocalStorage(id) {
  const existingSubmissions = JSON.parse(
    localStorage.getItem("submissions") || "[]"
  );
  const filtered = existingSubmissions.filter((item) => item.id !== id);
  localStorage.setItem("submissions", JSON.stringify(filtered));
}

export function loadFromLocalStorage() {
  const stored = JSON.parse(localStorage.getItem("submissions" || []));
  const tbody = document.getElementById("submissions-body");

  tbody.innerHTML = "";

  stored.forEach((data) => {
    const row = document.createElement("tr");
    fields.forEach((field) => {
      const td = document.createElement("td");
      td.className = "table-cell";
      td.textContent = data[field];
      row.appendChild(td);
    });

    const actionTd = document.createElement("td");
    actionTd.className = "table-cell";
    const removeButton = document.createElement("button");

    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      removeFromLocalStorage(data.id);
      loadFromLocalStorage();

      const banner = document.getElementById("removal-banner");
      banner.style.display = "block";
      banner.focus();
    });

    actionTd.appendChild(removeButton);
    row.appendChild(actionTd);

    tbody.appendChild(row);
  });
}

export function addSubmission() {
  const data = {};

  fields.forEach((field) => {
    data[field] = document.getElementById(field).value;
  });

  saveToLocalStorage(data);

  loadFromLocalStorage();

  form.reset();

  const banner = document.getElementById("success-banner");
  banner.style.display = "block";
  banner.focus();
}
