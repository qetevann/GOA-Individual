


// 1.

const { type } = require("express/lib/response")


const playername = 'giorgi'
const gamename = 'tamashis saxeli'
const playerscore = 0
const coins = 0
const level = 10

playerscore +=100
coins += 50
coins -= 20

level ++

console.log(typeof playername)
console.log(typeof gamename)
console.log(typeof playerscore)
console.log(typeof coins)
console.log(typeof level)


// 2.

// 1.  15 > 8                 // ______ true
// 2.  25 <= 20               // ______false
// 3.  10 + 5 === 15          // ______true
// 4.  20 - 5 !== 15          // ______true
// 5.  8 * 3 > 20             // ______true
// 6.  100 / 4 <= 25          // ______true
// 7.  15 + 10 >= 25          // ______true
// 8.  50 - 20 < 30           // ______false
// 9.  7 * 4 === 28           // ______true
// 10. 100 - 45 !== 55        // ______false

// 11. "10" == 10             // ______true
// 12. "15" === 15            // ______false
// 13. "20" != 20             // ______true
// 14. "25" !== 25            // ______false
// 15. 5 + "5" === "55"       // ______false
// 16. 10 + 5 == "15"         // ______false
// 17. 20 * 2 === "40"        // ______false
// 18. 30 / 3 == "10"         // ______true

// 19. 5 ** 2 > 20            // ______true
// 20. 100 % 3 === 1          // ______true
// 21. 45 / 5 >= 9            // ______true
// 22. 12 * 2 - 4 === 20      // ______true
// 23. 50 - 5 * 2 > 35        // ______true
// 24. 100 / 2 + 10 === 60    // ______true
// 25. 3 ** 3 <= 27           // ______true