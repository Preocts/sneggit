var inputRows = "12";
var inputCols = "79";
var inputMaxLength = "1000";

function clearSneggitInput() {
    var sneggitInput = document.getElementById("sneggit-input");
    sneggitInput.value = "";
    console.debug("Trigger clearSneggitInput");
}

function sneggitInputUpdate() {
    var characterCount = document.getElementById("character-count");
    var content = ""

    if (this.value != null) {
        content = this.value;
    }

    if (characterCount == null) {
        console.error("Missing element: 'character-count'");
        return;
    }

    characterCount.innerText = `${content.length} of ${inputMaxLength} characters`;

    updateHTMLCanvas(content);
}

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
        newElement.innerText = segments[i].trim();
        HTMLCanvas.appendChild(newElement);
        console.debug(`Added new paragraph. ${segments[i].length} characters.`)
    }
}

function createCanvas() {
    var captureDiv = document.getElementById("capture");
    if (captureDiv == null) {
        console.error("Missing element: 'capture'");
        return
    }
    captureDiv.style.display = "block";

    var canvasDiv = document.getElementById("canvas");
    canvasDiv.innerHTML = "";

    html2canvas(captureDiv).then(
        function (canvas) {
            canvasDiv.appendChild(canvas);
        }
    );

    captureDiv.style.display = "none";
    canvasDiv.style.display = "block";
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

    sneggitInputUpdate()

    document.addEventListener('DOMContentLoaded', clearSneggitInput());
}

window.onload = initDocument()