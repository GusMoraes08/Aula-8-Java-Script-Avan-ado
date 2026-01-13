import {postPessoa} from "./pessoaService";

const cadastrarPessoa = async () => {
    let nomePessoa = document.getElementById("nomePessoa").value;
    console.log(nomePessoa);


    postPessoa(nomePessoa);
}