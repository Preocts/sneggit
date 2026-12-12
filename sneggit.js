const inputRows = "12";
const inputCols = "79";
const inputMaxLength = "1000";

const sneggitInput = document.getElementById("sneggit-input");
const sneggitButton = document.getElementById("sneggit-button");
const sneggitCountLabel = document.getElementById("sneggit-countLabel");
const sneggitCapture = document.getElementById("sneggit-capture");
const sneggitCanvas = document.getElementById("sneggit-canvas");

function clearSneggitInput() {
    sneggitInput.value = "";
    sneggitInput.focus();
    console.debug("Trigger clearSneggitInput");
}

function sneggitInputUpdate() {
    var content = ""

    if (this.value != null) {
        content = this.value;
    }

    sneggitCountLabel.innerText = `${content.length} of ${inputMaxLength} characters`;

    updateSneggitCapture(content);
}

function updateSneggitCapture(content) {
    sneggitCapture.innerHTML = "";

    var segments = content.trim().split("\n");
    for (let i = 0; i < segments.length; i++) {
        var newElement = document.createElement("p");
        newElement.innerText = segments[i].trim();
        sneggitCapture.appendChild(newElement);
        console.debug(`Added new paragraph. ${segments[i].length} characters.`)
    }
}

function createCanvas() {
    if (sneggitCapture == null) {
        console.error("Missing element: 'capture'");
        return
    }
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