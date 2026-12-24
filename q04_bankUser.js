"use strict";
class BankUser {
}
class AccountHolder extends BankUser {
    name;
    accountNumber;
    constructor(name, accountNumber) {
        super();
        this.name = name;
        this.accountNumber = accountNumber;
    }
    getDetails() {
        return `Name: ${this.name}, Account Number: ${this.accountNumber}`;
    }
    getRole() {
        return "Account Holder";
    }
}
class Manager extends BankUser {
    name;
    branch;
    constructor(name, branch) {
        super();
        this.name = name;
        this.branch = branch;
    }
    getDetails() {
        return `Name: ${this.name}, Branch: ${this.branch}`;
    }
    getRole() {
        return "Manager";
    }
}
const accountHolder = new AccountHolder("John Doe", "123456789");
const manager = new Manager("Jane Smith", "Main Branch");
console.log(accountHolder.getRole());
console.log(accountHolder.getDetails());
console.log(manager.getRole());
console.log(manager.getDetails());
