
// 1.

let username = "Goga";
let age = 16;
let city = "";


console.log(username ? 'welcome': 'no username')

console.log(city ? 'city:tbilisi' : 'city not provided')


// 2.

let cartItems = 0;
let discount = 15;
let coupon = "";


console.log(cartItems ? 'product added' : 'cart is empty')

console.log(discount ? 'discount' : 'no discount')

console.log(coupon ? 'coupon' : 'no coupon')



// 3.

let playerName = "Nika";
let hasAccount = true;
let energy = 0;


consosole.log(playerName ? 'name added': 'name not found')

console.log(hasAccount ? (energy > 0 ? 'game start' : 'no energy '): 'no account')


// 4.

let username2 = "Giorgi";
let age2 = 17;
let ticket = "";
let isStudent = true;

console.log(username2 ? (age2 >= 18 ? (ticket ? 'ticket purchased' : 'ticket not purchased'): (ticket ? (isStudent ? 'student discount': 'regular ticket'): 'ticket not purchased')) : 'enter your name')



// 5.

let username3 = "David";
let email = "";
let password = "12345";
let isVerified = false;


console.log(username3 ? (email ?(password ? (isVerified ? 'login successful' : 'Account verification required'): 'password required'): 'email required'): 'username required')



// 6.

let username4 = "Nika";
let profilePicture = "";
let followers = 250;
let bio = "";

console.log(username4 ? 'username is missing' : 'welcome' + username4)

console.log(profilePicture ? 'profile picture loaded': 'default profile picture')

console.log(followers ? 'you have followers' : 'no followers yet')

console.log(bio ? 'bio added' : 'bio is empty')



// 7.

let studentName = "Giorgi";
let courseName = "JavaScript";
let completedLessons = 0;
let certificate = "";


console.log(studentName ? 'student: giorgi' : 'student name required')

console.log(courseName ? 'course selected' : 'no course selected')

console.log(completedLessons ? 'lessons are in progress' : 'no lessons selected')

console.log(certificate ? 'certificate available' : 'certificate not available')



// 8.

let customerName = "Ana";
let selectedMeal = "";
let tableNumber = 0;
let isPaid = false;


console.log(customerName ? ana : 'customer name required')

console.log(selectedMeal ? 'meal selected' : 'please select a meal')

console.log(tableNumber ? 'table number: ' + tableNumber : 'table number not assigned')

console.log(isPaid ? 'order confirmed' : 'payment required')