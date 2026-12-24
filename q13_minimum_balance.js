const MINIMUM_BALANCE = 1000;

function checkBalance(balance) {
    if (balance < MINIMUM_BALANCE) {
        throw new Error("Balance " + balance + " is below the minimum balance of " + MINIMUM_BALANCE);
    }
    return "Balance " + balance + " is Good. You can continue to use your account.";
}

const balances = [5000, 1000, 750];

for (const b of balances) {
    try {
        console.log(checkBalance(b));
    } catch (error) {
        console.log("Error: " + error.message);
    }
}
