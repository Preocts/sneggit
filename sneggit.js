const startingAuthor = "Preocts";
const startingInput = "There was an egg.";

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
    let content = getElement("sneggit-input-text").value || "";
    let author = getElement("sneggit-input-author").value || "";

    if (captureLastText === content && captureLastAuther === author) return;
    captureLastText = content;
    captureLastAuther = author;

    let element = getElement("sneggit-capture");
    let { height: heightMax } = element.getBoundingClientRect();
    heightMax += captureHeightOffset;
    console.debug(`heightMax: ${heightMax}`);
    element.style.display = "block";

    let textElement = getElement("sneggit-capture-text");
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

    getElement("sneggit-capture-footer").style.marginTop = `${marginTop}px`;

    getElement("sneggit-capture-author").innerText = author;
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

function initDocument() {
    let sneggitInputAuthor = getElement("sneggit-input-author");
    sneggitInputAuthor.value = startingAuthor;
    sneggitInputAuthor.onblur = fillSneggitCapture;
    sneggitInputAuthor.onkeyup = fillSneggitCapture;
    sneggitInputAuthor.focus();

    let sneggitInput = getElement("sneggit-input-text");
    sneggitInput.value = startingInput;
    sneggitInput.onblur = fillSneggitCapture;
    sneggitInput.onkeyup = fillSneggitCapture;
    sneggitInput.focus();

    let sneggitButton = getElement("sneggit-button");
    sneggitButton.onclick = createCanvas;
}

window.onload = initDocument()
