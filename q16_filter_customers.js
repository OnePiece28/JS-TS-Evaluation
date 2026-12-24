const customers = [
    { name: "Rahul Sharma", creditScore: 820 },
    { name: "Priya Patil", creditScore: 760 },
    { name: "Amit Verma", creditScore: 845 },
    { name: "Sneha Kulkarni", creditScore: 800 },
    { name: "Karan Mehta", creditScore: 810 }
];

function filterHighCreditScore(list) {
    return list.filter(function (customer) {
        return customer.creditScore > 800;
    });
}

const result = filterHighCreditScore(customers);
console.log("Customers with a credit score above 800:");
result.forEach(function (c) {
    console.log(c.name + " - " + c.creditScore);
});
