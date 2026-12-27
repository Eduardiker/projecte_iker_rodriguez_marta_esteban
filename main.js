
const barra = document.querySelector("nav");
if (!document.querySelector("#cesta")) {
    barra.insertAdjacentHTML("beforeend", `
        <div class="cesta-contenidor">
            <button type="button" id="cesta-boto" aria-controls="cesta" aria-expanded="false">Cistella</button>
            <section id="cesta" aria-label="Cistella" hidden>
                <table>
                    <thead>
                        <tr>
                            <th>Producte</th>
                            <th>Quantitat</th>
                            <th>Preu</th>
                        </tr>
                    </thead>
                    <tbody id="cesta-lista"></tbody>
                    <tfoot>
                        <tr>
                            <td colspan="2">Total:</td>
                            <td id="cesta-total">0 €</td>
                        </tr>
                    </tfoot>
                </table>
            </section>
        </div>
    `);
}

const cestaBoto = document.querySelector("#cesta-boto");
const cesta = document.querySelector("#cesta");

if (cestaBoto && cesta) {
    cestaBoto.addEventListener("click", () => {
        const oberta = cesta.hidden;
        cesta.hidden = !oberta;
        cestaBoto.setAttribute("aria-expanded", String(oberta));
    });

    document.addEventListener("click", (event) => {
        if (!cesta.hidden && !event.target.closest(".cesta-contenidor")) {
            cesta.hidden = true;
            cestaBoto.setAttribute("aria-expanded", "false");
        }
    });
}

const botons = document.querySelectorAll("[data-producte]");
const cestaLista = document.querySelector("#cesta-lista");
const cestaTotal = document.querySelector("#cesta-total");

let total = 0;

botons.forEach(boto => {
    boto.addEventListener("click", () => {
        const producte = boto.dataset.producte;
        const preu = parseFloat(boto.dataset.preu.replace(",", "."));

        const filaExistentsProducte = cestaLista.querySelector(
            `[data-prodcomprat="${CSS.escape(producte)}"]`
        );

        if (filaExistentsProducte) {
            const celdaQuantitat = filaExistentsProducte.children[1];
            celdaQuantitat.innerText = String(Number(celdaQuantitat.innerText) + 1);

            total += preu;
            cestaTotal.innerText = `${total.toFixed(2).replace(".", ",")} €`;
            return;
        }

        const fila = document.createElement("tr");
        fila.dataset.prodcomprat = producte;

        const celdaProducte = document.createElement("td");
        celdaProducte.innerText = producte;

        const celdaQuantitat = document.createElement("td");
        celdaQuantitat.innerText = "1";

        const celdaPreu = document.createElement("td");
        celdaPreu.innerText = `${preu.toFixed(2).replace(".", ",")} €`;

        fila.append(celdaProducte, celdaQuantitat, celdaPreu);
        cestaLista.appendChild(fila);

        total += preu;
        cestaTotal.innerText = `${total.toFixed(2).replace(".", ",")} €`;
    });
});
