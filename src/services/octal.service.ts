export class OctalService {
    constructor(public octalNumber: string) { }

    private toBigInt(): bigint {
        if (!/^[0-7]+$/.test(this.octalNumber)) {
            return 0n;
        }
        return BigInt(`0o${this.octalNumber}`);
    }

    public toDecimal(): string {
        return this.toBigInt().toString();
    }

    public toBinary(): string {
        return this.toBigInt().toString(2);
    }

    public toHex(): string {
        return this.toBigInt().toString(16).toUpperCase();
    }
}
