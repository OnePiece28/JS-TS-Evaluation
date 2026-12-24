class Customer {
	constructor(
		public name: string,
		public customerId: string,
		public accountType: string,
		public address: string
	) {}

	displayInfo(): void {
		console.log(`Name: ${this.name}`);
		console.log(`Customer ID: ${this.customerId}`);
		console.log(`Account Type: ${this.accountType}`);
		console.log(`Address: ${this.address}`);
	}
}

const customer = new Customer("John Doe", "CUST001", "Savings", "123 Main Street");
customer.displayInfo();

