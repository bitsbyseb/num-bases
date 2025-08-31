export class BinaryService {
    constructor(public binaryNumber: string) { }

    private toBigInt(): bigint {
        if (!/^[01]+$/.test(this.binaryNumber)) {
            return 0n;
        }
        return BigInt(`0b${this.binaryNumber}`);
    }

    public toDecimal(): string {
        return this.toBigInt().toString();
    }

    public toHex(): string {
        return this.toBigInt().toString(16).toUpperCase();
    }

    public toOctal(): string {
        return this.toBigInt().toString(8);
    }
}
