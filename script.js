const languages = {
    "auto": "Detect Language",
    "en": "English",
    "hi": "Hindi",
    "te": "Telugu",
    "ta": "Tamil",
    "ml": "Malayalam",
    "kn": "Kannada",
    "fr": "French",
    "es": "Spanish",
    "de": "German",
    "it": "Italian",
    "pt": "Portuguese",
    "ru": "Russian",
    "ja": "Japanese",
    "ko": "Korean",
    "zh-CN": "Chinese",
    "ar": "Arabic",
    "tr": "Turkish",
    "nl": "Dutch",
    "pl": "Polish",
    "sv": "Swedish",
    "th": "Thai",
    "vi": "Vietnamese",
    "id": "Indonesian",
    "uk": "Ukrainian",
    "el": "Greek",
    "he": "Hebrew",
    "bn": "Bengali",
    "gu": "Gujarati",
    "mr": "Marathi",
    "pa": "Punjabi",
    "ur": "Urdu"
};

const sourceDropdown =
document.getElementById("sourceLang");

const targetDropdown =
document.getElementById("targetLang");

for (let code in languages) {

    let option1 = document.createElement("option");
    option1.value = code;
    option1.textContent = languages[code];
    sourceDropdown.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = code;
    option2.textContent = languages[code];
    targetDropdown.appendChild(option2);
}

sourceDropdown.value = "auto";
targetDropdown.value = "en";



async function translateText() {

    const text =
    document.getElementById("inputText").value;

    const source =
    document.getElementById("sourceLang").value;

    const target =
    document.getElementById("targetLang").value;

    try {

        const url =
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;

        const response = await fetch(
    "https://corsproxy.io/?" + encodeURIComponent(url)
);

        const data = await response.json();

        document.getElementById("output").innerText =
        data[0][0][0];

    } catch (error) {

        console.log(error);

        document.getElementById("output").innerText =
        "Translation failed.";
    }
}
function swapLanguages() {

    let source =
    document.getElementById("sourceLang");

    let target =
    document.getElementById("targetLang");

    let temp = source.value;

    source.value = target.value;

    target.value = temp;
}