export class DecimalService {
    private decimalValue: bigint;

    constructor(public decimalNumber: string | number) {
        try {
            this.decimalValue = BigInt(decimalNumber);
        } catch (error) {
            this.decimalValue = 0n;
        }
    }

    public toHex(): string {
        return this.decimalValue.toString(16).toUpperCase();
    }

    public toBinary(): string {
        return this.decimalValue.toString(2);
    }

    public toOctal(): string {
        return this.decimalValue.toString(8);
    }
}
