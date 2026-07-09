const http = require('http');

console.log('Iniciando teste de carga...');
console.log('Disparando 50 requisições POST simultâneas para adicionar novos usuários...\n');

const tempoInicio = Date.now();
let completadas = 0;
const totalRequisicoes = 50;

for (let i = 0; i < totalRequisicoes; i++) {
  const data = JSON.stringify({
    nome: `Usuário Carga ${i}`,
    idade: 25
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/users',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  };

  const req = http.request(options, (res) => {
    res.on('data', () => {}); // Consome os dados para liberar a memória
    res.on('end', () => {
      completadas++;
      if (completadas === totalRequisicoes) {
        const tempoFim = Date.now();
        const tempoTotal = (tempoFim - tempoInicio) / 1000;
        console.log(`✅ Teste concluído!`);
        console.log(`⏱️ Tempo total para ${totalRequisicoes} requisições: ${tempoTotal} segundos.`);
        console.log(`🚨 Imagine o que aconteceria com 1000 requisições!`);
      }
    });
  });

  req.on('error', (error) => {
    console.error('Erro na requisição:', error.message);
  });

  req.write(data);
  req.end();
}
