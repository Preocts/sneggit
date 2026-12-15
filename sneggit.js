const sneggitFormDefaults = {
    "sneggit-text": "There was an egg.",
    "sneggit-author": "Eggcellent Author",
    "sneggit-source": "sneggit",
}
const sneggitRootDefaults = {
    "sneggit-font": "Segoe UI",
    "sneggit-width": "1080px",
    "sneggit-height": "1080px",
    "sneggit-border-width": "2px",
    "sneggit-padding-left": "80px",
    "sneggit-padding-right": "40px",

    "sneggit-text-color": "#1C141F",
    "sneggit-background-color-1": "#F2F2FF",
    "sneggit-background-color-2": "#FCFCFF",
    "sneggit-background-color-3": "#E2AFF4",
    "sneggit-background-color-4": "#A435CD",
}

const captureFontSizeStep = 0.1;
const captureFontSizeMax = 6;
const captureHeightOffset = -100;

// Some mutable globals, because I like chaos
let captureLastText = "";
let captureLastAuther = "";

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
    let contentValue = getElement("sneggit-text").value || sneggitFormDefaults["sneggit-text"];
    let authorValue = getElement("sneggit-author").value || sneggitFormDefaults["sneggit-author"];
    let sourceValue = getElement("sneggit-source").value || sneggitFormDefaults["sneggit-source"];

    if (captureLastText === contentValue && captureLastAuther === authorValue) return;
    captureLastText = contentValue;
    captureLastAuther = authorValue;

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

function setDefaults() {
    for (const [key, value] of Object.entries(sneggitFormDefaults)) {
        getElement(key).value = value;
        console.debug(`formDefault - ${key}: ${value}`);
    }

    for (const [key, value] of Object.entries(sneggitRootDefaults)) {
        let element = getElement(key);
        element.value = value;
        console.debug(`rootDefault: ${key}:${value}`);

        let rootKey = `--${key}`;
        document.documentElement.style.setProperty(rootKey, value);
        let rootStyles = getComputedStyle(document.documentElement);
        console.debug(`documentElement: ${rootKey}:${rootStyles.getPropertyValue(rootKey)}`);
    }
}

function initDocument() {
    setDefaults();

    let sneggitInputAuthor = getElement("sneggit-author");
    sneggitInputAuthor.onblur = fillSneggitCapture;
    sneggitInputAuthor.onkeyup = fillSneggitCapture;

    let sneggitInput = getElement("sneggit-text");
    sneggitInput.onblur = fillSneggitCapture;
    sneggitInput.onkeyup = fillSneggitCapture;
    sneggitInput.focus();

    let sneggitButton = getElement("sneggit-button");
    sneggitButton.onclick = createCanvas;
}

window.onload = initDocument()
