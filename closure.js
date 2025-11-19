// function make(){ let i=0; return ()=>++i };
// const inc=make();
// console.log(inc(), inc());
// function outer(){
//     let counter = 0;
//     return function inner(){
//         counter++;
//         console.log(counter);
//     };
// }
// const fn = outer();// fn = inner
// fn();
// fn();
// fn();
// fn();
// fn();
function createUser(name,password){
    let balance = 0;
    return {
        getName: () => name,
        getBalance: (pass) =>{
            if (pass===password) {
                return balance
            }else
                return 'Access Denied'
        },
        deposit: (amount) => balance += amount,


    };
}

const user = createUser("Alice",123);
console.log(user);

console.log(user.getBalance());
user.deposit(100);
console.log(user.getBalance(123));
user.deposit(200);
console.log(user.getBalance());

const user1 = createUser("Java 62");
console.log(user1.getBalance());

//TODO 1 в createUser добавить поле pass, которое бы создавалось одновременно с user

//TODO 2 - выдавать баланс только в случае указания правильного пароля

//TODO 3 - создать  makeMultiplier который бы мультиплицировал числа
// const double = makeMultiplier(2);
// const triple = makeMultiplier(3);
// console.log(double(10)); // 20
// console.log(triple(10)); // 30
const double = makeMultiplier(2)
const triple = makeMultiplier(3)
function makeMultiplier(num){
    return (number)=>{
        let sum = 0;
        sum = number*num;
        return sum;

    }

}
console.log(double(10))
console.log(triple(10))

//TODO 4 - создать одноразовую функцию once(fn), которая бы выполнялась один раз
function once(){
    let flag = true;


    return function () {
        if (flag) {
            flag = false;
            console.log("Инициализация выполнена")
        } else {
            console.log('')
        }

    };}
const init =  once();
//
init(); // Инициализация выполнена
init(); // (ничего)
init(); // (ничего)



//TODO 5 - создать функцию sayHello которая бы запоминала часть фразы
const hi = sayHello("Привет");
const hello = sayHello("Здравствуйте");
//
hi("Матвей");        // Привет, Матвей!
hello("студенты");   // Здравствуйте, студенты!

function sayHello(word){
    let say = word;
    return function (name){
        console.log(`${say}, ${name}!`);
    }
}