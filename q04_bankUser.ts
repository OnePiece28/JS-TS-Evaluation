abstract class BankUser {
	abstract getDetails(): string;
	abstract getRole(): string;
}

class AccountHolder extends BankUser {
	constructor(
		private name: string,
		private accountNumber: string
	) {
		super();
	}

	getDetails(): string {
		return `Name: ${this.name}, Account Number: ${this.accountNumber}`;
	}

	getRole(): string {
		return "Account Holder";
	}
}

class Manager extends BankUser {
	constructor(
		private name: string,
		private branch: string
	) {
		super();
	}

	getDetails(): string {
		return `Name: ${this.name}, Branch: ${this.branch}`;
	}

	getRole(): string {
		return "Manager";
	}
}

const accountHolder = new AccountHolder("John Doe", "123456789");
const manager = new Manager("Jane Smith", "Main Branch");

console.log(accountHolder.getRole());
console.log(accountHolder.getDetails());
console.log(manager.getRole());
console.log(manager.getDetails());
