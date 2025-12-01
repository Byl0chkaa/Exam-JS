let form = document.forms.form;
let input = document.getElementsByTagName('input');
let inputElements = input[0];

let buttonAdd = document.getElementById('add');
let sortName = document.getElementById('sortName');
let sortValue = document.getElementById('sortValue');
let buttonDelete = document.getElementById('delete');

let list = document.getElementsByTagName('textarea');
let listElements = list[0];

buttonAdd.onclick = function (e) {
    e.preventDefault();
    const inputString = inputElements.value
    const valid = /^\s*([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)\s*$/;
    const match = inputString.match(valid);

if (match){
    const name = match[1];
    const value = match[2];
    listElements.value += `${name} = ${value}\n`;
    inputElements.value = '';
}
else{
    alert('Invalid input')
}
}

sortName.onclick = function (e) {
    e.preventDefault();

    const pair = listElements.value.split('\n').map(line => line.trim()).filter(line => line.length > 0 && line.includes('='));

    if(pair.length === 0)
    {
        return alert('List is empty');
    }

    const pairs = pair.map(line => {
        let parts = line.split('=');

        return {name: parts[0], value: parts[1]};
    });

    pairs.sort((a, b) => a.name.localeCompare(b.name));
    let sortedPairsByName = pairs.map(pair => `${pair.name}=${pair.value}`).join('\n');

    listElements.value = sortedPairsByName + '\n';
}

sortValue.onclick = function (e) {
    e.preventDefault();
    const pair = listElements.value.split('\n').map(line => line.trim()).filter(line => line.length > 0 && line.includes('='));

    if(pair.length === 0)
    {
        return alert('List is empty');
    }

    const pairs = pair.map(line => {
        let parts = line.split('=');

        return {name: parts[0], value: parts[1]};
    });

    pairs.sort((a, b) => a.value.localeCompare(b.value));
    let sortedPairsByValue = pairs.map(pair => `${pair.name}=${pair.value}`).join('\n');

    listElements.value = sortedPairsByValue + '\n';
}

buttonDelete.addEventListener('click', function (e) {
    e.preventDefault();

    const start = listElements.selectionStart;
    const end = listElements.selectionEnd;

    if (start === end) {
        return alert('Please select text to delete');
    }

    let indexOfStart= listElements.value.lastIndexOf('\n', start - 1);
    if(indexOfStart === -1){
        indexOfStart = 0;
    }
    else {
        indexOfStart++;
    }

    let indexOfEnd= listElements.value.indexOf('\n', end);

    if(indexOfEnd === -1){
        indexOfEnd = listElements.value.length;
    }

    const before = listElements.value.substring(0, indexOfStart);
    const after = listElements.value.substring(indexOfEnd);
    let select = before + after;

    const normalizedSelection = select.split('\n').map(line => line.trim()).filter(line => line.length > 0 && line.includes('='));

    listElements.value = normalizedSelection.join('\n') + '\n';

    listElements.selectionStart = listElements.selectionEnd = listElements.value.length;
});