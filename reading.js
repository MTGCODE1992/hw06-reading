// reading.js - კითხვის ერთი კვირა

let sum = 0;
let bigDays = 0;
let readingDays = 0;

// ციკლი 1-დან 7-მდე დღეებზე.
for (let day = 1; day <= 7; day++) {
  if (day === 4) {
    continue;
  }

  // პირველ დღეს 11 გვერდი, ყოველ მომდევნო დღეს ერთით მეტი.
  const pages = 10 + day;
  sum += pages;
  readingDays++;

  // თუ 13-ზე მეტი გვერდი წავიკითხეთ, გავზარდოთ მთვლელი
  if (pages > 13) {
    bigDays++;
  }
}

// საშუალოს გამოთვლა ციკლის შემდეგ (წაკითხული დღეების მიხედვით)
const average = sum / readingDays;

// 200-გვერდიანი წიგნის წაკითხვის დრო (დღეში 15 გვერდი)
const totalBookPages = 200;
const pagesPerDay = 15;
let readPages = 0;
let daysToFinish = 0;

// while ციკლი მუშაობს მანამ, სანამ წაკითხული გვერდები 200-ს არ მიაღწევს
while (readPages < totalBookPages) {
  readPages += pagesPerDay;
  daysToFinish++;
}

console.log(`(სულ წაკითხული გვერდები): ${sum}`);
console.log(`(13-ზე მეტგვერდიანი დღეები): ${bigDays}`);
console.log(`(წაკითხული დღეების რაოდენობა): ${readingDays}`);
console.log(`(საშუალო გვერდები დღეში): ${average}`);
console.log(`(200-გვერდიანი წიგნის დასრულება): ${daysToFinish}`);
