// 1. 

const arr = ['apple', 'banana', 'orange', 'kiwi'];

// Через for
let result = '';
for (let i = 0; i < arr.length; i++) {
  result += arr[i];
  if (i < arr.length - 1) {
    result += ',';
  }
}
console.log('Через for:', result);

// Через join
const joined = arr.join(',');
console.log('Через join:', joined);

// 2. Працюємо колекцією з trello
let cards = [
  'Task 1',
  'Task 2',
  'Task 3',
  'Task 4'
];

// 3. Видалити
const indexToDelete = cards.indexOf('Task 2');
if (indexToDelete !== -1) {
  cards.splice(indexToDelete, 1);
}
console.log('Після видалення:', cards);

// 4. Додати
cards.push('Task 5');
console.log('Після додавання:', cards);

// 5. Оновити 
const indexToUpdate = cards.indexOf('Task 3');
if (indexToUpdate !== -1) {
  cards[indexToUpdate] = 'Task 3 updated';
}
console.log("Після оновлення:", cards);