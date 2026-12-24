// a. ES Modules: import
import { deposit, withdraw } from "./transaction.js";

let balance = 10000;
balance = deposit(balance, 5000);
console.log("After deposit of 5000   :", balance);
console.log("After withdrawal of 2000:", withdraw(balance, 2000));
console.log("Withdrawal of 50000     :", withdraw(balance, 50000));
