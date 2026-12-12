var inputRows = "12";
var inputCols = "79";
var inputMaxLength = "2000";

function clearSneggitInput() {
    var sneggitInput = document.getElementById("sneggit-input");
    sneggitInput.value = "";
    console.debug("Trigger clearSneggitInput");
}

function sneggitInputUpdate() {
    updateCharacterCount(this.value.length);
    updateHTMLCanvas(this.value);
}

function updateCharacterCount(currentCount = "0") {
    var characterCount = document.getElementById("character-count");

    if (characterCount == null) {
        console.error("Missing element: 'character-count'");
        return;
    }

    characterCount.innerText = `${currentCount} of ${inputMaxLength} characters`;
}

/**
 * 
 * @param {string} content 
 * @returns null
 */
function updateHTMLCanvas(content) {
    var HTMLCanvas = document.getElementById("capture");

    if (HTMLCanvas == null) {
        console.error("Missing element: 'character-count'");
        return;
    }

    HTMLCanvas.innerHTML = "";

    var segments = content.trim().split("\n");
    for (let i = 0; i < segments.length; i++) {
        var newElement = document.createElement("p");
        newElement.innerText = segments[i];
        HTMLCanvas.appendChild(newElement);
    }
}

function createCanvas() {
    var captureDiv = document.getElementById("capture");
    let canvasDiv = document.getElementById("canvas");
    canvasDiv.innerHTML = "";

    html2canvas(captureDiv).then(
        function (canvas) {
            canvasDiv.appendChild(canvas);
        }
    );
}

function initDocument() {
    var sneggitInput = document.getElementById("sneggit-input");
    var sneggitButton = document.getElementById("sneggit-button");

    if (sneggitInput == null) {
        console.error("Missing element: 'sneggit-input'")
        return;
    }
    if (sneggitButton == null) {
        console.error("Missing element: 'sneggit-button'")
        return;
    }

    sneggitInput.rows = inputRows;
    sneggitInput.cols = inputCols;
    sneggitInput.maxLength = inputMaxLength;
    sneggitInput.onblur = sneggitInputUpdate;
    sneggitInput.onkeyup = sneggitInputUpdate;

    sneggitButton.onclick = createCanvas;

    updateCharacterCount()

    document.addEventListener('DOMContentLoaded', clearSneggitInput());
}

window.onload = initDocument()