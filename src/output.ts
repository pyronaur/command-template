export function printJsonOr<T>(value: T, asJson: boolean, printHuman: (value: T) => void): void {
	if (asJson) {
		console.log(JSON.stringify(value, null, 2));
		return;
	}
	printHuman(value);
}
