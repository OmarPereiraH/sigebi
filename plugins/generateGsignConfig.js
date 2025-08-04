const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, '..', 'static', 'signature', 'gsign.config.js');

const gsignSettings = {
    rutaGeneral: 'signature/',
    rutaControlador: process.env.BACKEND_SIGNATURE + 'api/electronicsignature/process/generate-signature'
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
const newContent = `gsignSettings = ${JSON.stringify(gsignSettings, null, 2)};`;

if (fs.existsSync(outputPath)) {
    const currentContent = fs.readFileSync(outputPath, 'utf8');

    if (currentContent !== newContent) {
        fs.writeFileSync(outputPath, newContent, 'utf8');
    }
} else {
    fs.writeFileSync(outputPath, newContent, 'utf8');
}
