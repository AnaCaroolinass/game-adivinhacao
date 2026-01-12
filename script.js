let s = Math.floor(Math.random() * 15) + 1;
let num = document.getElementById("txtn");
let res = document.getElementById("res");
let veri = document.getElementById("verificar");
let tent = 1;
function verificar() {
  let n = Number(num.value);
  if (num.value.length == 0) {
    window.alert(`[ERRO] Digite um Valor!`);
  } else if (n == s) {
    res.innerHTML = `Vitória!!! \u{1F63B}`;
  } else {
    if (tent < 10) {
      let tentativasRestantes = 10 - tent;
      tent++;
      let item = document.createElement("p");
      res.appendChild(item);
      num.value = "";
      if (n > s) {
        item.innerHTML = `O número secreto é menor que ${n}. Restam ${tentativasRestantes} tentativas`;
      } else {
        item.innerHTML = `O número secreto é maior que ${n}. Restam ${tentativasRestantes} tentativas`;
      }
    } else {
      num.disabled = true;
      veri.disabled = true;
      res.innerHTML = `Game Over! \u{1F635}`;
    }
  }
}
function reiniciar() {
  s = Math.floor(Math.random() * 15) + 1;
  tent = 1;
  res.innerHTML = "";
  num.disabled = false;
  veri.disabled = false;
}
