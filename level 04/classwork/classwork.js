

let character = "wizard";

switch (character){
    case 'wizard':
        console.log('გამოიტანეთ "თქვენ ხართ ჯადოქარი და შეგიძლიათ გამოიყენოთ მაგია!')
        break
    case 'warrior':
        console.log('გამოიტანეთ "თქვენ ხართ მეომარი და გაქვთ ძლიერი თავდაცვა!')
        break
    case 'archer':
        console.log('გამოიტანეთ "თქვენ ხართ მშვილდოსანი და შეგიძლიათ შეტევა შორიდან!')
        break
    case 'healer':
        console.log('თქვენ ხართ მკურნალი და შეგიძლიათ გუნდის დახმარება!')
        break
    default:
        console.log('unknown character')
}



let score = 85

switch (true){
    case score < 0 || score > 100:
        console.log('invalid score')
        break
    case score >= 90 && score <= 100:
        console.log('excellent')
        break
    case score  >= 75 && score <= 89:
        console.log('very good')
        break
    case score >= 50 && score <= 74:
        console.log('good')
        break
    case score >= 30 && score <= 49:
        console.log('needs improvement')
        break
    default:
        console.log('failed')
}