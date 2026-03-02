const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');
const { globSync } = require('glob');

const files = globSync('src/**/*.{ts,tsx}');

files.forEach((file) => {
    const isTsx = file.endsWith('.tsx');
    const code = fs.readFileSync(file, 'utf8');

    try {
        const result = babel.transformSync(code, {
            filename: file,
            presets: [
                [
                    '@babel/preset-typescript',
                    { isTSX: isTsx, allExtensions: true },
                ],
                ['@babel/preset-react', { runtime: 'automatic' }],
            ],
            retainLines: true,
            generatorOpts: { retainLines: true },
        });

        const newExt = isTsx ? '.jsx' : '.js';
        const newPath = file.slice(0, file.lastIndexOf('.')) + newExt;

        fs.writeFileSync(newPath, result.code, 'utf8');
        fs.unlinkSync(file);
        console.log(`Converted ${file} to ${newPath}`);
    } catch (error) {
        console.error(`Failed to convert ${file}:`, error.message);
    }
});
