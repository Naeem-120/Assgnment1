type TDataType = string|number ;

const checkType = (data : TDataType):string=>{
    if(typeof data === 'string'){
        return "String";
    }
    else if(typeof data === 'number'){
        return "Number";
    }
    else{
        return "Unknown Type";
    }
}

const check1 = checkType("Hello");
console.log(check1);

const check2 = checkType(42);
console.log(check2);

