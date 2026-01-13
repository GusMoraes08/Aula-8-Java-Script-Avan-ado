import fetch from 'node-fetch';
const API_BASE_URL = 'http://localhost:3000/carros';
async function executarAtividadeCarros() {
    console.log("--- ATIVIDADE DE API REST (JSON-SERVER) ---");

    await consultarCarroPorId(3);

    await criarNovoCarro();

    console.log("-----------------------------------------");
}

async function consultarCarroPorId(id) {
    console.log(`\n✅ 2. Consultando o carro com ID ${id}...`);
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);

        if (response.status === 200) {
            const carro = await response.json();
            console.log(`   * Carro encontrado (Status: ${response.status}):`);
            console.log(carro);
        } else {
            console.error(`   * Erro ao consultar carro (Status: ${response.status})`);
        }
    } catch (error) {
        console.error('   * Erro na requisição GET:', error.message);
    }
}

async function criarNovoCarro() {
    const novoCarro = {
        marca: "Fiat",
        modelo: "Uno Mille",
        ano: 1994,
        cor: "Vermelho"
    };

    console.log("\n 3. Fazendo POST de um novo carro...");

    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', 
            },
            body: JSON.stringify(novoCarro), 
        });

        if (response.status === 201) { 
            const carroCriado = await response.json();
            console.log(`   * Novo carro criado com sucesso (Status: ${response.status} - ID: ${carroCriado.id}):`);
            console.log(carroCriado);

        } else {
            console.error(`   * Erro ao criar novo carro (Status: ${response.status})`);
        }
    } catch (error) {
        console.error('   * Erro na requisição POST:', error.message);
    }
}
executarAtividadeCarros();