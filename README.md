# Atra??es App ? Expo

Rascunho de app para agendamento de atra??es em parques.

## Estrutura

```
AtracaoApp/
??? App.js                          # Navega??o principal
??? screens/
?   ??? AttracoesScreen.js          # Lista de atra??es
?   ??? AgendamentoScreen.js        # Sele??o de data/hora (tela principal)
?   ??? ConfirmacaoScreen.js        # Resumo da reserva
??? package.json
??? app.json
```

## Como rodar

### 1. Instalar depend?ncias

```bash
npm install
```

### 2. Iniciar o Expo

```bash
npx expo start
```

Escaneie o QR code com o app **Expo Go** (iOS ou Android).

## Fluxo do app

1. **Tela de Atra??es** ? cards com as atra??es dispon?veis, pre?o e dura??o
2. **Tela de Agendamento** ? calend?rio mensal interativo, sele??o de hor?rio, quantidade de ingressos; para combos, exibe Parque A e Parque B separados
3. **Tela de Confirma??o** ? resumo da reserva

## Funcionalidades

- Calend?rio funcional com navega??o de meses
- Dias passados desabilitados
- Sele??o de hor?rio em pills
- M?ltiplas op??es de ingresso com c?lculo autom?tico do total
- Suporte a combos (Parque A + Parque B)
- Navega??o em stack com modal