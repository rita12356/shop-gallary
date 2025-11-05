// Контейнеры всего содержимого страницы.
let rowNode = document.querySelector(`#row`);
let textNode = document.querySelector(`p`);
let button1Node = document.querySelector(`#button1`);
let button2Node = document.querySelector(`#button2`);
let button3Node = document.querySelector(`#button3`);




button1Node.addEventListener(`click`, function() {
    rowNode.innerHTML = `<img class="card-img-top" src="assets/apple.png" alt="Яблоко">`;
    textNode.innerHTML = `<b>Яблоко</b>`
    
  
});

button2Node.addEventListener(`click`, function() {
    rowNode.innerHTML =`<img class="card-img-top" src="assets/cheese.png" alt="Сыр">`;
    textNode.innerHTML = `<b>Сыр</b>`
    
    
});


button3Node.addEventListener(`click` , function() {
    
  rowNode.innerHTML = `<img class="card-img-top" src="assets/eggs.png" alt="Яйцо">`;
  textNode.innerHTML = `<b>Яйцо</b>`
  
});

