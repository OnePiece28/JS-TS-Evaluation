const branchAccounts = [
    { accountNumber: "ACC1001", holder: "Rahul Sharma", balance: 25000 },
    { accountNumber: "ACC1002", holder: "Priya Patil", balance: 48000 },
    { accountNumber: "ACC1003", holder: "Amit Verma", balance: 15500 },
    { accountNumber: "ACC1004", holder: "Sneha Kulkarni", balance: 72000 }
];
// const balances = [25000, 48000, 15500, 72000];
const totalBalance = branchAccounts.reduce(function (total, account) {
    return total + account.balance;
}, 0);

console.log("Number of accounts :", branchAccounts.length);
console.log("Total balance      :", totalBalance);
