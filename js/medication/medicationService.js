import { Medication } from "./medication.js";

export class MedicationService {
    static #medications = [];

    static create(name, price, stock, urlPhoto){  

        const medication = new Medication(name, price, stock, urlPhoto);
        this.#medications.push(medication);
        
        return medication;
    }

    static list() {
        for (const medication of this.#medications) {
            medication.showDetail();
        }
    }

    static findById(id) {
        const found = this.#medications.find((m) => m.id === id);
        return found;
    }

    static updateAll(id, newName, newPrice, newStock, urlPhoto) {
        const found = this.findById(id);

        if (found) {
            found.name = newName;
            found.price = newPrice;
            found.stock = newStock;
            found.urlPhoto = urlPhoto;

            return found;
        }

        return null;
    }

    static delete(id) {
        const index = this.#medications.findIndex(med => med.id === id);

        if (index >= 0) {
            this.#medications.splice(index, 1);
        }
    }

    static updateStock(id, newStock) {
        const found = this.findById(id);
        if (found) {
            found.stock = newStock;
            return found;
        }
        return null;
    }


    static getAll() {
        return [...this.#medications]; // spread operator -> devuelve una copia, evita que se modifique una lista privada
    }

}
