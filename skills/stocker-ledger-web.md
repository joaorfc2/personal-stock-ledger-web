# Objetivo

Criar uma página frontend utilizando Vue.js
Esse novo front irá ser um simples sistema de controle de ativos. Basicamente quero conseguir através da página inserir novos ativos, inserir novos dividendos após usuário logado.

Quero conseguir testar esse front sem uma integração com backend ainda. Interessante ter dados mockados nesse primeiro momento

# Fluxo da aplicação

- A tela inicial que o usuário irá acessar logo de cara deverá ser desenvolvida conforme prototipo. O modelo dessa tela está prototipado está no path: prototipo/tela_inicial_pre_login.png
- Caso o usuário clique em 'Criar conta', ele deverá ser direcionado para tela que está prototipada em prototipo/tela_criar_conta_nova.png. Desenvolva também essa tela
- Após ter uma conta criada e um login realizado com sucesso, ele deve ser direcionado para a tela prototipo/tela_inicial_dashboard.png. Desenvolva também essa tela
- Caso o usuário clique no botão 'Nova operacao' ou 'Novo dividendo', deverá ser aberto um label pra ele conforme está no prototipo que está em prototipo/tela_nova_operacao_novo_dividendo.png. É importante que os labels de dividendo e nova operacao sejam diferentes, conforme está no prototipo

# Regras de negócio da tela

- Valide login e senha incorretos
- Valide dados inválidos no momento em que o usuário for criar uma nova conta
- Ao inserir um novo ativo ou um novo dividendo faça validações de dados inválidos 