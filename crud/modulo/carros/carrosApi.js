import { getCarro } from "./carrosService.js";

const listarCarros = async () => {
    console.log("Chamou");
    let listarCarros = await getCarro();

    let addLi = "";
    let itemLi = "";

   listarCarros.forEach((carro) => {
    addLi = document.createElement("li");
    itemLi = document.createTextNode(`ID: ${carro.id} - ${carro.nome} - ${carro.modelo}`)

    addLi.appendChild(itemLi);
    document.getElementById("ListarCarros").appendChild(addLi);
   });
}

let inputGet = document.getElementById("getCarros");
inputGet.addEventListener("click", listarCarros);