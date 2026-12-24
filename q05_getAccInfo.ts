function getAccountInfo<T>(info: T): T {
	return info;
}

console.log(getAccountInfo("John Doe"));
console.log(getAccountInfo(123456789));
console.log(getAccountInfo(5000));
