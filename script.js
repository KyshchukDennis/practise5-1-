const nameVal = prompt("Введіть ім'я:");
const jobVal = prompt("Введіть професію:");
const phoneVal = prompt("Введіть телефон:");
const container = document.getElementById('container');
const template = document.getElementById('card-template');
const rows = 12;
const cols = 3;
const table = document.createElement('table');
for (let r = 0; r < rows; r++) {
    const tr = document.createElement('tr');
    
    for (let c = 0; c < cols; c++) {
        const td = document.createElement('td');
        const cardContent = template.content.cloneNode(true);
        cardContent.querySelector('.name').textContent = nameVal;
        cardContent.querySelector('.job').textContent = jobVal;
        cardContent.querySelector('.phone').textContent = phoneVal;
        td.appendChild(cardContent);
        tr.appendChild(td);
    }
    table.appendChild(tr);
}
container.appendChild(table);