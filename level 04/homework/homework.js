

// 1.

let day = 3;

switch (day){
    case 1:
        console.log('monday')
        break
    case 2:
        console.log('tuesday')
        break
    case 3:
        console.log('wednesday')
        break
    case 4:
        console.log('thursday')
        break
    case 5:
        console.log('friday')
        break
    case 6:
        console.log('saturday')
        break
    case 7:
        console.log('sunday')
        break

    default:
        console.log('invalid day')
}


// 2.

let vehicle = 'motorcycle'

switch(vehicle){
    case 'car':
        console.log('four wheels')
        break
    case 'motorcycle':
        console.log('two wheels')
        break
    case 'bus':
        console.log('public transport')
        break
    case 'truck':
        console.log('cargo transport')
        break

    default:
        console.log('unknown vehicle')
}


// 3.


let format = 'pdf'

switch (format){
    case 'jgp':
        console.log('image file')
        break
    case 'png':
        console.log('image file')
        break
    case 'mp3':
        console.log('audio file')
        break
    case 'mp4':
        console.log('video file')
        break
    case 'pdf':
        console.log('document file')
        break
    case 'txt':
        console.log('text file')
        break
}


// 4.

let consolename = 'playstation'

switch (consolename){
    case 'playstation':
        console.log('sony console')
        break
    case 'xbox':
        console.log('microsoft console')
        break
    case 'switch':
        console.log('nintendo console')
        break
    case 'pc':
        console.log('personal computer')

    default:
        console.log('unknown platform')

}


// 5.


let food = 'pizza';

switch (food){
    case 'pizza':
        console.log('italian food')
        break
    case 'pasta':
        console.log('italian food')
        break
    case 'sushi':
        console.log('japanese food')
        break
    case 'burger':
        console.log('fast food')
    case 'taco':
        console.log('mexican food')
    case 'khinkali':
        console.log('georgian food')

}

// switch true -----


// 6.

let speed = 65;

switch (true){
    case speed < 0:
        console.log('invalid speed')
        break
    case speed > 0 && speed <= 10:
        console.log('very slow')
        break
    case speed > 11 && speed <= 30:
        console.log('slow')
        break
    case speed > 31 && speed <= 70:
        console.log('good')
        break
    case speed > 71 && speed <= 100:
        console.log('very fast')
        break
    case speed > 100:
        console.log('excellent')
}


// 7.

let weight = 24;

switch (true){
    case weight < 0 && weight > 50:
        console.log('invalid weight')
        break
    case weight > 0 && weight <= 10:
        console.log('small baggage')
        break
    case weight > 10 && weight <= 20:
        console.log('medium baggage')
    case weight > 20 && weight <= 30:
        console.log('large baggage')
    case weight > 30 && weight <= 50:
        console.log('extra large baggage')
}


// 8.

let username = 'david'
let email = 'david@gmail.com'
let password = 123456

switch (true){

    case username == false || email == false:
        console.log('missing information')
        break
    case username.length < 3:
        console.log('username too short')
        break
    case !email.includes('@'):
        console.log('invalid email')
        break
    case password.length < 6:
        console.log('weak password')
        break

    default:
        console.log('registration successful')
}


// 9. 


let character = "Warrior";
let health = 75;
let level = 20;

switch (true){

    case character === 'warrior' && health > 50:
        console.log('warrior ready')
        break;
    case character === 'mage' && health > 30:
        console.log('mage ready')
        break;
    case health <= 0:
        console.log('character defeated')
        break;
    case health > 0 && health <= 30:
        console.log('critical health')
        break;
    case level > 50 && health > 70:
        console.log('elite player')
        break;
    default:
        console.log('unknown status')
}


// 10.

let drink = "coffee";
let size = "large";
let temperature = "hot";

switch (true){
    case drink === '' || size === '':
        console.log('incomplete order')
        break
    case drink === 'coffee' && size === 'large':
        console.log('large coffee ordered')
        break
    case drink === 'tea' && temperature === 'cold':
        console.log('ice tea ordered')
        break
    case (drink === 'coffee' || drink === 'tea') &&
        size !== 'small' &&
        size !== 'medium' &&
        size !== 'large':
        console.log('invalid size')
        break
    case drink === 'juice' && temperature === 'cold':
        console.log('cold juice ordered')
        break
    default:
        console.log('unavailable drink')
}


// 11.

let username2 = 'giorgi'
let isVerified = true
let purchaseCount = 12

let status = !username

!username ? 'guest' : isVerified ? purchaseCount >= 10 ? 'vip customer' :'regular customer' : 'unverified user'

console.log(status)


// 12.

let playerName = "Alex";
let level1 = 25;
let completedMissions = 8;
let hasReward = true;

