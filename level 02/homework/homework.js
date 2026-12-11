
// 1.

let balance = 500

balance += 250
balance -= 120
balance *= 2
balance /= 4

console.log(balance)


// 2.

let points = 10

points += 5
points ++
points ++

points -= 3

points --
points --
points --


points *=2

console.log(points)


// 3.

let a = 25;
let b = 4;
let c = 3;

a1 = a /= b

a1 += c

b *= 3

c ++ 
c ++ 


a1 -= b



// 4.


let energy = 100

energy -= 15
energy--
energy--
energy--
energy *= 2
energy -= 40
energy /= 3
energy++
energy++

console.log(energy)



// 5.

let x = 48
let y = 6
let z = 5

x /= y
z += 2
x *= z
y++
x -= y
z -= 1
x /= z
y *= 2
x++

console.log(x, y, z)



// 6.

let score = 85

if (score > 50 && score < 100){
    console.log('you passed')
}
if (score <= 50){
    console.log('you failed')
}else{
    console.log('invalid score')
}


// 7.

let age = 16

let isstudent = true
let money = 50

if (isstudent == true && money >= 30){

    console.log('discount applied')

}if (age > 18 || money >= 100){
    console.log('special offer')
}else{
    console.log('no discount')
}


// 8.

let username = "goga";
let password = "12345";
let isBlocked = false;

if (username == 'goga' && password == '12345' && isBlocked == false){
    console.log('login successful')

}else{
    console.log('login failed')
}


// 9.

let a2 = 25;
let b2 = 10;
let c2 = 15;
let isActive = true;



if (a2 > b2 && c2 == 15){
    console.log('first condition')
}if (a2 == 25 || b2 > c2){
    console.log('second condition')

}if (a2 > c2 && isActive == true){
    console.log('third condition')

}if (b2 !== 10 || isActive == false){
    console.log('fourth condition')

}if (a2 !== b2 && b2!== c2 && a2 !== c2 ){
    console.log('all numbers are different')

}


// 10.


let price = 150;
let money2 = 200;
let isMember = true;
let hasDiscount = false;

if(money2 >= 200 && isMember == true){
    console.log('purchase with bonus')

}if(money2 >= 200 || hasDiscount == true){
    console.log('purchase is possible')
}if(money2 < 200 && hasDiscount == false){
    console.log('not enough money')
}if(isMember == true && hasDiscount == false){
    console.log('regular member')
}


// 11.


let health = 75;
let level = 10;
let coins = 120;
let isAlive = true;

if(isAlive == true && health > 50){
    console.log('ready to fight')
}if(level >= 10 && coins >= 100){
    console.log('new level unlocked')
}if(health > 0 && health < 100){
    console.log('health is normal')
}if(isAlive == false || health == 0){
    console.log('game over')
}


// 12.


let x2 = 20;
let y2 = 15;
let z2 = 30;
let isActive2 = true;
let isPremium = false;

if(x2 > y2 && z2 >x2){
    console.log('condition 1')
}if(x2 == 20 || y2 == 20){
    console.log('condition 2')

}if(isActive2 == true && isPremium == false){
    console.log('condition 3')

}if(x2 > 10 && y2 < 20 && z2 == 30){
    console.log('condition 4')

}if(isActive2 == false || isPremium == true){
    console.log('condition 5')

}if(x2, y2, z2 > 15){
    console.log('condition 6')

}
