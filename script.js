// 1. Select the elements using getElementById
const textInput = document.getElementById('userInput');
const updateBtn = document.getElementById('updateButton');
const displayPara = document.getElementById('displayParagraph');

// 2. Handle the button click event
updateBtn.addEventListener('click', function() {
    
    // 3. Get the value from the input field
    const newValue = textInput.value;

    // 4. Modify the paragraph content dynamically
    if (newValue.trim() !== "") {
        displayPara.textContent = newValue;
    } else {
        displayPara.textContent = "Please enter some text first!";
    }
});