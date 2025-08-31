import { DecimalService } from "./services/decimal.service.js";
import inquirer from "inquirer";
import chalk from "chalk";
import { BinaryService } from "./services/binary.service.js";
import { HexService } from "./services/hex.service.js";
import { OctalService } from "./services/octal.service.js";

const log = console.log;

const decimalBases = ["hexadecimal (16)", "binaria (2)", "octal (8)","decimal (10)"] as const;

type DecimalBases = typeof decimalBases[number];


async function main() {
    try {
        process.stdout.write('\u001b[2J\u001b[0;0H');
        const answers = (await inquirer.prompt([
            {
                type:'list',
                name:"firstBase",
                message:"Selecciona la base de entrada",
                choices:[...decimalBases]
            },
            {
                name: "secondBase",
                type:'list',
                message:"Selecciona la base de salida",
                choices: [...decimalBases]
            },
            {
                name: "numericalValue",
                type:'input',
                message:"Escribe el número a convertir"
            }
        ])) as {
            firstBase: DecimalBases,
            secondBase: DecimalBases,
            numericalValue: string
        };

        const {firstBase,numericalValue,secondBase} = answers;


        if (firstBase === 'binaria (2)') {
            const service = new BinaryService(numericalValue);
            switch(secondBase) {
                case 'decimal (10)':
                    log("binario -> decimal",chalk.green(service.toDecimal()))
                    break;
                case 'hexadecimal (16)':
                    log("binario -> hexadecimal",chalk.green(service.toHex()))
                    break;
                case 'octal (8)':
                    log("binario -> octal",chalk.green(service.toOctal()))
                    break;
                default:
                    break;
            }
        }

        if (firstBase === 'decimal (10)') {
            const service = new DecimalService(numericalValue);
            switch(secondBase) {
                case 'binaria (2)':
                    log("decimal -> binario",chalk.green(service.toBinary()))
                    break;
                case 'hexadecimal (16)':
                    log("decimal -> hexadecimal",chalk.green(service.toHex()))
                    break;
                case 'octal (8)':
                    log("decimal -> octal",chalk.green(service.toOctal()))
                    break;
                default:
                    break;
            }
        }

        if (firstBase === 'octal (8)') {
            const service = new OctalService(numericalValue);
            switch(secondBase) {
                case 'decimal (10)':
                    log("octal -> decimal",chalk.green(service.toDecimal()));
                    break;
                case 'binaria (2)':
                    log("octal -> binario",chalk.green(service.toBinary()));
                    break;
                case 'hexadecimal (16)':
                    log("octal -> hexadecimal",chalk.green(service.toHex()));
                    break;
                default:
                    break;
            }
        }

        if (firstBase === 'hexadecimal (16)') {
            const service = new HexService(numericalValue);
            switch(secondBase) {
                case 'decimal (10)':
                    log("hexadecimal -> decimal",chalk.green(service.toDecimal()));
                    break;
                case 'binaria (2)':
                    log("hexadecimal -> binario",chalk.green(service.toBinary()));
                    break;
                case 'octal (8)':
                    log("hexadecimal -> octal",chalk.green(service.toOctal()));
                    break;
                default:
                    break;
            }
        }

        const exit = (await inquirer.prompt([
            {
                type: "confirm",
                name: "exit",
                message: "Quieres salir?",
            }
        ])).exit as boolean;

        if (exit) {
            process.exit(0);
        }

        main();
    } catch (error) {
        if (error instanceof Error) {
            console.error(error);
        }
    }
}

main();
