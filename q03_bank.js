"use strict";
class Bank {
    static totalAccounts = 0;
    accountList = [];
    incrementAccountCount() {
        Bank.totalAccounts++;
    }
    addAccount(accountDetails) {
        this.accountList.push(accountDetails);
        this.incrementAccountCount();
    }
}
const bank = new Bank();
bank.addAccount({
    accountNumber: "123456",
    accountHolder: "John Doe",
    balance: 1000,
});
console.log(Bank.totalAccounts);
console.log(bank.accountList);
