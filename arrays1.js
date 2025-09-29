let library = [
  ["The Ranger's Apprentice", "Witchcraft Therapy", "Uglies"],
  ["The Monsters Know What They're Doing", "The Complete Works of Sir Arthur Conan Doyle", "All About Me"],
  ["The Color Purple", "Norse Mythology", "The Hobbit"]
];

console.log(library[0][0]);
console.log(library[0][1]); 
console.log(library[0][2]); 
console.log(library[1][0]); 
console.log(library[1][1]);   
console.log(library[1][2]);
console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);

let row = 0;
let item = 0;
for (row = 0; row < library.length; row++) {
  for (item = 0; item < library[row].length; item++) {
    console.log(library[row][item]);
  }
}
// Task 4: Write a loop that prints all the items on the second shelf
for (item = 0; item < library[1].length; item++) {
  console.log(library[1][item]);
}

