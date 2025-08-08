// password-generator.js
const generator = require('generate-password');

function makePassword() {
  const pw = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true
  });
  console.log('Generated password:', pw);
}

makePassword();
