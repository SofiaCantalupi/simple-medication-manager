import { handleFormSubmission } from "./Medication/medicationForm.js";
import { MedicationService } from "./medication/medicationService.js";
import { renderMedicationList } from "./medication/medicationUI.js";


function main() {


    handleFormSubmission((name, price, stock, urlPhoto) => {
        MedicationService.create(name, price, stock, urlPhoto);

        renderMedicationList();

    });

    renderMedicationList();

}


main();