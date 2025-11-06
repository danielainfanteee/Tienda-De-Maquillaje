import type { iMaquillaje } from "./Cl_mMaquillaje.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vTienda extends Cl_vGeneral {
    private btAgregarMaquillaje: HTMLButtonElement;
    private divMaquillajesRegistrados: HTMLDivElement;
    constructor() {
        super ({ formName: "agenda"});
        this.btAgregarMaquillaje = this.crearHTMLButtonElement("btAgregarMaquillaje", {
        onclick: () => this.agregarMaquillaje(),
    });
    this.divMaquillajesRegistrados = this.crearHTMLElement(
        "divMaquillajesRegistrados", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarMaquillajesRegistrados(),    
    }) as HTMLDivElement;
}
mostrarMaquillajesRegistrados(){
    this.divMaquillajesRegistrados.innerHTML = "";
    let tienda = this.controlador?.maquillajesRegistrados();
    if (!tienda) return;
    tienda.forEach((maquillaje: iMaquillaje) => {
        this.divMaquillajesRegistrados.innerHTML += `<tr>
            <td>${maquillaje.marca}</td>
            <td>${maquillaje.producto}</td>
            <td>${maquillaje.codigo}</td>
            <td>${maquillaje.precio}</td>
        </tr>`;
    });
}
agregarMaquillaje(){
    let marca = prompt ("Ingrese la marca del maquillaje:");
    if (!marca) return;
    let producto = prompt ("Ingrese el producto del maquillaje:");
    if (!producto) return;
    let codigo = prompt ("Ingrese el codigo del maquillaje:");
    if (!codigo) return;
    let precio = Number(prompt("Ingrese el precio del maquillaje:"));
if (isNaN(precio)) 
    {
    alert("Precio no válido");
     return; }

     this.controlador!.agregarMaquillaje({
        maquillajeData: {
            marca: marca,
            producto: producto,
            codigo: codigo,
            precio: precio
        },
        callback: (error: string | false) => {
            if (error) alert (error);
            this.refresh();
     },
    });
}
}