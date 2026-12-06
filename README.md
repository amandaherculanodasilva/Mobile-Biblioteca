# Biblioteca Mobile

API publicada: https://api-biblioteca-u57c.onrender.com

Código da API: https://github.com/amandaherculanodasilva/API-Biblioteca

A API final deve estar publicada no Render com as rotas /livros e /resenhas. Os endereços estão em services/apiService.ts e services/resenhaService.ts.

Execute `npm install` e `npx expo start --web --clear`.

As resenhas iniciais já inseridas no MongoDB não precisam ser inseridas novamente. A edição de resenhas usa uma tela própria com os dados atuais, validação individual e retorno à administração após salvar.

A pesquisa utiliza correspondência de texto com `includes` (distingue maiúsculas e minúsculas). A listagem continua ordenada pelo título.
