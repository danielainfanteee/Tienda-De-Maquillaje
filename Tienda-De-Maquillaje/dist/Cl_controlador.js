import { Cl_mMaquillaje } from "./Cl_mMaquillaje.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    agregarMaquillaje({ maquillajeData, callback, }) {
        this.modelo.agregarMaquillaje({
            maquillaje: new Cl_mMaquillaje(maquillajeData),
            callback: (error) => {
                callback(error);
            },
        });
    }
    maquillajesRegistrados() {
        return this.modelo.listar();
    }
}
