const addInterest = function (balances) {
    return balances.map(function (balance) {
        return Number((balance + balance * 0.05).toFixed(2));
    });
};

const balances = [1000, 2500, 5000, 12000];
console.log("Old balances :", balances);
console.log("New balances :", addInterest(balances));
