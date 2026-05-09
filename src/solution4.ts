type TUser = {
    id:number;
    name:string;
    age:number;
}

const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
    return obj[key];
}
const user1: TUser = {
    id:1,
    name:"John Doe",
    age:30
}
const getProperty1 = getProperty(user1, 'name');
console.log(getProperty1); 