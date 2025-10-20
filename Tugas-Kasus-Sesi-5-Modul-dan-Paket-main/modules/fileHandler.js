// Modul untuk handling file (simulasi)
const fs = require('fs');

function readFileInfo(filename) {
    return {
        name: filename,
        type: filename.split('.').pop(),
        size: Math.floor(Math.random() * 1000) + 100, // Simulasi ukuran file
        created: new Date().toISOString()
    };
}

function validateFileType(filename, allowedTypes) {
    const fileExtension = filename.split('.').pop().toLowerCase();
    return allowedTypes.includes(fileExtension);
}

function generateFileName(originalName) {
    const timestamp = new Date().getTime();
    const randomString = Math.random().toString(36).substring(2, 8);
    return `${timestamp}_${randomString}_${originalName}`;
}

function getFileStats(filename) {
    return {
        filename,
        path: `/files/${filename}`,
        readable: true,
        writable: true,
        size: `${Math.floor(Math.random() * 1024)} KB`
    };
}

module.exports = {
    readFileInfo,
    validateFileType,
    generateFileName,
    getFileStats
};