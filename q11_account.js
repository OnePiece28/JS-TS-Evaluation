class Account {
    name;
    accountId;
    balance;
    constructor(name, accountId, balance) {
        this.name = name;
        this.accountId = accountId;
        this.balance = balance;
    }
    displayDetails() {
        console.log(`Name: ${this.name} | Account ID: ${this.accountId} | Balance: ${this.balance}`);
    }
}
const acc = new Account("Rahul Sharma", 101, 25000);
console.log("Name       :", acc.name);
console.log("Account ID :", acc.accountId);
console.log("Balance    :", acc.balance);
acc.displayDetails();
export {};
