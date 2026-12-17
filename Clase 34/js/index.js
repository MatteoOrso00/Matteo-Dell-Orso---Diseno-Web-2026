/*

const alumnos = [
    { nombre: 'pepe', faltas: 2 },
    { nombre: 'juan', faltas: 1 },
    { nombre: 'maria', faltas: 26 }
]
let alumnosFilter = alumnos.filter((alumno) => { return alumno.faltas < 3 })
let studentList = document.getElementById('student-list')
let filterButton = document.getElementById('filter')

window.addEventListener('load', () => {
    alumnos.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
    <h3>${alumno.nombre}</h3>
    <span>Faltas:${alumno.faltas}</span>
    `
        studentList.appendChild(alumnoLi)
    })
})

filterButton.addEventListener('click', () => {
    studentList.innerHTML = ''

      alumnosFilter.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
    <h3>${alumno.nombre}</h3>
    <span>Faltas:${alumno.faltas}</span>
    `
        studentList.appendChild(alumnoLi)
    })
})
    */

/*
image-url
upload
gallery-grid
*/

let imageInput = document.getElementById('image-url')
let uploadButton = document.getElementById('upload')
let galleryGrid = document.getElementById('gallery-grid')

let gallery =JSON.parse(localStorage.getItem('saved-gallery'))  || []
createGallery() 

uploadButton.form.addEventListener('submit', (e) => {
    e.preventDefault()

    const imageUrl = imageInput.value.trim()

    if (imageInput.value !== '') {
        gallery.push(imageInput.value)
        localStorage.setItem('saved-gallery', JSON.stringify(gallery))
        createGallery()
    } else {
        alert('Introduce la URL de una imagen')
    }
})

function createGallery() {
    galleryGrid.replaceChildren()

    gallery.forEach((image) => {
        const item = document.createElement('li')
        const img = document.createElement('img')
        img.src = image
        img.alt = ''
        item.appendChild(img)
        galleryGrid.appendChild(item)
    })
}
