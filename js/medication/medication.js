export class Medication {

    static #idCounter = 0;

    constructor(name, price, stock, urlPhoto) {
        this.id = ++Medication.#idCounter;
        this.name = name;
        this.price = price;
        this.stock = stock;
        this.urlPhoto = urlPhoto;
    }

    toString() {
        return `ID: ${this.id} - Name: ${this.name} - Price: ${this.price} - Stock: ${this.stock} - Photo: ${this.urlPhoto}`;
    }

    showDetails() {
        console.log(this.toString());
    }

}

