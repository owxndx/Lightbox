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

document.querySelector(".filter-container").innerHTML = `
    <article class="card">
        <img
            src="${images[1].src}"
            alt="some flowers in the garden"
        />
        <h3 class="card-title">${images[1].title}</h3>
        <span class="card-tag">${images[1].tag}</span>
    </article>
`;

