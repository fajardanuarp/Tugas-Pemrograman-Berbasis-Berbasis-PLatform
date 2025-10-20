// Import semua modul
const mathOps = require('./modules/mathOperations');
const stringUtils = require('./modules/stringUtils');
const dateHelper = require('./modules/dateHelper');
const fileHandler = require('./modules/fileHandler');

console.log('=== APLIKASI NODE.JS MODULAR ===\n');

// Demo Math Operations
console.log('1. OPERASI MATEMATIKA:');
console.log(`   10 + 5 = ${mathOps.add(10, 5)}`);
console.log(`   10 - 5 = ${mathOps.subtract(10, 5)}`);
console.log(`   10 * 5 = ${mathOps.multiply(10, 5)}`);
console.log(`   10 / 5 = ${mathOps.divide(10, 5)}`);

// Demo String Utils
console.log('\n2. UTILITAS STRING:');
const sampleText = "hello world node js";
console.log(`   Teks asli: "${sampleText}"`);
console.log(`   Kapitalisasi: "${stringUtils.capitalize(sampleText)}"`);
console.log(`   Reverse: "${stringUtils.reverseString(sampleText)}"`);
console.log(`   Jumlah kata: ${stringUtils.countWords(sampleText)}`);
console.log(`   Camel case: "${stringUtils.toCamelCase(sampleText)}"`);

// Demo Date Helper
console.log('\n3. HELPER TANGGAL:');
console.log(`   Tanggal saat ini: ${dateHelper.getCurrentDate()}`);
console.log(`   Tanggal & waktu: ${dateHelper.getCurrentDateTime()}`);
console.log(`   Format tanggal: ${dateHelper.formatDate('2024-01-15')}`);
console.log(`   Usia (lahir 1990-05-20): ${dateHelper.calculateAge('1990-05-20')} tahun`);

// Demo File Handler
console.log('\n4. HANDLER FILE:');
const filename = "document.pdf";
console.log(`   Info file "${filename}":`, fileHandler.readFileInfo(filename));
console.log(`   Validasi type PDF: ${fileHandler.validateFileType(filename, ['pdf', 'doc', 'txt'])}`);
console.log(`   Nama file generated: ${fileHandler.generateFileName(filename)}`);
console.log(`   Stats file:`, fileHandler.getFileStats(filename));

// Fungsi tambahan yang menggabungkan beberapa modul
console.log('\n5. FUNGSI KOMBINASI:');
function processUserData(name, birthDate, salary) {
    const age = dateHelper.calculateAge(birthDate);
    const yearlyBonus = mathOps.multiply(salary, 0.15);
    const formattedName = stringUtils.capitalize(name);
    const username = stringUtils.toCamelCase(name);
    
    console.log(`   Nama: ${formattedName}`);
    console.log(`   Username: ${username}`);
    console.log(`   Usia: ${age} tahun`);
    console.log(`   Gaji: Rp ${salary.toLocaleString()}`);
    console.log(`   Bonus tahunan: Rp ${yearlyBonus.toLocaleString()}`);
}

processUserData("john doe", "1995-08-15", 5000000);

console.log('\n=== APLIKASI SELESAI ===');