"use strict";

const form = document.getElementById("search_form")
const input_text = document.getElementById("query")

async function fetchData () {
    
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${input_text.value}`,);
        if (!response.ok) {
            throw new Error("HTTP error! Status: " + response.status);
        }
        const data = await response.json()
        console.log("Fetched data: ", data)
        return data;
    } catch(error) {
        console.log("Error fetching data: ", error)
    }
        
}

form.addEventListener("submit", function (evt) {
    evt.preventDefault()
    fetchData()
})