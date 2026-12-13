const inputMaxLength = "1000";
const startingInput = "";

const captureFontSizeStep = 0.1;
const captureFontSizeMax = 12;
const captureHeightOffset = -100;


function sneggitInputUpdate() {
    let sneggitCountLabel = getElmement("sneggit-countLabel")
    let content = this.value || "";

    sneggitCountLabel.innerText = `${content.length} of ${inputMaxLength} characters`;

    updateSneggitCapture(content);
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
function updateSneggitCapture(content) {
    let sneggitCapture = getElmement("sneggit-capture");
    let newElement = document.createElement("p");

    newElement.id = "sneggit-text"
    newElement.innerText = content.slice(0, inputMaxLength - 1);

    sneggitCapture.innerHTML = "";
    sneggitCapture.appendChild(newElement);

    fillSneggitCapture(content);
}

/**
 * 
 * @param {String} content 
 */
function fillSneggitCapture(content) {
    let element = getElmement("sneggit-capture");

    let newElement = document.createElement("p");
    newElement.innerText = content;

    element.style.display = "block";
    element.innerHTML = "";
    element.appendChild(newElement);

    let { height: heightMax } = element.getBoundingClientRect();
    heightMax += captureHeightOffset;
    console.debug(`heightMax: ${heightMax}`);

    for (let i = captureFontSizeStep; i <= captureFontSizeMax; i += captureFontSizeStep) {
        element.style.fontSize = `${i}em`;
        let { height: height } = element.children[0].getBoundingClientRect();
        if (height >= heightMax) {
            element.style.fontSize = `${i - captureFontSizeStep}em`;
            break;
        }
    }

    let { height: height } = element.children[0].getBoundingClientRect();
    let paddingTop = Math.floor((heightMax - height) / 2);
    element.children[0].style.paddingTop = `${paddingTop}px`;
    console.debug(`fontSize: ${element.style.fontSize} height: ${height} paddingTop: ${paddingTop}`);
}

/**
 * 
 * @param {HTMLElement} element 
 * @returns 
 */
function resizeFont(element) {
    // must match total vertical margin of sneggit-capture
    let captureMarginAdjustment = 60;
    // Some arbatrary space for things
    let captureBottomMarginPixels = 100;

    element.style.setProperty("--sneggit-capture-font-size", "1em");

    let { height: max_height } = element.getBoundingClientRect();
    adjustedMaxHeight = max_height - captureBottomMarginPixels;
    console.debug(`max_height: ${max_height} adjustedMaxHeight: ${adjustedMaxHeight}`);

    let { height } = element.children[0].getBoundingClientRect();
    adjustedHeight = height + captureMarginAdjustment;
    console.debug(`height: ${height} adjustedHeight: ${adjustedHeight}`);

    let fontSize = Math.min(adjustedMaxHeight / adjustedHeight, 12) / 1.75;
    console.debug(`Calculated fontSize: ${fontSize}`);

    element.style.setProperty("--sneggit-capture-font-size", `${fontSize}em`);

    ({ height } = element.children[0].getBoundingClientRect());
    let centerOffset = Math.abs(Math.floor((adjustedMaxHeight - height) / 2));
    console.debug(`New top padding calc: ${centerOffset}`)
    element.style.paddingTop = `${centerOffset}px`;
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
    sneggitInput.focus();

    sneggitInput.onblur = sneggitInputUpdate;
    sneggitInput.onkeyup = sneggitInputUpdate;

    sneggitButton.onclick = createCanvas;
}

window.onload = initDocument()
