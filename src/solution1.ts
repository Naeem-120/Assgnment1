const filterEvenNumbers = (num:number[]):number[]=>{
    return num.filter((n) => n % 2 === 0);
}

const checkeven1 = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(checkeven1);


const checkeven2 = filterEvenNumbers([10, 15, 20, 25, 30]);
console.log(checkeven2);

const checkeven3 = filterEvenNumbers([7, 14, 21, 28, 35]);
console.log(checkeven3);