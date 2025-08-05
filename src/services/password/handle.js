import permittedChacters from './utils/permitted-characters.js';

export default async function handle(){
    let characters = [];
    let password = '';

    const passwordLength = process.env.PASSWORD_LENGTH;
    characters = await permittedChacters();

    for(let i = 0; i< passwordLength; i++){
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    return password;
}