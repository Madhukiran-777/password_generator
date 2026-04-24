const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthVal = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');
const strengthTextEl = document.getElementById('strength-text');
const strengthBarEl = document.getElementById('strength-bar');

const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

// Update length display
lengthEl.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
});

// Clipboard copy
clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
    if (!password) return;

    navigator.clipboard.writeText(password).then(() => {
        const originalTitle = clipboardEl.title;
        clipboardEl.title = "Copied!";
        clipboardEl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        setTimeout(() => {
            clipboardEl.title = originalTitle;
            clipboardEl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
        }, 2000);
    });
});

// Generate event
generateEl.addEventListener('click', () => {
    const length = +lengthEl.value;
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    const generatedPassword = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
    resultEl.innerText = generatedPassword;
    
    // Save to local storage
    if (generatedPassword) {
        localStorage.setItem('lastGeneratedPassword', generatedPassword);
    }
    
    updateStrength(generatedPassword);
});

// Load last generated on startup
window.addEventListener('load', () => {
    const lastPassword = localStorage.getItem('lastGeneratedPassword');
    if (lastPassword) {
        resultEl.innerText = lastPassword;
        // set length slider to match if possible, otherwise keep default 12
        if (lastPassword.length >= 8 && lastPassword.length <= 20) {
            lengthEl.value = lastPassword.length;
            lengthVal.innerText = lastPassword.length;
        }
        updateStrength(lastPassword);
    } else {
        generateEl.click();
    }
});

function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    const typesCount = lower + upper + number + symbol;
    const typesArr = [{lower}, {upper}, {number}, {symbol}].filter(item => Object.values(item)[0]);

    if (typesCount === 0) {
        return '';
    }

    // Ensure at least one of each selected type is present
    for (let i = 0; i < typesArr.length; i++) {
        const funcName = Object.keys(typesArr[i])[0];
        generatedPassword += randomFunc[funcName]();
    }

    // Fill the rest randomly
    for (let i = typesArr.length; i < length; i++) {
        const randomTypeIndex = Math.floor(getSecureRandomValue(typesArr.length));
        const funcName = Object.keys(typesArr[randomTypeIndex])[0];
        generatedPassword += randomFunc[funcName]();
    }

    // Shuffle password using Fisher-Yates
    const passwordArray = generatedPassword.split('');
    const finalPassword = fisherYatesShuffle(passwordArray).join('');
    return finalPassword;
}

function updateStrength(password) {
    if (!password) {
        setStrength('Weak');
        return;
    }
    
    let strengthScore = 0;
    
    if (password.length >= 10) strengthScore += 1;
    if (password.length >= 14) strengthScore += 1;
    if (/[A-Z]/.test(password)) strengthScore += 1;
    if (/[a-z]/.test(password)) strengthScore += 1;
    if (/[0-9]/.test(password)) strengthScore += 1;
    if (/[^A-Za-z0-9]/.test(password)) strengthScore += 1;

    if (strengthScore < 3 || password.length < 8) {
        setStrength('Weak');
    } else if (strengthScore < 5) {
        setStrength('Medium');
    } else {
        setStrength('Strong');
    }
}

function setStrength(level) {
    strengthBarEl.className = 'strength-bar';
    strengthTextEl.className = '';
    
    strengthTextEl.innerText = level;
    
    if (level === 'Weak') {
        strengthBarEl.classList.add('weak');
        strengthTextEl.classList.add('text-weak');
    } else if (level === 'Medium') {
        strengthBarEl.classList.add('medium');
        strengthTextEl.classList.add('text-medium');
    } else if (level === 'Strong') {
        strengthBarEl.classList.add('strong');
        strengthTextEl.classList.add('text-strong');
    }
}

// Cryptographically secure random values
function getSecureRandomValue(max) {
    const randomBuffer = new Uint32Array(1);
    window.crypto.getRandomValues(randomBuffer);
    return randomBuffer[0] / (0xffffffff + 1) * max;
}

// Generator functions
function getRandomLower() {
    return String.fromCharCode(Math.floor(getSecureRandomValue(26)) + 97);
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(getSecureRandomValue(26)) + 65);
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(getSecureRandomValue(10)) + 48);
}

function getRandomSymbol() {
    const symbols = '!@#$%^&*(){}[]=<>/,.';
    return symbols[Math.floor(getSecureRandomValue(symbols.length))];
}

function fisherYatesShuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(getSecureRandomValue(i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
