import { fields } from "./constants";

export function setError(field, message) {
  const error = document.getElementById(`${field}-error`);
  error.textContent = message;
  error.classList.add("error");
}

export function clearError(field) {
  const error = document.getElementById(`${field}-error`);
  error.textContent = "";
  error.classList.remove("error");
}

function isValidName(name) {
  return name.length >= 2 && /^[a-zA-Z\s]+$/.test(name);
}

function isValidEmail(email) {
  return email.includes("@") && email.includes(".");
}

function isValidPhone(phone) {
  // At least 11 digits and ignore spaces
  return phone.length >= 11 && /^\d+$/.test(phone.replace(/\s/g, ""));
}

function isValidDate(date) {
  const today = new Date();
  const inputDate = new Date(date);
  return inputDate <= today;
}

export function validateForm() {
  let isValid = true;

  fields.forEach((field) => {
    const value = document.getElementById(field).value.trim();

    if (!value) {
      setError(field, `${field} is required.`);
      isValid = false;
      return;
    }

    if (field === "name" && !isValidName(value)) {
      setError(field, "Please enter a valid name.");
      isValid = false;
    } else if (field === "email" && !isValidEmail(value)) {
      setError(field, "Please enter a valid email address.");
      isValid = false;
    } else if (field === "phone" && !isValidPhone(value)) {
      setError(field, "Please enter a valid phone number.");
      isValid = false;
    } else if (field === "dob" && !isValidDate(value)) {
      setError(field, "Please enter a valid date of birth.");
      isValid = false;
    } else {
      clearError(field);
    }
  });

  return isValid;
}
