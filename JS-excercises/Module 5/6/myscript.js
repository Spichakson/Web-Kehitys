"use strict";

const button = document.getElementById("joke_button")

async function getJoke() {
    try {
        const response = await fetch("https://api.chucknorris.io/jokes/random")
        if(!response.ok) {throw new Error("Invalid input!")}
        const data = await response.json()

        console.log(data.value)
        return data
    } catch(error) {
        console.log("error", error)
    }
}


button.addEventListener("click", (evt) => {
    evt.preventDefault()
    getJoke()
})