export default async function permittedChacters(){
    let permittedChacters = [];

    if(process.env.UPPERCASE_LETTERS === 'true')
        permittedChacters.push(... 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    
    if(process.env.LOWERCASE_LETTERS === 'true') 
        permittedChacters.push(... 'abcdefghijklmnopqrstuvwxyz');

    if(process.env.NUMBERS === 'true') 
        permittedChacters.push(... '0123456789');
    
    if(process.env.SPECIAL_CHARACTERS === 'true') 
        permittedChacters.push(... '!@#$%^&*()_+[]{}|;:,.<>?');

    return permittedChacters;

}