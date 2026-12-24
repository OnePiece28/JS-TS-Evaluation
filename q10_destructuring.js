// Array destructuring: take the account numbers out of the array
const accounts = ["ACC1001", "ACC1002", "ACC1003", "ACC1004"];
const [first, second, ...others] = accounts;

console.log("First account  :", first);
console.log("Second account :", second);
console.log("Other accounts :", others);

const account = {
    accountNumber: "ACC1001",
    holder: "Rahul Sharma",
    balance: 25000,
    branch: "Virar"
};

const { accountNumber, holder, balance, branch: homeBranch, type = "Savings" } = account;

console.log("Account number :", accountNumber);
console.log("Holder         :", holder);
console.log("Balance        :", balance);
console.log("Branch         :", homeBranch);    
console.log("Type           :", type);          