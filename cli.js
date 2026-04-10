const {
    createFile,
    readFile,
    updateFile,
    deleteFile
} = require('./fileController');

const args = process.argv.slice(2);

const command = args[0];
const filename = args[1];
const content = args[2];

let result;

switch (command) {
    case 'create':
        result = createFile(filename, content || '');
        break;

    case 'read':
        result = readFile(filename);
        break;

    case 'update':
        result = updateFile(filename, content || '');
        break;

    case 'delete':
        result = deleteFile(filename);
        break;

    default:
        result = { success: false, message: 'Invalid command' };
}

console.log(result);