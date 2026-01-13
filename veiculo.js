(function(anoFabricacao, mesFabricacao) {
    const mesLimite = 7;
    let anoModelo;
    if (mesFabricacao > mesLimite) {
        anoModelo = anoFabricacao + 1;
    } else {
        anoModelo = anoFabricacao;
    }

    console.log(`--- Veículo Fabricado em ${anoFabricacao}, Mês ${mesFabricacao} ---`);
    console.log(`Ano de Fabricação: ${anoFabricacao}`);
    console.log(`Ano Modelo: ${anoModelo}`);
})(2024, 8);

(function(anoFabricacao, mesFabricacao) {
    const mesLimite = 7; 
    let anoModelo;
    if (mesFabricacao > mesLimite) {
        anoModelo = anoFabricacao + 1;
    } else {
        anoModelo = anoFabricacao;
    }

    console.log(`\n--- Veículo Fabricado em ${anoFabricacao}, Mês ${mesFabricacao} ---`);
    console.log(`Ano de Fabricação: ${anoFabricacao}`);
    console.log(`Ano Modelo: ${anoModelo}`);
})(2024, 5);