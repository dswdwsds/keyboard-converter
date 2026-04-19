const enToArMap = {
    '`': 'ذ', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',
    'q': 'ض', 'w': 'ص', 'e': 'ث', 'r': 'ق', 't': 'ف', 'y': 'غ', 'u': 'ع', 'i': 'ه', 'o': 'خ', 'p': 'ح', '[': 'ج', ']': 'د',
    'a': 'ش', 's': 'س', 'd': 'ي', 'f': 'ب', 'g': 'ل', 'h': 'ا', 'j': 'ت', 'k': 'ن', 'l': 'م', ';': 'ك', "'": 'ط',
    'z': 'ئ', 'x': 'ء', 'c': 'ؤ', 'v': 'ر', 'b': 'لا', 'n': 'ى', 'm': 'ة', ',': 'و', '.': 'ز', '/': 'ظ',
    'Q': 'َ', 'W': 'ً', 'E': 'ُ', 'R': 'ٌ', 'T': 'لإ', 'Y': 'إ', 'U': '‘', 'I': '÷', 'O': '×', 'P': '؛', '{': '<', '}': '>',
    'A': 'ِ', 'S': 'ٍ', 'D': '[', 'F': ']', 'G': 'لأ', 'H': 'أ', 'J': 'ـ', 'K': '،', 'L': '/', ':': ':', '"': '"',
    'Z': '~', 'X': 'ْ', 'C': '{', 'V': '}', 'B': 'لآ', 'N': 'آ', 'M': '’', '<': ',', '>': '.', '?': '؟', ' ': ' '
};

// Create the reverse map
const arToEnMap = {};
for (let key in enToArMap) {
    if (enToArMap[key] !== key) {
        arToEnMap[enToArMap[key]] = key;
    }
}
// Special cases for reverse mapping if needed
arToEnMap['لا'] = 'b';
arToEnMap['لإ'] = 'T';
arToEnMap['لأ'] = 'G';
arToEnMap['لآ'] = 'B';

let currentMode = 'enToAr'; // Default mode

const inputArea = document.getElementById('inputArea');
const outputArea = document.getElementById('outputArea');
const enToArBtn = document.getElementById('enToArBtn');
const arToEnBtn = document.getElementById('arToEnBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const modeLabel = document.getElementById('modeLabel');
const copyText = document.getElementById('copyText');

function convert() {
    const text = inputArea.value;
    let result = '';
    const map = currentMode === 'enToAr' ? enToArMap : arToEnMap;

    for (let char of text) {
        result += map[char] || char;
    }

    outputArea.textContent = result || (currentMode === 'enToAr' ? 'النتيجة تظهر هنا..' : 'Result appears here..');
    
    // Adjust direction based on output language
    if (currentMode === 'enToAr') {
        outputArea.style.direction = 'rtl';
        inputArea.style.direction = 'ltr';
    } else {
        outputArea.style.direction = 'ltr';
        inputArea.style.direction = 'rtl';
    }
}

enToArBtn.addEventListener('click', () => {
    currentMode = 'enToAr';
    enToArBtn.classList.add('active');
    arToEnBtn.classList.remove('active');
    modeLabel.textContent = 'الوضع الحالي: انجليزي إلى عربي';
    inputArea.placeholder = 'اكتب هنا.. مثلاً: uhlg hdi';
    convert();
});

arToEnBtn.addEventListener('click', () => {
    currentMode = 'arToEn';
    arToEnBtn.classList.add('active');
    enToArBtn.classList.remove('active');
    modeLabel.textContent = 'الوضع الحالي: عربي إلى انجليزي';
    inputArea.placeholder = 'اكتب هنا.. مثلاً: عامل ايه';
    convert();
});

inputArea.addEventListener('input', convert);

clearBtn.addEventListener('click', () => {
    inputArea.value = '';
    convert();
    inputArea.focus();
});

copyBtn.addEventListener('click', () => {
    const text = outputArea.textContent;
    if (text && text !== 'النتيجة تظهر هنا..' && text !== 'Result appears here..') {
        navigator.clipboard.writeText(text).then(() => {
            const originalText = copyText.textContent;
            copyText.textContent = 'تم النسخ!';
            copyBtn.style.background = '#10b981';
            setTimeout(() => {
                copyText.textContent = originalText;
                copyBtn.style.background = '';
            }, 2000);
        });
    }
});

// Initial placeholder state
convert();
