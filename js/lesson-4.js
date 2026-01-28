//task1
// 1 - отримай body елемент і виведи його в консоль;
const body = document.querySelector("body");
console.log(body);
// 2 - отримай елемент id="title" і виведи його в консоль;
const title = body.querySelector("#title");
console.log(title);
// 3 - отримай елемент class="list" і виведи його в консоль;
const list = body.querySelector(".list");
console.log(list);
// 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;
const dataElements = body.querySelectorAll("[data-topic]");
console.log(dataElements);
console.log([...dataElements]);
// 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
console.log(dataElements[0]);
// 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
console.log(dataElements[dataElements.length - 1]);
// 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;
const sibling = title.nextElementSibling || title.previousElementSibling;
console.log(sibling);
// 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;
const allTitles3 = body.querySelectorAll("h3");
// 9 - для кожного елмента h3 додай class="active", який змінить колір заголовка на червоний колір
allTitles3.forEach((h) => {
  h.classList.add("active");
});
console.log(allTitles3);
// 10 - знайти елемент li який має атрибут data-topic з значенням "navigation" і виведи його в консоль;
// dataElements.forEach((datel) => {
//   if ((datel.dataset.topic = "navigation")) {
//     const liNavigation = datel;
//     console.log(liNavigation);
//   }
// });

const liNavigation = [...dataElements].find(
  (el) => el.dataset.topic === "navigation",
);
console.log(liNavigation);

// 11 - додай для знайденого елемента data-topic="navigation" атрибут style і зроби його backgroundColor жовтим
// liNavigation.setAttribute("style", "background-color: yellow");
liNavigation.style.backgroundColor = "yellow";

// 12 - у елемента data-topic="navigation" знайди елемент р і зміни його текст на "Я змінив тут текст!".
const dataElementParagraph = liNavigation.querySelector("p");
console.log(dataElementParagraph);
dataElementParagraph.textContent = "Я змінив тут текст!";
// 13 - створи const currentTopic = "manipulation"; після цього знайди елемент у якогоо атрибут data-topic має значення, яке зберігається у змінній currentTopic і виведи його в консоль;
const currentTopic = "manipulation";
const manipulationEl = [...dataElements].find(
  (el) => el.dataset.topic === currentTopic,
);
console.log(manipulationEl);

// 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;
// manipulationEl.style.backgroundColor = "blue";
manipulationEl.setAttribute("style", "background-color:lightblue");
// 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;
const headerCompleted = document.querySelector(".completed");
console.log(headerCompleted);
// 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"
const liHeaderCompleted = headerCompleted.closest("li");
liHeaderCompleted.remove();
// 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"
// const paragraph = "<p>Об'єктна модель документа (Document Object Model)</p>";
// title.insertAdjacentHTML("afterend", paragraph);

// const par = document.createElement("p");
// par.textContent = "Об'єктна модель документа (Document Object Model)";
// title.after(par);

title.outerHTML += `<p>Об'єктна модель документа (Document Object Model)</p>`;
// 18 - додай новий елемент списку у кінець списка, його заголовок це - "Властивість innerHTML" а опис (р)
//  - "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу".
// тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку
// list.innerHTML +=
//   "<h3>Властивість innerHTML</h3><p>Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу</p>";

const oneMoreLi = document.createElement("li");
const oneMoreHeader = document.createElement("h3");
const oneMoreP = document.createElement("p");

oneMoreHeader.textContent = "Властивість innerHTML";
oneMoreP.textContent =
  "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу";

oneMoreLi.append(oneMoreHeader, oneMoreP);
list.append(oneMoreLi);

// 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()
// const oneMoreLi =
//   "<h3>Властивість innerHTML</h3><p>Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу</p> ";
// list.insertAdjacentHTML("beforeend", oneMoreLi);
// 20 - очисти список
list.innerHTML = "";

///task2
// Створіть контейнер div (з класом number-container) в HTML-документі
// та динамічно створіть 100 блоків (з класом number) наповнивши їх рандомними
// числами від 1 до 100 і додайте їх до контейнера div(numberContainer).
// Парні числа повинні мати зелений фон (додати клас even),
// Непарні числа - жовтий фон (додати клас odd).
// const randomNumber = () => Math.floor(Math.random() * 100) + 1;

const numberContainer = document.querySelector(".number-container");
const randomNumber = () => Math.floor(Math.random() * 100) + 1;
for (let i = 0; i < 100; i++) {
  const block = document.createElement("div");
  block.classList.add("number");
  const number = randomNumber();
  block.textContent = number;
  if (number % 2 === 0) {
    block.classList.add("even");
  } else {
    block.classList.add("odd");
  }
  // numberContainer.insertAdjacentElement("beforeend", block);
  numberContainer.append(block);
}

///task3

const form = document.querySelector(".js-contact-form");
const input = form.querySelector(".js-username-input");
const namedFiled = document.querySelector(".js-username-output");

form.addEventListener("input", handleInput);
input.addEventListener("focus", handleFocusInput);
input.addEventListener("blur", handleBlurInput);
form.addEventListener("submit", handleUserName);
form.addEventListener("input", handleChangeName);

// Використовуй шаблон форми з файлу html.

// 1 - При події `input`, якщо користувач ввів в поле більше
// 6 символів то додати клас `success`. Якщо ж символів менше аніж 6,
// то клас `error`

function handleInput(event) {
  const userInput = event.target.value.trim();
  if (userInput.length > 6) {
    input.classList.remove("error");
    input.classList.add("success");
  } else {
    input.classList.remove("success");
    input.classList.add("error");
  }
}

// 2 - При події `focus` зроби перевірку на пустоту поля інпута,
// якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// якщо при фокусі поле непусте, то `outline` => `'3px solid green'`

function handleFocusInput(event) {
  const userInput = event.target.value.trim();
  if (userInput.length === 0) {
    input.style.outline = "3px solid red";
  } else {
    input.style.outline = "3px solid green";
  }
}

// 3 - При події `blur` зроби перевірку на пустоту поля інпута,
// якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// якщо при фокусі поле непусте, то `outline` => `'3px solid lime'`

function handleBlurInput(event) {
  const userInput = event.currentTarget.value.trim();
  if (userInput.length === 0) {
    input.style.outline = "3px solid red";
  } else {
    input.style.outline = "3px solid lime";
  }
}

// 4 - При події `submit`. Відміни поведінку браузера по змовчуванню.
// Дістань данні з інпуту і чек боксу, зроби перевірку,
// що інпут не порожній, також, що нажатий чек бокс у положення true,
// якщо користувач все виконав вірно, збери данні (userName)
// у обьект і виведи у консоль. У разі, якщо користувач не виконав
// одну із умов, виведи повідомлення. Також при події інпут реалізуй додавання
// ім`я користувача у span, замість слова "Anonymous".
// Якщо користувач ввів ім`я, а потім видалив, зроби так,
// щоб на місце повернулось дефолтне знаяення "Anonymous".
// При відправці форми, очисти інпут, верни чек бокс у положення
// false, верни дефолтне значення "Anonymous" у span.

function handleUserName(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const userInput = form.elements.username.value.trim();
  const acceptedCheck = form.elements.checkbox.checked;

  if (userInput && acceptedCheck) {
    const userData = {
      name: userInput,
      status: acceptedCheck,
    };

    console.log(userData);
  } else {
    alert(
      "the field is empty or conditions is not accepted. please check again.",
    );
  }

  form.elements.username.value = "";
  form.elements.checkbox.checked = false;
  namedFiled.textContent = "Anonymous";
}

function handleChangeName(event) {
  const userInput = event.target.value.trim();
  if (userInput === "") {
    namedFiled.textContent = "Anonymous";
    return;
  }
  namedFiled.textContent = userInput;
}
////task 4
// Використовуй шаблон розмітки з файлу html та напиши наступний функціонал:
// При кліку на кнопку "Зменшити" квадрат стає меньшим на 20 пікселів,
// При кліку на кнопку "Збільшити" - квадрат стає більшим на 20 пікселів.

const decreaseButton = document.querySelector(".js-decrease");
const increaseButon = document.querySelector(".js-increase");
const square = document.querySelector(".box");
const STEP = 20;

decreaseButton.addEventListener("click", handleDecrease);
increaseButon.addEventListener("click", handleIncrease);

function handleIncrease(event) {
  const squareSize = parseInt(getComputedStyle(square).width, 10);
  const newSize = squareSize + STEP;

  square.style.width = `${newSize}px`;
  square.style.height = `${newSize}px`;
}

function handleDecrease(event) {
  const squareSize = parseInt(getComputedStyle(square).width, 10);
  const newSize = squareSize - STEP;

  square.style.width = `${newSize}px`;
  square.style.height = `${newSize}px`;
}
