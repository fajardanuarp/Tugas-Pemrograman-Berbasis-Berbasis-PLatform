// Modul untuk utilitas string
function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function reverseString(text) {
    return text.split('').reverse().join('');
}

function countWords(text) {
    return text.trim().split(/\s+/).length;
}

function toCamelCase(text) {
    return text
        .toLowerCase()
        .split(' ')
        .map((word, index) => 
            index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join('');
}

module.exports = {
    capitalize,
    reverseString,
    countWords,
    toCamelCase
};