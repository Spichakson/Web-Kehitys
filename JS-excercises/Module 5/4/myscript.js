
const main_page = document.body
const form = document.getElementById("search_form")
const input_text = document.getElementById("query")

const result = document.getElementById("result")
const article = document.createElement("article")

async function fetchData() {
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${input_text.value}`)
        if(!response.ok) {
            throw new Error("HTTP error!. Status: " + response.status)
        }
        const data = await response.json()
        console.log("Fetched data: ", data)

        
        
        main_page.append(article)
        
        result.append(article)

        const name_head = document.createElement("h2")
        article.append(name_head)

        const url_link = document.createElement("a")
        url_link.target="_blank"
        article.append(url_link)

        const image = document.createElement("img")
        article.append(image)
        if(data[0].show.image) {
        image.src = data[0].show.image?.medium
        image.alt = data[0].show.name
        } else {
            image.src = "image2.svg"
        }


        const title = data[0].show.name
        name_head.textContent = title
        url_link.href = data[0].show.url
        url_link.textContent = data[0].show.name

        const summary = document.createElement("div")
        summary.innerHTML = data[0].show.summary

        article.append(summary)
        
        return data
    } catch(error) {
        console.log("Error fetching data: ", error)
    }

}



form.addEventListener("submit", function(evt) {
    evt.preventDefault()
    article.innerHTML = ""
    fetchData()
})