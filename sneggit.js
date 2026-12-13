const startingInput = "";

let captureLastValue = "";
const captureFontSizeStep = 0.1;
const captureFontSizeMax = 12;
const captureHeightOffset = -100;


function sneggitInputUpdate() {
    let content = this.value || "";
    fillSneggitCapture(content);
}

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

/**
 * 
 * @param {String} content 
 */
function fillSneggitCapture(content) {
    if (captureLastValue === content) return;
    captureLastValue = content;

    let element = getElmement("sneggit-capture");
    element.style.display = "block";
    element.innerHTML = "";

    let textElement = document.createElement("p");
    textElement.innerText = content;
    element.appendChild(textElement);

    let footerElement = document.createElement("p");
    footerElement.innerText = "FooBar";
    element.appendChild(footerElement);

    let { height: heightMax } = element.getBoundingClientRect();
    heightMax += captureHeightOffset;
    console.debug(`heightMax: ${heightMax}`);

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
    footerElement.style.marginTop = `${marginTop}px`;
    console.debug(`fontSize: ${element.style.fontSize} height: ${height} paddingTop: ${marginTop}`);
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
    let sneggitInput = getElmement("sneggit-input");
    let sneggitButton = getElmement("sneggit-button");

    sneggitInput.value = startingInput;
    sneggitInput.onblur = sneggitInputUpdate;
    sneggitInput.onkeyup = sneggitInputUpdate;
    sneggitInput.focus();

    sneggitButton.onclick = createCanvas;
}

window.onload = initDocument()
