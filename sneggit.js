const sneggitValues = {
    "sneggit-text": "There was an egg.",
    "sneggit-author": "Eggcellent Author",
    "sneggit-source": "sneggit",

    "sneggit-font": "Corbel",
    "sneggit-width": "1080px",
    "sneggit-height": "1080px",
    "sneggit-padding-left": "80px",
    "sneggit-padding-right": "40px",

    // Default Light
    "sneggit-font-color": "#7174F1",
    "sneggit-foreground-color": "#F5F5F4",
    "sneggit-background-color": "#FCFCFC",
    "sneggit-font-accent-color": "#000000",
    "sneggit-accent-color": "#F6F5FF",

    // Default Dark
    // "sneggit-font-color": "#D2D1D1",
    // "sneggit-foreground-color": "#292524",
    // "sneggit-background-color": "#1C1917",
    // "sneggit-font-accent-color": "#FFFFFF",
    // "sneggit-accent-color": "#55556C",

    // "sneggit-font-color": "#23202e",
    // "sneggit-font-accent-color": "#ffffff",
    // "sneggit-background-color": "#55688A",
    // "sneggit-accent-color": "#55688A",
    // "sneggit-foreground-color": "#DDE1E8",

    // "sneggit-font-color": "#23202e",
    // "sneggit-font-accent-color": "#b23a54",
    // "sneggit-background-color": "#f5f1e8",
    // "sneggit-accent-color": "#e0e6da",
    // "sneggit-foreground-color": "#fefbf6",

    // "sneggit-background-color": "#F2F2FF",
    // "sneggit-foreground-color": "#FCFCFF",
    // "sneggit-font-accent-color": "#E2AFF4",
    // "sneggit-accent-color": "#A435CD",
}

const formTriggers = {
    "sneggit-button": createCanvas,
    "sneggit-text": updateCapture,
    "sneggit-author": updateCaptureWithUrl,
    "sneggit-source": updateCaptureWithUrl,
    "sneggit-font": updatePageValueWithUrl,
    "sneggit-width": updatePageValueWithUrl,
    "sneggit-height": updatePageValueWithUrl,
    "sneggit-padding-left": updatePageValueWithUrl,
    "sneggit-padding-right": updatePageValueWithUrl,
    "sneggit-font-color": updatePageValueWithUrl,
    "sneggit-foreground-color": updatePageValueWithUrl,
    "sneggit-background-color": updatePageValueWithUrl,
    "sneggit-font-accent-color": updatePageValueWithUrl,
    "sneggit-accent-color": updatePageValueWithUrl,

}

const captureFontSizeStep = 0.1;
const captureFontSizeMax = 6;
const captureHeightOffset = -100;

// Some mutable globals, because I like chaos
let captureLastText = "";
let captureLastAuther = "";
let captureLastSource = "";

/**
 * 
 * @param {String} elementName 
 * @returns {HTMLElement}
 */
function getElement(elementName) {
    let element = document.getElementById(elementName);
    if (!element) throw new Error(`'${elementName} not found`);
    return element;
}

function fillSneggitCapture() {
    let contentValue = getElement("sneggit-text").value;
    let authorValue = getElement("sneggit-author").value;
    let sourceValue = getElement("sneggit-source").value;

    if (captureLastText === contentValue && captureLastAuther === authorValue && captureLastSource === sourceValue) return;
    captureLastText = contentValue;
    captureLastAuther = authorValue;
    captureLastSource = sourceValue;

    let element = getElement("sneggit-capture");
    let { height: heightMax } = element.getBoundingClientRect();
    heightMax += captureHeightOffset;
    console.debug(`heightMax: ${heightMax}`);
    element.style.display = "block";

    let textElement = getElement("sneggit-capture-text");
    let authorElement = getElement("sneggit-capture-author");
    let sourceElement = getElement("sneggit-capture-source");

    textElement.innerText = contentValue;
    authorElement.innerText = authorValue;
    sourceElement.innerText = sourceValue;

    let fontSize = 0;
    for (let i = captureFontSizeStep; i <= captureFontSizeMax; i += captureFontSizeStep) {
        textElement.style.fontSize = `${i}em`;
        let { height: height } = textElement.getBoundingClientRect();
        fontSize = i;
        if (height >= heightMax) {
            fontSize = i - captureFontSizeStep
            break;
        }
    }

    textElement.style.fontSize = `${fontSize}em`;
    authorElement.style.fontSize = `${fontSize / 1.5}em`;
    sourceElement.style.fontSize = `${(fontSize) / 2}em`;

    let { height: height } = textElement.getBoundingClientRect();
    let marginTop = Math.floor((heightMax - height) / 2);
    textElement.style.marginTop = `${marginTop}px`;
    console.debug(`fontSize: ${element.style.fontSize} height: ${height} paddingTop: ${marginTop}`);

    getElement("sneggit-capture-footer").style.marginTop = `${marginTop}px`;


}

function createCanvas() {
    let sneggitCapture = getElement("sneggit-capture");
    let sneggitCanvas = getElement("sneggit-canvas");

    sneggitCapture.style.display = "block";

    sneggitCanvas.innerHTML = "";

    let options = {
        backgroundColor: sneggitCapture.style.background || "#FFFFFF",
    }

    html2canvas(sneggitCapture, options).then(
        function (canvas) {
            sneggitCanvas.appendChild(canvas);
        }
    );

    // sneggitCapture.style.display = "none";
    sneggitCanvas.style.display = "flex";
}

function updateValuesFromQuery() {
    let url = (new URL(document.location)).searchParams;
    let params = {};
    for (const [key, value] of url.entries()) {
        params[key] = value;
    }

    for (const [key, value] of Object.entries(sneggitValues)) {
        sneggitValues[key] = params[key] || value;
    }
    console.debug(sneggitValues);
}

function updateValuesFromForm() {
    for (const [key, value] of Object.entries(sneggitValues)) {
        let element = getElement(key);
        sneggitValues[key] = element.value;
    }
}

function updatePageValues() {
    for (const [key, value] of Object.entries(sneggitValues)) {
        let element = getElement(key);
        element.value = value;
        console.debug(`rootDefault: ${key}:${value}`);

        let rootKey = `--${key}`;
        document.documentElement.style.setProperty(rootKey, value);
    }
}

function updateUrlQuery() {
    let path = window.location.pathname;
    let params = new URLSearchParams(window.location.search);
    let hash = window.location.hash;

    for (const [key, value] of Object.entries(sneggitValues)) {
        if (key === "sneggit-text") continue;
        params.set(key, value);
    }

    console.debug(`New search: ${params.toString()}`);

    history.replaceState({}, '', `${path}?${params.toString()}${hash}`);

    // window.history.replaceState({}, '', );
}

function updateCapture() {
    console.debug("updateCapture");
    fillSneggitCapture();
}

function updateCaptureWithUrl() {
    console.debug("updateCaptureWithUrl");
    updateValuesFromForm();
    updateUrlQuery();
    fillSneggitCapture();
}

function updatePageValueWithUrl() {
    console.debug("updateUrl");
    updateValuesFromForm();
    updateUrlQuery();
    updatePageValues();
}

function initDocument() {
    updateValuesFromQuery();
    updatePageValues();
    updateUrlQuery();

    for (const [elementName, func] of Object.entries(formTriggers)) {
        let element = getElement(elementName);
        element.onblur = func;
        element.onkeyup = func;
    }
}

window.onload = initDocument()
