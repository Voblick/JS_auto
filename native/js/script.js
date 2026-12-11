const CORRECT_LOGIN = "student@mail.ru";
const CORRECT_PASSWORD = "Student123";
const STORAGE_KEY = "auth-data";

const form = document.querySelector("#login-form");
const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#password");
const saveCheckbox = document.querySelector("#save-session");
const loginError = document.querySelector("#login-error");
const passwordError = document.querySelector("#password-error");
const message = document.querySelector("#form-message");
const submitButton = form.querySelector(".submit-button");
const socialButtons = document.querySelectorAll(".social-button");

const isValidLogin = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const isValidPassword = (value) =>
  value.length >= 8 && /[a-zA-Zа-яА-Я]/.test(value) && /\d/.test(value);

function showMessage(text, type) {
  message.textContent = text;
  message.className = text ? "message message--" + type : "message";
}

function setError(input, errorElement, text) {
  errorElement.textContent = text;
  input.setAttribute("aria-invalid", String(Boolean(text)));
}

function validateForm(login, password) {
  const loginValid = isValidLogin(login);
  const passwordValid = isValidPassword(password);
  setError(loginInput, loginError, loginValid ? "" : "Введите почту в формате name@mail.ru");
  setError(
    passwordInput,
    passwordError,
    passwordValid ? "" : "Пароль: минимум 8 символов, буква и цифра"
  );
  return loginValid && passwordValid;
}

function saveAuthData(login, password) {
  const data = JSON.stringify({ login, password });
  if (saveCheckbox.checked) {
    localStorage.setItem(STORAGE_KEY, data);
    sessionStorage.removeItem(STORAGE_KEY);
  } else {
    sessionStorage.setItem(STORAGE_KEY, data);
    localStorage.removeItem(STORAGE_KEY);
  }
}

function loadAuthData() {
  const saved = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
  if (!saved) return null;
  try {
    const data = JSON.parse(saved);
    if (typeof data.login === "string" && typeof data.password === "string") return data;
  } catch {
    return null;
  }
  return null;
}

function restoreSession() {
  const data = loadAuthData();
  if (!data) return;
  loginInput.value = data.login;
  passwordInput.value = data.password;
  saveCheckbox.checked = localStorage.getItem(STORAGE_KEY) !== null;
  showMessage("Сохранённый вход: " + data.login, "info");
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  submitButton.classList.toggle("submit-button--loading", isLoading);
  submitButton.textContent = isLoading ? "Вход..." : "Войти";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const login = loginInput.value.trim();
  const password = passwordInput.value;

  if (!validateForm(login, password)) {
    showMessage("Проверьте поля формы", "error");
    return;
  }

  setLoading(true);
  showMessage("", "info");

  setTimeout(() => {
    setLoading(false);
    if (login.toLowerCase() === CORRECT_LOGIN && password === CORRECT_PASSWORD) {
      saveAuthData(login, password);
      showMessage("Вы вошли как " + login, "success");
    } else {
      showMessage("Неверный логин или пароль", "error");
    }
  }, 600);
});

loginInput.addEventListener("input", () => setError(loginInput, loginError, ""));
passwordInput.addEventListener("input", () => setError(passwordInput, passwordError, ""));

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showMessage("Вход через " + button.dataset.provider + " пока недоступен", "info");
  });
});

restoreSession();
