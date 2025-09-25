export function handleFormSubmission(onDataReady) {
    const form = document.getElementById("createMedication");


    form.addEventListener("submit", (event) => {
        event.preventDefault(); // evita que se recargue la pagina al submitear

        const name = form.name.value;
        const price = form.price.value;
        const stock = form.stock.value;
        const urlPhoto = form.urlPhoto.value;
        

        if (!name || !price || !stock || !urlPhoto) {
            alert("You must complete all entries")
            return;
        }

        onDataReady(name, price, stock, urlPhoto)
    })
}

