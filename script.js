let score = 0;

let resources = ["Камінь", "Лід", "Метал"];

function getResource() {

  // случайный ресурс
  let index = Math.floor(Math.random() * resources.length);
  let randomResource = resources[index];

  // показать что выпало
  document.getElementById("found").innerText = "Ти знайшов: " + randomResource;

  // начисление очков
  if (randomResource == "Камінь") {
    score = score + 1;
  }

  if (randomResource == "Лід") {
    score = score + 2;
  }

  if (randomResource == "Метал") {
    score = score + 5;
  }

  // обновить счёт
  document.getElementById("score").innerText = score;
}