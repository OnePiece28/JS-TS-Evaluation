class InvalidReferralCode extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidReferralCode";
    }
}

const validCodes = ["REF100", "REF200", "REF300"];

function openAccount(customerName, referralCode) {
    if (!validCodes.includes(referralCode)) {
        throw new InvalidReferralCode("'" + referralCode + "' is not a valid referral code");
    }
    console.log("Account opened for " + customerName + " with referral code " + referralCode);
}

try {
    openAccount("Rahul Sharma", "REF100");   
    openAccount("Priya Patil", "ABC999");    // invalid, throws the exception
} catch (error) {
    if (error instanceof InvalidReferralCode) {
        console.log(error.name + ": " + error.message);
    } else {
        console.log("Unexpected error: " + error.message);
    }
}
