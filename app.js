async function getPosts() {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    let posts = await response.json();
let Cards =document.getElementById("Cards");

posts.forEach(post => {
    let card = document.createElement("div")
    card.style.border = "1px solid black"
    card.style.margin = "15px"
    card.style.padding ="15px"
    card.style.color = "white"
    card.style.background = "black"

    card.innerHTML =`
    <h3>${post.title}</h3>
    <p>${post.body}</p>
    `;

    Cards.appendChild(card)
});
  
}

getPosts();