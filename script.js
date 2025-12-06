// جدول التحويل الحرفي (Transliteration Map)
// ملاحظة: هذا الجدول بسيط ومختصر ولا يغطي كل القواعد اللغوية،
// ولكنه يعمل بشكل جيد للأسماء الشائعة.
const transliterationMap = {
    'ا': 'A', 'أ': 'A', 'إ': 'E', 'آ': 'A',
    'ب': 'B',
    'ت': 'T', 'ة': 'a',
    'ث': 'Th',
    'ج': 'J',
    'ح': 'H',
    'خ': 'Kh',
    'د': 'D',
    'ذ': 'Dh',
    'ر': 'R',
    'ز': 'Z',
    'س': 'S',
    'ش': 'Sh',
    'ص': 'S',
    'ض': 'D',
    'ط': 'T',
    'ظ': 'Z',
    'ع': 'A',
    'غ': 'Gh',
    'ف': 'F',
    'ق': 'Q',
    'ك': 'K',
    'ل': 'L',
    'م': 'M',
    'ن': 'N',
    'ه': 'H',
    'و': 'W', 'ؤ': 'U',
    'ي': 'Y', 'ئ': 'Y', 'ى': 'A',
    // الحركات والحروف غير المستخدمة في بداية الكلمة يتم تجاهلها أو استخدامها كأحرف صغيرة
    'َ': '', 'ُ': '', 'ِ': '', 'ْ': '',
    ' ': ' ', // المسافة
    '-': '-', // الواصلة
};

// الحصول على العناصر من الصفحة
const inputField = document.getElementById('arabicNameInput');
const convertButton = document.getElementById('convertButton');
const outputParagraph = document.getElementById('englishNameOutput');

// دالة التحويل الرئيسية
function convertNameToEnglish() {
    // 1. الحصول على النص المُدخل
    let arabicName = inputField.value.trim();

    if (arabicName === "") {
        outputParagraph.textContent = "الرجاء إدخال اسم عربي.";
        return; // الخروج من الدالة إذا كان الحقل فارغاً
    }

    // 2. تحويل الاسم إلى أحرف صغيرة للمقارنة (ما عدا الياء والألف المقصورة)
    arabicName = arabicName.toLowerCase();
    
    let englishName = '';

    // 3. المرور على كل حرف في الاسم العربي
    for (let i = 0; i < arabicName.length; i++) {
        const char = arabicName[i];
        
        // 4. البحث عن الحرف في جدول التحويل
        let transliteratedChar = transliterationMap[char];

        if (transliteratedChar !== undefined) {
            // التعامل مع أول حرف ليكون حرفاً كبيراً (Capitalized)
            if (i === 0 || englishName.endsWith(' ')) {
                // التأكد من أن الحرف الأول من الاسم أو بعد المسافة يكون كبيراً
                englishName += transliteratedChar.toUpperCase();
            } else {
                // باقي الأحرف تكون صغيرة (لتبدو كاسم إنجليزي)
                englishName += transliteratedChar.toLowerCase();
            }
        } else {
            // إذا لم يتم العثور على الحرف، يتم إضافته كما هو (مثل الأرقام أو الرموز الأخرى)
            englishName += char;
        }
    }

    // 5. عرض النتيجة
    outputParagraph.textContent = englishName;
}

// ربط الدالة بالزر عند الضغط عليه
convertButton.addEventListener('click', convertNameToEnglish);

// ربط الدالة بزر الإدخال (Enter)
inputField.addEventListener('keypress', function(event) {
    // رقم 13 هو رمز زر الإدخال (Enter)
    if (event.key === 'Enter') {
        convertNameToEnglish();
    }
});