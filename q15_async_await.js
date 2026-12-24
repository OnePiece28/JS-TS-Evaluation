// Q15. async and await: fetch and display a customer's transaction history

function fetchTransactionHistory(customerId) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (customerId === 1001) {
                resolve([
                    { date: "2026-11-01", type: "Deposit", amount: 5000 },
                    { date: "2026-11-05", type: "Withdrawal", amount: 1500 },
                    { date: "2026-11-09", type: "Deposit", amount: 2500 }
                ]);
            } else {
                reject(new Error("No transactions found for customer " + customerId));
            }
        }, 1000);
    });
}

async function showHistory(customerId) {
    try {
        console.log("Fetching transactions for customer " + customerId + "...");
        const transactions = await fetchTransactionHistory(customerId);   // waits here
        console.log("Transaction history:");
        transactions.forEach(function (t) {
            console.log(t.date + " | " + t.type + " | " + t.amount);
        });
    } catch (error) {
        console.log("Error: " + error.message);
    }
}

async function main() {
    await showHistory(1001);
    await showHistory(555);
}
main();
