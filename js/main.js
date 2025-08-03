const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let firstName = document.querySelector("#firstName").value.trim();
  let lastName = document.querySelector("#lastName").value.trim();
  let email = document.querySelector("#email").value.trim();
  let message = document.querySelector("#message").value.trim();
  let radioButtoms = document.querySelectorAll('input[type="radio"]');
  let checkboxButton = document.querySelector('input[type="checkbox"]');
  let spansError = document.querySelectorAll("span.error");

  let emailRegex = /^[a-zA-Z0-9._]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;

  let selectedRadio = null;
  radioButtoms.forEach((radio) => {
    if (radio.checked) {
      selectedRadio = radio.value;
    }
  });

  if (!firstName || !lastName || !email || !message || !selectedRadio) {
    spansError.forEach((error) => {
      error.textContent = ``;
    });
  }
  let hasError = false;
  if (!firstName) {
    spansError[0].textContent = `This field is required`;

    hasError = true;
  }
  if (!lastName) {
    spansError[1].textContent = `This field is required`;
    hasError = true;
  }
  if (!email || !emailRegex.test(email)) {
    spansError[2].textContent = `Please enter a valid email address`;
    hasError = true;
  }
  if (!selectedRadio) {
    spansError[3].textContent = `Please select a query type`;
    hasError = true;
  }
  if (!message) {
    spansError[4].textContent = `This field is required`;
    hasError = true;
  }
  if (!checkboxButton.checked) {
    spansError[5].textContent = `To submit this form, Please consent to being contacted`;
    hasError = true;
  }
  if (hasError) {
    return;
  }
  const user = JSON.parse(localStorage.getItem("user")) || [];
  user.push({
    firstName,
    lastName,
    email,
    message,
    selectedRadio,
  });
  localStorage.setItem("user", JSON.stringify(user));

  console.log(`First Name: ${firstName}`);
  console.log(`Last Name: ${lastName}`);
  console.log(`Email: ${email}`);
  console.log(`Selected Radio: ${selectedRadio}`);
  console.log(`Message: ${message}`);
  form.reset();
});
let labels = document.querySelectorAll("form .form-group .row label");
labels.forEach((label) => {
  label.addEventListener("click", function () {
    labels.forEach((l) => l.classList.remove("selected"));
    label.classList.add("selected");
  });
});
