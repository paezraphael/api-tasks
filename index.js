const express = require('express');
const fs = require('fs');

const app = express();
let usuarios = [];
const dados = 
fs.readFileSync('usuarios.json', 'utf8');
usuarios = JSON.parse(dados);
if (usuarios.length === 0){
  proximoId = 1;
}else {
  let maior = usuarios[0].id;
  for (let i=1; i < usuarios.length; i++){
    if (usuarios[i].id > maior){
      maior = usuarios[i].id;
    }
  }
  proximoId = maior + 1;
}

function salvarUsuarios(){
  fs.writeFileSync(
    'usuarios.json',
    JSON.stringify(usuarios, null, 2),
    'utf8'
  );
}


app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/users', (req, res) => {
  const { nome, idade } = req.body;

  if (!nome) {
    return res.status(400).json({
      erro: 'Nome é obrigatório'
    });
  }

  const usuario = {
    id: proximoId,
    nome,
    idade
  };

  usuarios.push(usuario);

  salvarUsuarios();
  
  proximoId++;

  res.status(201).json(usuario);
});

app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario){
    return res.status(404).json({
      erro:  'Usuário não encontrado'
    });
  }

  res.json(usuario);
});

app.get('/users',(req, res) => {
  res.json(usuarios);
})

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

app.put('/users/:id', (req, res) => {

  const id = Number(req.params.id);

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      erro: 'Usuário não encontrado'
    });
  }

  const { nome, idade } = req.body;

  usuario.nome = nome;
  usuario.idade = idade;

  salvarUsuarios();

  res.json(usuario);

});

app.delete('/users/:id', (req, res) => {

  const id = Number(req.params.id);

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      erro: 'Usuário não encontrado'
    });
  }

  const indice = usuarios.findIndex(u => u.id === id);

  usuarios.splice(indice, 1);

   salvarUsuarios();

  res.json({
    mensagem: 'Usuário removido com sucesso'
  });

});