import { MedicationService } from "./medicationService.js";

export function renderMedicationList() {
    const medications = MedicationService.getAll();
    const inventoryElement = document.getElementById("inventory");

    // lmpia la lista existente
    inventoryElement.innerHTML = '';

    medications.forEach(medication => {
        
        const card = createMedicationCard(medication);
    
        inventoryElement.appendChild(card);
    });


}


// Manejadoresd de eventos

function deleteMedication(id) {
    MedicationService.delete(id);
    renderMedicationList(); // re-renderizar después de eliminar
}

function updateMedication(id) {
    const newName = prompt("New name");
    const newPrice = prompt("New price");
    const newStock = prompt("New stock");
    const newUrl = prompt("New URL photo");

    if (newName && newPrice && newStock) {
        MedicationService.updateAll(id, newName, newPrice, newStock), newUrl;
        renderMedicationList();
    }

}

function updateStock(id) {
    const newStock = prompt("New stock");

    if (newStock) {
        MedicationService.updateStock(id, newStock);
        renderMedicationList();
    }
}


function createMedicationCard(medication){
    // Se crea el conteiner - card
        const card = document.createElement("div");
        card.className = "medication-card";

        // Crear contenedor de info
        const infoDiv = document.createElement("div");
        infoDiv.className = "medication-info";

        
        // nodos de info con nombre, precio y stock
        const name = document.createElement("h3");
        name.className = "info-name";
        name.textContent =  medication.name;

        const price = document.createElement("span");
        price.className = "info-price";
        price.textContent = `Price: $${medication.price}.-`;

        const stock = document.createElement("span");
        stock.className = "info-stock";
        stock.textContent = `Stock: ${medication.stock}`;


        // Contenedor de imag e img
        const imgConteiner = document.createElement("div");
        imgConteiner.className = "medication-img-container";

        const img = document.createElement("img");
        img.src = medication.urlPhoto;
        img.alt = medication.name;
        img.className = "medication-image";


        // Crear contenedor de botones
        const buttonsDiv = document.createElement("div");
        buttonsDiv.className = "medication-buttons";


        // crear botones
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteMedication(medication.id));

        const updateBtn = document.createElement("button");
        updateBtn.className = "btn btn-update"
        updateBtn.textContent = "Update";
        updateBtn.addEventListener("click", () => updateMedication(medication.id));

        const updateStockBtn = document.createElement("button");
        updateStockBtn.className = "btn btn-update-stock";
        updateStockBtn.textContent = "Update Stock";
        updateStockBtn.addEventListener("click", () => updateStock(medication.id));

        // Agrego nodos en card
        card.appendChild(infoDiv);
        card.appendChild(imgConteiner);
        card.appendChild(buttonsDiv);

        // Nodos del div info
        infoDiv.appendChild(name);
        infoDiv.appendChild(price);
        infoDiv.appendChild(stock);

        // Nodo en el conteiner de img
        imgConteiner.appendChild(img);

        // Nodos en div de botones
        buttonsDiv.appendChild(deleteBtn);
        buttonsDiv.appendChild(updateBtn);
        buttonsDiv.appendChild(updateStockBtn);

        return card;
}