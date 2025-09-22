import { fields } from "./constants";
import { addSubmission, loadFromLocalStorage } from "./submissions";
import { clearError, validateForm } from "./validate";

const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validateForm()) {
    addSubmission();
  }
});

fields.forEach((field) => {
  document.getElementById(field).addEventListener("input", () => {
    clearError(field);
  });
});

document.addEventListener("DOMContentLoaded", loadFromLocalStorage);
