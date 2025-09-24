import type { ColorMagicPallete, ColorPallete } from './ColorPalette'
import './style.css'

let palettes: ColorPallete[] = []

document.getElementById("search-container")!.addEventListener("submit", function(e) {
  e.preventDefault()
  palettes = []
  document.getElementById("palettes-container")!.replaceChildren(createSpinner())
  
  const searchValue = document.querySelector<HTMLInputElement>("#search-value")!.value
  fetchPalette(searchValue)
})

document.querySelector<HTMLFormElement>("#user-data-form")!.addEventListener("submit", function(e) {
  e.preventDefault()
  const formData = new FormData(this)
  
  for (const [key, value] of formData.entries()) {
    document.getElementById(`${key}-display`)!.textContent = value as string
  }

  for (let element of document.querySelectorAll(".skeleton-placeholder")) {
    element.classList.remove("skeleton-placeholder")
  }
})

document.querySelector<HTMLButtonElement>("#reset-container>button")!.addEventListener("click", function() {
  document.getElementById("pfp")!.classList.add("skeleton-placeholder")
  document.getElementById("name-display")!.classList.add("skeleton-placeholder")
  for(const element of document.querySelectorAll("#user-data-card p")) {
    element.classList.add("skeleton-placeholder")
  }
  document.getElementById("reset-container")!.classList.add("skeleton-placeholder")
})

async function fetchPalette(queryString: string) {

  try {
    const response = await fetch(`/api/palette/search?q=${queryString}`)

    if(response.ok) {
      const data: ColorMagicPallete[] = await response.json()

      if(data.length > 0) {
        data.forEach(e => {
          if(Number(`0x${e.colors[0].substring(1, 3)}`) + Number(`0x${e.colors[0].substring(3, 5)}`) + Number(`0x${e.colors[0].substring(5)}`) < Number(`0x${e.colors[e.colors.length-1].substring(1, 3)}`) + Number(`0x${e.colors[e.colors.length-1].substring(3, 5)}`) + Number(`0x${e.colors[e.colors.length-1].substring(5)}`))
            e.colors.reverse()

          palettes.push({
            id: e.id,
            text: e.text,
            colors: e.colors,
            tags: e.tags,
          })
        })

        displayPalettes()
      }
      else {
        const notFoundMessage = document.createElement("h3")
        notFoundMessage.textContent = "No palettes found."
        document.getElementById("palettes-container")!.replaceChildren(notFoundMessage)
      }
    }
    else {
      throw new Error(`Error ${response.status}: ${response.statusText}`)
    }
  }
  catch(e) {
    console.log(e)
  }
}

function displayPalettes() {
  const paletteElements: HTMLDivElement[] = []

  palettes.forEach(palette => {
    const paletteElement = document.createElement("div")
    paletteElement.className = "palette"

    palette.colors.forEach(color => {
      const colorElement = document.createElement("div")
      colorElement.style = `flex: 1; background: ${color}`

      paletteElement.appendChild(colorElement)
    })

    const paletteOverlay = document.createElement("div")
    paletteOverlay.className = "palette-overlay"

    const paletteOverlayTop = document.createElement("div")
    paletteOverlayTop.className = "palette-overlay-top"
    const paletteTitle = document.createElement("h3")
    paletteTitle.textContent = palette.text
    const applyPaletteBtn = document.createElement("button")
    applyPaletteBtn.textContent = "Apply"
    applyPaletteBtn.tabIndex = -1
    applyPaletteBtn.addEventListener("click", () => {changePalette(palette.id)})
    paletteOverlayTop.replaceChildren(paletteTitle, applyPaletteBtn)
    
    const paletteOverlayBottom = document.createElement("div")
    paletteOverlayBottom.className = "palette-overlay-bottom"
    const tagsDisplay = document.createElement("small")
    tagsDisplay.textContent = palette.tags.join(" ")
    paletteOverlayBottom.appendChild(tagsDisplay)

    paletteOverlay.replaceChildren(paletteOverlayTop, paletteOverlayBottom)
    paletteElement.appendChild(paletteOverlay)
    paletteElements.push(paletteElement)
  })

  document.getElementById("palettes-container")!.replaceChildren(...paletteElements)
}

function createSpinner() {
  const spinner = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  spinner.classList.add("spinner")
  const useTag = spinner.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "use"))
  useTag.setAttribute("href", "./spinner.svg#spinner")
  useTag.setAttribute("width", "100%")
  useTag.setAttribute("height", "100%")
  return spinner
}

function changePalette(paletteId: string) {
  const chosenPalette = palettes.find(palette => palette.id === paletteId)

  if(chosenPalette) {
    document.documentElement.style.setProperty("--accent", chosenPalette.colors[0])
    document.documentElement.style.setProperty("--secondary", chosenPalette.colors[1])
    document.documentElement.style.setProperty("--primary", chosenPalette.colors[2])
    document.documentElement.style.setProperty("--background", chosenPalette.colors[3])
    document.documentElement.style.setProperty("--text", chosenPalette.colors[4])
  }
  else {
    console.log("invalid palette id.")
  }
} 