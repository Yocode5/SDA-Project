const characters = ["Garfield", "Odie", "Nermal", "Pooky", "Jon"];

const selectBox = document.getElementById("CharacterSelect");

characters.forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    selectBox.appendChild(option);
})
