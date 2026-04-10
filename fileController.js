const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'files');

// Ensure directory exists
if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir);
}

// CREATE FILE
function createFile(filename, content) {
    const filePath = path.join(baseDir, filename);

    if (fs.existsSync(filePath)) {
        return { success: false, message: 'File already exists' };
    }

    fs.writeFileSync(filePath, content);
    return { success: true, message: 'File created successfully' };
}

// READ FILE
function readFile(filename) {
    const filePath = path.join(baseDir, filename);

    if (!fs.existsSync(filePath)) {
        return { success: false, message: 'File not found' };
    }

    const data = fs.readFileSync(filePath, 'utf-8');
    return { success: true, content: data };
}

// UPDATE FILE
function updateFile(filename, content) {
    const filePath = path.join(baseDir, filename);

    if (!fs.existsSync(filePath)) {
        return { success: false, message: 'File not found' };
    }

    fs.appendFileSync(filePath, content);
    return { success: true, message: 'File updated successfully' };

    // fs.writeFileSync(filePath, content);
    // return { success: true, message: 'File updated successfully' };
}

// DELETE FILE
function deleteFile(filename) {
    const filePath = path.join(baseDir, filename);

    if (!fs.existsSync(filePath)) {
        return { success: false, message: 'File not found' };
    }

    fs.unlinkSync(filePath);
    return { success: true, message: 'File deleted successfully' };
}

module.exports = {
    createFile,
    readFile,
    updateFile,
    deleteFile
};