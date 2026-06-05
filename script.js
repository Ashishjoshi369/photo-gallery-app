const boxes = document.querySelectorAll("#box");

function addImages() {

    boxes.forEach(box => {

        for(let i = 0; i < 8; i++){

            const gallery = document.createElement("div");
            gallery.classList.add("gallery");

            const img = document.createElement("img");

            img.src = `https://picsum.photos/400/300?random=${Math.floor(Math.random()*10000)}`;

            gallery.appendChild(img);
            box.appendChild(gallery);
        }
    });
}

window.addEventListener("scroll", () => {

    if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300
    ) {
        addImages();
    }
});