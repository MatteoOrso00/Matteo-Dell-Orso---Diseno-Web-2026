let characterContainer = document.getElementById('characters-grid')


fetch('https://hp-api.onrender.com/api/characters')
.then(response => response.json())
.then(data => {
    data.forEach(character => {
        let newCharacter = document.createElement('li')
        newCharacter.classList.add ('characters-grid__character')
        newCharacter.innerHTML = `
       <img src="${character.image}">
        <h3>${character.name}</h3>
        <span>${character.house}</span>
        `
        characterContainer.appendChild(newCharacter)
    })
})
