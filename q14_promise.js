function fetchAccountDetails(accountId) {
    return new Promise(function (resolve, reject) {
        console.log("Contacting the bank's server...");
        setTimeout(function () {
            if (accountId === 101) {
                resolve({ holderName: "Rahul Sharma", balance: 25000, status: "Active" });
            } else {
                reject("Account " + accountId + " not found");
            }
        }, 1500);
    });
}

fetchAccountDetails(101)
    .then(function (details) {
        console.log("Holder Name :", details.holderName);
        console.log("Balance     :", details.balance);
        console.log("Status      :", details.status);
    })
    .catch(function (error) {
        console.log("Error:", error);
    });

fetchAccountDetails(999)
    .then(function (details) {
        console.log(details);
    })
    .catch(function (error) {
        console.log("Error:", error);
    });
