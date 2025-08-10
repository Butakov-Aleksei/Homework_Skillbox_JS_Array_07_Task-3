//Функция обработки ввода
function isValidString(str) {
  if (str === null) {
    console.log("Ввод отменен пользователем.");
    return null;
  }
  if (str.trim() === "") {
    console.log("Были введены пробелы либо ничего");
    return str.trim();
  }
  return str;
}

//Фильтрация
function filter(arr, param) {
  let filterArr = [];
  for (let item of arr) {
    if (item >= param) {
      filterArr.push(item);
    }
  }
  return filterArr;
}

//Сортировка
function sort(arr) {
  //Добавил новый массив, чтобы возвращать его и не менять исходный,
  //т. е. чтобы исходный массив был не отсортирован, не изменен
  let sortArr = arr;
  for (let i = 0; i < sortArr.length; i++) {
    for (let j = 0; j < sortArr.length - 1; j++) {
      if (sortArr[j] > sortArr[j + 1]) {
        let temp = sortArr[j];
        sortArr[j] = sortArr[j + 1];
        sortArr[j + 1] = temp;
      }
    }
  }
  return sortArr;
}

//Преобразование массива, элементы которого начинаются с большой буквы
//Используется метод substr(позиция, длина)
function updateToUpperCaseFirstSimbolItem(arr) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] = arr[i].trim().substr(0, 1).toUpperCase() + arr[i].trim().substr(1).toLowerCase();
  }
  return arr
}

//Отрисовка списка
function renderList(arr) {
  sort(updateToUpperCaseFirstSimbolItem(arr));
  basketList.innerHTML = "";
  for (let i = 0; i < arr.length; i++) {
    let indexEl = `'${i + 1}'`;
    let itemEl = document.createElement('li');
    itemEl.classList.add('basket__item');
    itemEl.textContent = arr[i];
    itemEl.tabIndex = 0;

    itemEl.style.setProperty('--count-list', indexEl);

    itemEl.onclick = function () {
      removeItem(arr[i], arr);
    }

    itemEl.onkeydown = (event) => {
      if (event.key === 'Enter') {
      event.preventDefault();
      removeItem(arr[i], arr);
    }
    }

    basketList.appendChild(itemEl);
  }
  return basketList;
}

//Функция удаления продукта из списка
//Используется метод splice(позиция, кол-во для удаления)
function removeItem(item, arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === item) {
      arr.splice(i, 1);
      renderList(arr);
      console.log(`Массив после удаления: ${arr}`);
    }
  }
}

//Исходный массив
let basketArr = ["Книга", "Макароны", "Арбуз", "Кофе", "Молоко", "Яблоки", "Сахар"];
console.log(`Исходный массив: ${basketArr}`);

//DOM-список
const basketList = document.querySelector('.basket__list');

//DOM-кнопки
const btnAddProduct = document.getElementById('addProduct');

//Клик по кнопке добавить продукт
btnAddProduct.onclick = function () {
  let newProduct = isValidString(prompt("Введите новый товар"));
  if (newProduct === "") {
    alert("Название товара не введено!");
    return;
  }
  if (!newProduct) {
    return;
  }
  basketArr.push(newProduct);
  console.log(`Клик:
    Новый продукт: ${newProduct};
    Массив с новым продуктом в конце: ${basketArr}`);
    renderList(sort(updateToUpperCaseFirstSimbolItem(basketArr)));
    console.log(`Отсортированный массив с новым продуктом: ${basketArr}`);
  }

  //Запуск отрисовки списка
  renderList(basketArr);
  console.log(`Отсортированный массив при первой загрузке страницы ${basketArr}`);
