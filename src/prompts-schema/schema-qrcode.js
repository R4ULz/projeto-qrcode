import chalk from 'chalk';

const promptSchemaQRCode = [
    {
        name: 'link',
        description: chalk.yellow.bold('Digite o link para gerar o QR Code'),
    },
    {
        name: 'type',
        description: chalk.yellow.bold('Escolha o tipo de QR Code (1 - Normal, 2 - Terminal)'),
        pattern: /^[1-2]+$/,
    }
]
export default promptSchemaQRCode;