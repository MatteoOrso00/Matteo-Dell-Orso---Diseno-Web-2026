let chooseColor = document.getElementById('choose-color')
let applyButton = document.getElementById('apply')
let title = document.getElementById('title')

applyButton.addEventListener('click', (e) => {
    e.preventDefault()
    title.style.color =chooseColor.value
})