// ------------------- SLIDER REFERENCES -------------------

const redSlider = document.querySelector("#red");
const greenSlider = document.querySelector("#green");
const blueSlider = document.querySelector("#blue");

// Change background of <html> element (see styles.css)
const htmlElement = document.documentElement;
// ------------------- BACKGROUND UPDATE FUNCTION -------------------

function updateBackgroundColor() {
    const r = Number(redSlider.value);
    const g = Number(greenSlider.value);
    const b = Number(blueSlider.value);

    const rgb = `rgb(${r}, ${g}, ${b})`;

    htmlElement.style.backgroundColor = rgb;

    console.log("Updated colour →", rgb);
}

// ------------------- EVENT HANDLERS -------------------

function handleSliderInput() {
    updateBackgroundColor();
}

redSlider.addEventListener("input", handleSliderInput);
greenSlider.addEventListener("input", handleSliderInput);
blueSlider.addEventListener("input", handleSliderInput);
// ------------------- INITIAL SETUP -------------------
updateBackgroundColor();
