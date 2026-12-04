/* 1)შეამოწმე, იწყება თუ არა "Giorgi" ასო "G"-ით.
    შეამოწმე, არის თუ არა "Goga"-ს სიგრძე 5 სიმბოლო.
    ორივე შედეგი დაბეჭდე.*/

console.log('Giorgi'.startsWith('G'))

console.log('Goga'.length)


/* 2)გამოიყენე შემდეგი ტექსტი:

"   javascript is very interesting   "
1. მოაშორე ზედმეტი გამოტოვებები.
2. გადაიყვანე მთელი ტექსტი დიდ ასოებში.
3. შეცვალე "INTERESTING" სიტყვით "POWERFUL".
4. დაბეჭდე საბოლოო ტექსტის სიგრძე. */

let text = "   javascript is very interesting   "

text = text.trim()
text = text.toUpperCase()
text = text.replace("INTERESTING", "POWERFUL")

console.log(text)
console.log(text.length)


/* 3)
გამოიყენე სახელი "   Nika   "
1. მოაშორე სახელს ზედმეტი გამოტოვებები.
2. შეამოწმე, იწყება თუ არა სახელი "N"-ით. */

const name = "   Nika   "
const name2 = name.trim()
console.log(name2.startsWith('N'))
console.log(name2)


/* 4)გამოიყენე:

"I love programming. Programming is interesting."
1. ყველა "Programming" ჩაანაცვლე "JavaScript"-ით.
2. მიღებული ტექსტი გადაიყვანე პატარა ასოებში.
3. შეამოწმე, იწყება თუ არა ტექსტი "i love"-ით.
4. დაბეჭდე ტექსტის სიგრძე. */

const sentence = "I love programming. programming is interesting."
const sentence2 = sentence.replaceAll('programming', 'JavaScript')
const sent = sentence2.toLowerCase()
console.log(sent.startsWith('I love'))


/* 5) სახელის დამუშავება
პირდაპირ გამოიყენე "   Goga Chalauri   ".
1. მოაშორე ზედმეტი გამოტოვებები.
2. გადაიყვანე ყველა ასო დიდ ასოებში.
3. დაბეჭდე სახელის სიგრძე.
4. დაბეჭდე სახელის პირველი 4 სიმბოლო.
5. გაიმეორე მიღებული სახელი 3-ჯერ. */

const goga = "   Goga Chalauri   "
const goga2 = goga.trim()
const uppercase = goga2.toLowerCase()
const letters = uppercase.slice(0,5)
console.log(letters.repeat(3))


/* 6)"I love javascript because javascript is very interesting"
1. ყველა "javascript" ჩაანაცვლე "programming"-ით.
2. ყველა "I" ჩაანაცვლე "We"-ით.
3. მიღებული ტექსტი გადაიყვანე დიდ ასოებში.
4. დაბეჭდე ტექსტის სიგრძე.
5. დაბეჭდე ტექსტის პირველი 15 სიმბოლო. */

const js = "I love javascript because javascript is very interesting"
const p = js.replaceAll('javascript', 'programming')
const i = p.replace('I', 'We')

const upperc = i.toUpperCase()

console.log(upperc.length)
console.log(upperc.slice(0,16))


/* 7)გამოიყენე შემდეგი მონაცემები:
- პროდუქტის სახელი: "gaming mouse"
- ფასი: 150
- რაოდენობა: 3
- მაღაზია: "TECH STORE"
1. დაბეჭდე პროდუქტის სახელი დიდი ასოებით.
2. გამოთვალე სამი პროდუქტის საერთო ფასი.
3. დაბეჭდე შემდეგი ფორმატის წინადადება:
"TECH STORE-ში gaming mouse-ის 3 ცალი ღირს 450 ლარი."
4. პროდუქტის სახელი გაიმეორე 2-ჯერ.
5. დაბეჭდე მაღაზიის სახელის სიგრძე. */

const product = "gaming mouse"
const price = 150
const quantity = 3
const store = "TECH STORE"

console.log(product.toUpperCase())

const total = price * quantity
console.log(total)
console.log(`${store}-ში ${product}-ის ${quantity} ცალი ღირს ${total} ლარი.`)
console.log(product.repeat(2))
console.log(store.length)


/* 9)გამოიყენე:
- სახელი: "   NIKA   "
- გვარი: "BERIDZE"
- ასაკი: 17
- ქალაქი: "TBILISI"
- ჰობი: "football"
1. სახელი გადაიყვანე პატარა ასოებში და მოაშორე ზედმეტი გამოტოვებები.
2. გვარი გადაიყვანე პატარა ასოებში.
3. ქალაქი გადაიყვანე დიდ ასოებში.
4. ჰობი გაიმეორე 3-ჯერ.
5. ყველა ინფორმაცია გააერთიანე ერთ წინადადებაში.
6. დაბეჭდე საბოლოო წინადადების სიგრძე. */

const nika = '   NIKA   '
const trimmed = nika.trim()
const lower = trimmed.toLowerCase()

const beridze = 'BERIDZE'
const lower2 = beridze.toLowerCase()

const city = 'TBILISI'
const lower3 = city.toLowerCase()

const football = 'football'
const hobby = football.repeat(3)

console.log(`name: ${lower} last name: ${lower2} city: ${lower3} hobby: ${hobby}`)



/* 10)"hello my friend, my friend is learning javascript. javascript is amazing!"
1. ყველა "friend" ჩაანაცვლე "student"-ით.
2. ყველა "javascript" ჩაანაცვლე "programming"-ით.
3. "amazing" ჩაანაცვლე "interesting"-ით.
4. მთელი ტექსტი გადაიყვანე დიდ ასოებში.
5. დაბეჭდე ტექსტის პირველი 25 სიმბოლო.
6. დაბეჭდე ტექსტის სიგრძე.
7. საბოლოო ტექსტი გაიმეორე 2-ჯერ. */

const text1 = "hello my friend, my friend is learning javascript. javascript is amazing!"
const friend = text1.replaceAll('friend', 'student')
const javascript = text1.replaceAll('javascript', 'programming')
const amazing = text1.replace('amazing', 'interesting')

const uppercs = amazing.toUpperCase()
const sliced = uppercs.slice(0,26)
console.log(sliced.length)
console.log(sliced.repeat(2))