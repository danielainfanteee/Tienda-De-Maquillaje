import { Cl_mMaquillaje } from "./Cl_mMaquillaje.js";
import type { iMaquillaje } from "./Cl_mMaquillaje.js";
import Cl_vTienda from "./Cl_vTienda.js";
import Cl_mTienda from "./Cl_mTienda.js";   

export default class Cl_controlador {
    public modelo: Cl_mTienda;
    public vista: Cl_vTienda;
    constructor(modelo: Cl_mTienda, vista: Cl_vTienda) {
        this.modelo = modelo;
        this.vista = vista;
    }
    agregarMaquillaje({
        maquillajeData,
        callback, 
}: {
    maquillajeData: iMaquillaje;
    callback: (error: string | false) => void;
}): void {
    this.modelo.agregarMaquillaje({
        maquillaje: new Cl_mMaquillaje(maquillajeData),
        callback: (error: string | false) => {
            callback(error);
        },
    });
}
maquillajesRegistrados(): iMaquillaje[] {
    return this.modelo.listar();
}
}