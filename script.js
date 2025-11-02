/*

//დავალება 1
function multiply(a, b) {
  return a * b;
}

console.log(multiply(4, 5));

//დავალება 2

function age(age) {
  if (age >= 18) {
    return "srulwlovania";
  } else {
    return "arasrulwlovania";
  }
}
console.log(age(19));

//დავალება 3

function isevenorodd(number) {
  if (number % 2 === 0) {
    return "luwia";
  } else {
    return "kentia";
  }
}
  
console.log(isevenorodd(4))


//davaleba 4 

function calendar(number) {
    if (number===1) {return "orshabati"}
    else if(number===2) {return "samshabati"}
    else if(number===3) {return "otxshabati"}
    else if(number===4) {return "xutshabati"}
    else if(number===5) {return "paraskevi"}
    else if(number===6) {return "shabati"}
    else if(number===7) {return "kvira"}
    else {return "ricxvi arasworia"}
}

console.log(calendar(5))

//davaleba 5

function shedareba(a,b) {
    if(a>b) {return"pirveli ricxvi metia meoreze"}
    else if (b>a) {return "meore ricxvi metia pirvelze"}
    else{return "tolia"}
}

console.log(shedareba(5,4))


//davaleba 6
function calculator(a,b,operator){
    if (operator==="+") {return a+b}
    else if (operator==="-") {return a-b}
    else if (operator==="*"){return a*b}
    else if (operator==="/"){return a/b}
}

console.log(calculator(20,5,"+"))


//davaleba 7

function temperature(celsius) {
  const fahrenheit = (celsius * 9) / 5 + 32;
  return `${celsius}°C = ${fahrenheit}°F`;
}

console.log(temperature(20));


//davaleba 8

function findmax(a, b, c) {
  return Math.max(a, b, c);
}

console.log(findmax(5, 8, 10));


//davaleba 9
function checkSign(num)  {
    if (num > 0) {
        return "რიცხვი დადებითია";
    } else if (num < 0) {
        return "რიცხვი უარყოფითია";
    } else {
        return "რიცხვი ნულიa";
    }
}

console.log(checkSign(5));   

//davaleba 10
function getMonthName(monthNumber) {
    if (monthNumber === 1) {
        return "იანვარი";
    } else if (monthNumber === 2) {
        return "თებერვალი";
    } else if (monthNumber === 3) {
        return "მარტი";
    } else if (monthNumber === 4) {
        return "აპრილი";
    } else if (monthNumber === 5) {
        return "მაისი";
    } else if (monthNumber === 6) {
        return "ივნისი";
    } else if (monthNumber === 7) {
        return "ივლისი";
    } else if (monthNumber === 8) {
        return "აგვისტო";
    } else if (monthNumber === 9) {
        return "სექტემბერი";
    } else if (monthNumber === 10) {
        return "ოქტომბერი";
    } else if (monthNumber === 11) {
        return "ნოემბერი";
    } else if (monthNumber === 12) {
        return "დეკემბერი";
    } else {
        return "შეყვანილი რიცხვი არასწორია";
    }
}

console.log(getMonthName(1))


//დავალება 11
function multiply(num) {
    if (num >= 5) {
        return num * 10;
    } else {
        return "რიცხვი მცირეა";
    }
}

console.log(multiply(8));  


//დავალება 12
function getSeason(seasonNumber) {
    if (seasonNumber === 1) {
        return "გაზაფხული";
    } else if (seasonNumber === 2) {
        return "ზაფხული";
    } else if (seasonNumber === 3) {
        return "შემოდგომა";
    } else if (seasonNumber === 4) {
        return "ზამთარი";
    } else {
        return "რიცხვი არასწორია. შეიყვანე რიცხვი 1-დან 4-მდე";
    }
}


console.log(getSeason(1)); 


//დავალება 13

function checkPrice(price) {
    if (price > 100) {
        return "ფასი მაღალია";
    } else {
        return "ფასი ნორმალურია";
    }
}

console.log(checkPrice(101));


//დავალება 14- ეს იგივე იყო რაც მეექვსე დავალება

function calculator(a,b,operator){
    if (operator==="+") {return a+b}
    else if (operator==="-") {return a-b}
    else if (operator==="*"){return a*b}
    else if (operator==="/"){return a/b}
}

console.log(calculator(20,5,"+"))



//დავალება 15

function positiveSum(a, b) {
    if (a > 0 && b > 0) {
        return a + b;
    } else {
        return "რომელიღაცა რიცხვი უარყოფითია";
    }
}

console.log(positiveSum(4,-5))
*/