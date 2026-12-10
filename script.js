const images = [
  {
    src: "https://images.pexels.com/photos/15072149/pexels-photo-15072149.jpeg",
    title: "cars in the parking !",
    tag: "mecano",
  },
  {
    src: "https://images.pexels.com/photos/15072149/pexels-photo-15072149.jpeg",
    title: "cars in the parking !",
    tag: "mecano",
  },
  {
    src: "https://images.pexels.com/photos/15072149/pexels-photo-15072149.jpeg",
    title: "cars in the parking !",
    tag: "mecano",
  },
  {
    src: "https://images.pexels.com/photos/15072149/pexels-photo-15072149.jpeg",
    title: "cars in the parking !",
    tag: "mecano",
  },
  {
    src: "https://images.pexels.com/photos/15072149/pexels-photo-15072149.jpeg",
    title: "cars in the parking !",
    tag: "mecano",
  },
  {
    src: "https://images.pexels.com/photos/15072149/pexels-photo-15072149.jpeg",
    title: "cars in the parking !",
    tag: "mecano",
  },
];
console.log(images);
// document.querySelector(".filter-container").innerHTML = `
//     <article class="card">
//     <img
//         src = "${images[5].src}"
//         alt = "A view of a city"
//         />
//         <h3 class="card-title">${images[5].title}</h3>
//         <span class="card-tag">${images[5].tag}</span>
//     </article>

// `

images.forEach((image) => {
  document.querySelector(".filter-container").innerHTML += `
    <article class="card">
    <img
            src="${image.src}"
            alt="Some images"
        />
        
        <h3 class="card-title">${image.title}</h3>
        <span class="card-tag">${image.tag}</span>
        </article>
    `;
});
