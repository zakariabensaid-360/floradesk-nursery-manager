

const modal = document.getElementById("modal");
const form = document.getElementById("plant-form");
const closeBtn = document.getElementById("close-modal");
const fields = {
  name: {
    input: document.getElementById("name-input"),
    error: document.getElementById("name-error"),
    validate: (el) =>
      el.value.trim() === "" ||
      /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(el.value.trim()),
  },
  scientificName: {
    input: document.getElementById("scientific-name-input"),
    error: document.getElementById("scientific-name-error"),
    validate: (el) =>
      el.value.trim() === "" ||
      /^[\p{L}]+(?:[ -][\p{L}]+)*$/u.test(el.value.trim()),
  },
  category: {
    input: document.getElementById("category-input"),
    error: document.getElementById("category-error"),
    validate: (el) =>
      el.value.trim() === "" ||
      /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(el.value.trim()),
  },
  exposition: {
    input: document.getElementById("exposition-input"),
    error: document.getElementById("exposition-error"),
    validate: (el) =>
      el.value.trim() === "" ||
      /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(el.value.trim()),
  },
  watering: {
    input: document.getElementById("watering-input"),
    error: document.getElementById("watering-error"),
    validate: (el) =>
      el.value.trim() === "" ||
      /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(el.value.trim()),
  },
  quantity: {
    input: document.getElementById("quantity-input"),
    error: document.getElementById("quantity-error"),
    validate: (el) =>
      el.value.trim() === "" ||
      (Number.isInteger(Number(el.value)) && Number(el.value) >= 0),
  },
  price: {
    input: document.getElementById("price-input"),
    error: document.getElementById("price-error"),
    validate: (el) =>
      el.value.trim() === "" ||
      (!isNaN(Number(el.value)) && Number(el.value) > 0),
  },
};

function validateField(field) {
  const isValid = field.validate(field.input);
  const targetBorder = field.container || field.input;

  if (isValid) {
    field.error.classList.add("hidden");
    targetBorder.classList.remove("border-red-500");
  } else {
    field.error.classList.remove("hidden");
    targetBorder.classList.add("border-red-500");
  }

  return isValid;
}

function validateForm() {
  let isFormValid = true;

  for (const key in fields) {
    const fieldValid = validateField(fields[key]);
    if (!fieldValid) isFormValid = false;
  }

  return isFormValid;
}


for (const key in fields) {
  const field = fields[key];
  const eventType = field.input.type === "file" ? "change" : "input";

  field.input.addEventListener(eventType, () => {
    validateField(field);
  });
}

// Handle Form Submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  // Collect validated form data
  const formData = new FormData(form);
  const plantData = Object.fromEntries(formData.entries());
  console.log("Valid Plant Data:", plantData);

  // Reset and close modal
  resetForm();
  modal.close();
});

function resetForm() {
  form.reset();
  for (const key in fields) {
    const field = fields[key];
    const targetBorder = field.container || field.input;
    field.error.classList.add("hidden");
    targetBorder.classList.remove("border-red-500");
  }
}

closeBtn.addEventListener("click", () => {
  resetForm();
  modal.close();
});