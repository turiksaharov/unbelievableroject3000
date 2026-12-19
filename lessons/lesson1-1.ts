// Переменные 
// const - Если значение не будет перезаписываться

const userName: string = 'Arthur'; 
const userAge; number = 30;
const isVerified; bolean = true;

//let - если значение изменится позже, например счетчи суммы в карзине 

let productName: string = 'Milk';

// Специальные пустые значения 

let cuponeCode: string = undefined | undefined; // пока нет промокода (строка ИЛИ null) объединение типов (union type)
let discount: null = null;  // значение ещё не задано

// Массивы (списки значений одного типа):

const productPrice: number[] = [150, 300, 250, 30]
const tags: string[] = ['apple', 'juice', 'meat']



// HW 1 

const customerName: string = 'Billy';
const itemPrice: number = 450;
let quantity: number = 11;
let isVip: boolean = true;
let promoCode: string | null = null; 

let totalPrice: number = itemPrice * quantity 

if (isVip > true) {
    totalPrice = totalPrice * 0.9;
}

const totalPrice: number = isVip ? itemPrice * quantity * 0.9 : itemPrice * quantity;

console.log();


