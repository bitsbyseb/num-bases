export class HexService {
    constructor(public hexNumber: string) { }

    private toBigInt(): bigint {
        if (!/^[0-9a-fA-F]+$/.test(this.hexNumber)) {
            return 0n;
        }
        return BigInt(`0x${this.hexNumber}`);
    }

    public toDecimal(): string {
        return this.toBigInt().toString();
    }

    public toBinary(): string {
        return this.toBigInt().toString(2);
    }

    public toOctal(): string {
        return this.toBigInt().toString(8);
    }
}
