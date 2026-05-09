const reverseString =(str:string):string=>{
    return str.split('').reverse().join('');
}

const reverse1 = reverseString("typescript");
console.log(reverse1);

const reverse2 = reverseString("hello world");
console.log(reverse2);

const reverse3 = reverseString("123456789");
console.log(reverse3);
