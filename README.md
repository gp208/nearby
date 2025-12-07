# Nearby

Nearby é um aplicativo *mobile* que simula um clube de benefícios com cupons para utilizar em estabelecimentos próximos ao usuário.

Desenvolvido no evento **NLW #18 Pocket Mobile - React Native** (9&ndash;12/12/2024) da [Rocketseat](https://github.com/rocketseat)
## Requisitos
- Node.js
- Android SDK, ou dispositivo móvel Android com o aplicativo Expo Go
## Configuração
1\. Abrir um terminal e clonar o repositório:
```bash
git clone https://github.com/gp208/nearby
```
2\. Iniciar o servidor da API:
```bash
cd nearby/api
npm install
npm run start
```
3\. Abrir novo terminal e iniciar o aplicativo:
```bash
cd nearby/mobile
npm install
npx expo start
```
(Opcional) Iniciar com cache limpo:
```bash
npx expo start --clear
```
4\. Seguir as instruções na interface do terminal.

5\. (Opcional) Visualizar modelos no banco de dados:
```bash
cd nearby/api
npx prisma studio
```
