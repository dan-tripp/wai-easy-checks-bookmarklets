let fs = require('node:fs');
let path = require('node:path');
let bookmarkleter = require('bookmarkleter');

let outputDirectory = path.join(__dirname, 'build-output');
fs.mkdirSync(outputDirectory, { recursive: true });

let source = fs.readFileSync(path.join(__dirname, 'form-field-labels.js'), 'utf8');
let output = bookmarkleter(source, {
	urlencode: true,
	iife: true,
	mangleVars: true
});

output = output.replaceAll('\\%22', '%27');

fs.writeFileSync(path.join(outputDirectory, 'form-field-labels.js'), output);
console.log('Build finished.');
