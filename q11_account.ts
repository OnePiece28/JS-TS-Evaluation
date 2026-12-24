export {};

class Account {
  constructor(
    public readonly name: string,
    public readonly accountId: number,
    public readonly balance: number,
  ) {}

  displayDetails(): void {
    console.log(
      `Name: ${this.name} | Account ID: ${this.accountId} | Balance: ${this.balance}`,
    );
  }
}

const acc = new Account("Rahul Sharma", 101, 25_000);

console.log("Name       :", acc.name);
console.log("Account ID :", acc.accountId);
console.log("Balance    :", acc.balance);

acc.displayDetails();
