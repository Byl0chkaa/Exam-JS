// Select form and input elements
const form = document.forms.form;
const input = document.getElementsByTagName('input');
const inputElements = input[0];

// Select buttons
const buttonAdd = document.getElementById('add');
const sortName = document.getElementById('sortName');
const sortValue = document.getElementById('sortValue');
const buttonDelete = document.getElementById('delete');

// Select the result textarea
const list = document.getElementsByTagName('textarea');
const listElements = list[0];

// Event Handler: Add Name/Value Pair
buttonAdd.onclick = function (e) {
    e.preventDefault();
    const inputString = inputElements.value
    // Regex to validate alphanumeric characters and ignore surrounding spaces
    const valid = /^\s*([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)\s*$/;
    const match = inputString.match(valid);

    if (match) {

        // Extract name and value from the regex match groups
        const name = match[1];
        const value = match[2];

        // Append formatted pair to the textarea
        listElements.value += `${name} = ${value}\n`;
        inputElements.value = '';
    } else {
        alert('Invalid input')
    }
}

// Event Handler: Sort by Name
sortName.onclick = function (e) {
    e.preventDefault();

    // Split textarea content by new lines and filter out empty lines
    const pair = listElements.value.split('\n').map(line => line.trim()).filter(line => line.length > 0 && line.includes('='));

    if (pair.length === 0) {
        return alert('List is empty');
    }

        const pairs = pair.map(line => {
        let parts = line.split('=');

        return {name: parts[0], value: parts[1]};
    });

    // Sort objects by Name property
    pairs.sort((a, b) => a.name.localeCompare(b.name));
    let sortedPairsByName = pairs.map(pair => `${pair.name}=${pair.value}`).join('\n');

    // Update textarea
    listElements.value = sortedPairsByName + '\n';
}

// Event Handler: Sort by Value
sortValue.onclick = function (e) {
    e.preventDefault();

    // Split textarea content by new lines and filter empty lines
    const pair = listElements.value.split('\n').map(line => line.trim()).filter(line => line.length > 0 && line.includes('='));

    if (pair.length === 0) {
        return alert('List is empty');
    }

        const pairs = pair.map(line => {
        let parts = line.split('=');

        return {name: parts[0], value: parts[1]};
    });

    // Sort objects by Value property
    pairs.sort((a, b) => a.value.localeCompare(b.value));
    let sortedPairsByValue = pairs.map(pair => `${pair.name}=${pair.value}`).join('\n');

    // Update textarea
    listElements.value = sortedPairsByValue + '\n';
}

// Event Handler: Delete Selection
buttonDelete.addEventListener('click', function (e) {
    e.preventDefault();

    const start = listElements.selectionStart;
    const end = listElements.selectionEnd;

    if (start === end) {
        return alert('Please select text to delete');
    }

    // Find the start of the line where the selection begins
    let indexOfStart = listElements.value.lastIndexOf('\n', start - 1);
    if (indexOfStart === -1) {
        indexOfStart = 0;
    } else {
        indexOfStart++;
    }

    // Find the end of the line where the selection ends
    let indexOfEnd = listElements.value.indexOf('\n', end);

    if (indexOfEnd === -1) {
        indexOfEnd = listElements.value.length;
    }

    // Construct the new value without the selected lines
    const before = listElements.value.substring(0, indexOfStart);
    const after = listElements.value.substring(indexOfEnd);
    let select = before + after;

    const normalizedSelection = select.split('\n').map(line => line.trim()).filter(line => line.length > 0 && line.includes('='));

    listElements.value = normalizedSelection.join('\n') + '\n';

    // Reset cursor position
    listElements.selectionStart = listElements.selectionEnd = listElements.value.length;
});