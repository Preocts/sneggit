const inputRows = "12";
const inputCols = "79";
const inputMaxLength = "1000";

// const startingInput = "";
const startingInput = "In dark of the southern pole's winter, the strong winds cutting over the land stirred up a fine, continual spray of ice crystals.The crystals spun through the air, glistening in the bright exterior lights of the large habitat.The building stood above the ground on huge supports anchored to the solid ground deep under the snow.Over the roar of the wind, the constant hum of large machinery filled the otherwise silent landscape.\n\nThe habitat's identification was PacOceanic Environmental Containment and Examination Laboratory Subterranean Research section 11. The occupants of the habitat simply referred to their temporary home as \"the station\" or SR-11. With the world clock reading that the time was currently 03:10 on the sixth day of the month, the station's internal systems were, mostly, on standby.The heavy equipment keeping the station livable hummed away under the level that housed personnel and laboratories.";

const sneggitInput = document.getElementById("sneggit-input");
const sneggitButton = document.getElementById("sneggit-button");
const sneggitCountLabel = document.getElementById("sneggit-countLabel");
const sneggitCapture = document.getElementById("sneggit-capture");
const sneggitCanvas = document.getElementById("sneggit-canvas");

function sneggitInputUpdate() {
    var content = this.value || "";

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
    sneggitInput.value = startingInput;
    sneggitInput.focus();

    sneggitInput.rows = inputRows;
    sneggitInput.cols = inputCols;
    sneggitInput.maxLength = inputMaxLength;
    sneggitInput.onblur = sneggitInputUpdate;
    sneggitInput.onkeyup = sneggitInputUpdate;

    sneggitButton.onclick = createCanvas;

    sneggitInputUpdate()
}

window.onload = initDocument()
