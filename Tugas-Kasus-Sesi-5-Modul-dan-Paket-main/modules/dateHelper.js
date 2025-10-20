// Modul untuk helper tanggal
function getCurrentDate() {
    return new Date().toISOString().split('T')[0];
}

function getCurrentDateTime() {
    return new Date().toLocaleString();
}

function formatDate(date, format = 'id-ID') {
    return new Date(date).toLocaleDateString(format);
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

module.exports = {
    getCurrentDate,
    getCurrentDateTime,
    formatDate,
    calculateAge
};