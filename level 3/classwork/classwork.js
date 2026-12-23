
// 1.

let username = 'giorgi'

if (username ){
    console.log('welcome, ' + username)
}else{
    console.log('please enter your name')
}


// 2.

let username2 = "Nika";
let age = 0;
let email = "";

if(username2){
    console.log('username exists')
}else{
    console.log('username is missing')
}

if(age){
    console.log('age is provided')
}else{
    console.log('age is missing')
}

if(email){
    console.log('email is provided')
}else{
    console.log('email is missing')
}



// 3.

let temperature = 28;
let isRaining = false;
let windSpeed = 15;

console.log(temperature > 25 ? 'hot':'cold')

console.log(isRaining ? 'take an umbrella' : 'no umbrella needed')

console.log(windSpeed > 20 ? 'windy' : 'normal wind')


// 4.

let points = 100

console.log(points >= 90 ? 'pro player' : points > 70 && points <= 89 ? 'advanced player': points >40 && points <= 69 ?'intermediate player' : 'beginner player')


// 5.

let rating = 8

console.log(rating >= 9 ? 'masterpiece' : rating >= 7 ? 'very good' : rating >= 5 ? 'average' : 'bad game')