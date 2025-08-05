import chalk from "chalk";

const promptSchemaMain = [
    {
        name: "select",
        description: chalk.yellow.bold("Escolha a ferramenta (1 - QRCode, 2 - Gerador de Senhas)"),
        pattern: /^[1-2]$/,
        message: chalk.red.italic("Opção inválida, escolha 1 ou 2"),
        required: true,
    }
];

export default promptSchemaMain;