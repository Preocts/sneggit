const startingInput = "";
const startingAuthor = "";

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
function getElmement(elementName) {
    let element = document.getElementById(elementName);
    if (!element) throw new Error(`'${elementName} not found`);
    return element;
}

function fillSneggitCapture() {
    let content = getElmement("sneggit-input-text").value || "";
    let author = getElmement("sneggit-input-author").value || "";

    if (captureLastText === content && captureLastAuther === author) return;
    captureLastText = content;
    captureLastAuther = author;

    let element = getElmement("sneggit-capture");
    let { height: heightMax } = element.getBoundingClientRect();
    heightMax += captureHeightOffset;
    console.debug(`heightMax: ${heightMax}`);
    element.style.display = "block";

    let textElement = getElmement("sneggit-capture-text");
    textElement.innerText = content;

    for (let i = captureFontSizeStep; i <= captureFontSizeMax; i += captureFontSizeStep) {
        textElement.style.fontSize = `${i}em`;
        let { height: height } = textElement.getBoundingClientRect();
        if (height >= heightMax) {
            textElement.style.fontSize = `${i - captureFontSizeStep}em`;
            break;
        }
    }

    let { height: height } = textElement.getBoundingClientRect();
    let marginTop = Math.floor((heightMax - height) / 2);
    textElement.style.marginTop = `${marginTop}px`;
    console.debug(`fontSize: ${element.style.fontSize} height: ${height} paddingTop: ${marginTop}`);

    getElmement("sneggit-capture-footer").style.marginTop = `${marginTop}px`;

    getElmement("sneggit-capture-author").innerText = author;
}

function createCanvas() {
    let sneggitCapture = getElmement("sneggit-capture");
    let sneggitCanvas = getElmement("sneggit-canvas");

    sneggitCapture.style.display = "block";

    sneggitCanvas.innerHTML = "";

    html2canvas(sneggitCapture).then(
        function (canvas) {
            sneggitCanvas.appendChild(canvas);
        }
    );

    sneggitCapture.style.display = "none";
    sneggitCanvas.style.display = "block";
}

function initDocument() {
    let sneggitInputAuthor = getElmement("sneggit-input-author");
    sneggitInputAuthor.value = startingAuthor;
    sneggitInputAuthor.onblur = fillSneggitCapture;
    sneggitInputAuthor.onkeyup = fillSneggitCapture;
    sneggitInputAuthor.focus();

    let sneggitInput = getElmement("sneggit-input-text");
    sneggitInput.value = startingInput;
    sneggitInput.onblur = fillSneggitCapture;
    sneggitInput.onkeyup = fillSneggitCapture;
    sneggitInput.focus();

    let sneggitButton = getElmement("sneggit-button");
    sneggitButton.onclick = createCanvas;
}

window.onload = initDocument()
