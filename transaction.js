// a. ES Modules: export
export function deposit(balance, amount) {
    return balance + amount;
}

export function withdraw(balance, amount) {
    if (amount > balance) {
        return "Insufficient balance";
    }
    return balance - amount;
}
