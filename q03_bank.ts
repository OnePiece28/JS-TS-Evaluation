type AccountDetails = {
	accountNumber: string;
	accountHolder: string;
	balance: number;
};

class Bank {
	static totalAccounts = 0;
	accountList: AccountDetails[] = [];

	incrementAccountCount(): void {
		Bank.totalAccounts++;
	}

	addAccount(accountDetails: AccountDetails): void {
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
