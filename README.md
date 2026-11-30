# PIXEL HUB | Redesign

Aplicativo em React Native + Expo que consulta a API RAWG para listar, pesquisar e consultar jogos. Os favoritos são armazenados localmente no aparelho.

## Estrutura

- `App.js`: telas, componentes visuais e interação.
- `rsc/api.js`: comunicação com a API RAWG.
- `rsc/funcoes.js`: armazenamento e gerenciamento de favoritos.
- `rsc/estilo.js`: estilos separados da lógica.

## Como executar

1. Abra a pasta do projeto no terminal.
2. Execute `npm install`.
3. Execute `npx expo start`.
4. Leia o QR Code com o Expo Go ou pressione `w` para abrir no navegador.

A chave RAWG que estava no projeto original foi mantida em `rsc/api.js`. Se ela deixar de funcionar, crie uma chave gratuita em https://rawg.io/apidocs e substitua o valor de `CHAVE_RAWG`.

## API utilizada

RAWG Video Games Database: https://rawg.io/apidocs
