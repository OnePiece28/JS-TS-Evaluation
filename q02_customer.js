"use strict";
class Customer {
    name;
    customerId;
    accountType;
    address;
    constructor(name, customerId, accountType, address) {
        this.name = name;
        this.customerId = customerId;
        this.accountType = accountType;
        this.address = address;
    }
    displayInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Customer ID: ${this.customerId}`);
        console.log(`Account Type: ${this.accountType}`);
        console.log(`Address: ${this.address}`);
    }
}
const customer = new Customer("John Doe", "CUST001", "Savings", "123 Main Street");
customer.displayInfo();
