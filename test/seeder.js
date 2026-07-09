const fs = require('fs');

const NUM_RECORDS = 100000;
const usuarios = [];

console.log(`Gerando ${NUM_RECORDS} registros falsos...`);

for (let i = 1; i <= NUM_RECORDS; i++) {
  usuarios.push({
    id: i,
    nome: `Usuário Teste ${i}`,
    idade: Math.floor(Math.random() * 60) + 18 // Idade aleatória entre 18 e 77
  });
}

console.log('Salvando no arquivo usuarios.json...');

// Escrevemos no arquivo de uma vez
fs.writeFileSync(
  '../usuarios.json', // Ajuste o caminho se rodar de outro lugar
  JSON.stringify(usuarios, null, 2),
  'utf8'
);

console.log('✅ Arquivo usuarios.json populado com sucesso!');
