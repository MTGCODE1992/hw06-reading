// reading.js - კითხვის ერთი კვირა / a week of reading

// ჯამის, 13-ზე მეტგვერდიანი დღეებისა და წაკითხული დღეების მთვლელები
// Counters for total pages, days with more than 13 pages, and actual reading days
let sum = 0;
let bigDays = 0;
let readingDays = 0;

// ციკლი 1-დან 7-მდე დღეებზე / Loop through days 1 to 7
for (let day = 1; day <= 7; day++) {
  // მე-4 დღე დასვენების დღეა — გამოვტოვოთ continue-თი
  // Day 4 is a rest day — skip it using continue
  if (day === 4) {
    continue;
  }

  // პირველ დღეს 11 გვერდი, ყოველ მომდევნო დღეს ერთით მეტი
  // 11 pages on day 1, increasing by 1 each day
  const pages = 10 + day;

  // გვერდების დამატება ჯამში და წაკითხული დღეების გაზრდა
  // Add pages to the total sum and increment reading days
  sum += pages;
  readingDays++;

  // თუ 13-ზე მეტი გვერდი წავიკითხეთ, გავზარდოთ bigDays მთვლელი
  // If more than 13 pages were read, increment the bigDays counter
  if (pages > 13) {
    bigDays++;
  }
}

// საშუალოს გამოთვლა ციკლის შემდეგ (წაკითხული დღეების მიხედვით)
// Calculate the average after the loop (based on actual reading days)
const average = sum / readingDays;

// 200-გვერდიანი წიგნის წაკითხვის დრო (დღეში 15 გვერდი)
// Days needed to finish a 200-page book (15 pages per day)
const totalBookPages = 200;
const pagesPerDay = 15;
let readPages = 0;
let daysToFinish = 0;

// while ციკლი მუშაობს მანამ, სანამ წაკითხული გვერდები 200-ს არ მიაღწევს
// The while loop runs until read pages reach or exceed 200
while (readPages < totalBookPages) {
  readPages += pagesPerDay;
  daysToFinish++;
}

// შედეგების დაბეჭდვა / Print the results
console.log(`Total pages read (სულ წაკითხული გვერდები): ${sum}`);
console.log(`Days with > 13 pages (13-ზე მეტგვერდიანი დღეები): ${bigDays}`);
console.log(`Reading days counted (წაკითხული დღეების რაოდენობა): ${readingDays}`);
console.log(`Average pages per reading day (საშუალო გვერდები დღეში): ${average}`);
console.log(`Days to finish a 200-page book (200-გვერდიანი წიგნის დასრულება): ${daysToFinish}`);