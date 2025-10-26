# Voting DApp — учебный проект на Solidity и Scaffold-ETH 2

Этот проект демонстрирует работу децентрализованного приложения (**dApp**) для голосования с аргументацией ("vote with reason"), написанного на **Solidity**, **Hardhat** и **Next.js (Scaffold-ETH 2)**.

---

## Возможности
- Развёртывание смарт-контракта `VotingWithReason` на локальной сети Hardhat  
- Веб-интерфейс для голосования с указанием причины  
- Отображение текущего победителя  
- Интеграция с MetaMask и локальной сетью  

---

## Стек технологий
- **Solidity 0.8.20**
- **Hardhat** (для компиляции и тестирования)
- **Next.js / React** (фронтенд)
- **TypeScript**
- **Ethers.js** для взаимодействия с контрактом
- **MetaMask** для управления аккаунтами и подписи транзакций

---

## Установка и запуск локально

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com/<your-username>/voting-dapp.git
   cd voting-dapp
2. Установите зависимости:
   ```bash
   yarn install
4. Запустите локальную сеть Hardhat:
   ```bash
   yarn chain  
6. Разверните смарт-контракты:
   ```bash
   yarn deploy
8. Запустите фронтенд:
   ```bash
   yarn start
10. Перейдите в браузере по адресу:  
http://localhost:3000

## Основная логика смарт-контракта
Контракт реализует простую систему голосования с указанием причины.  
Основные функции:
- ```giveRightToVote(address voter)``` — выдать пользователю право голоса
- ```vote(uint proposal, string reason)``` — проголосовать с указанием причины
- ```delegate(address to)``` — передать право голоса
- ```winningProposal()``` — получить индекс победившего предложения
- ```winnerName()``` — получить имя победителя

Контракт написан на **Solidity 0.8.20**, тесты — через **Hardhat**.

## Структура проекта
```bash
voting-dapp/
│
├── packages/
│   ├── hardhat/          # смарт-контракты и тесты
│   └── nextjs/           # фронтенд (Next.js)
│
├── README.md             # описание проекта
├── package.json          # зависимости
└── hardhat.config.ts     # конфигурация сети
```
## Тестирование  
Запуск тестов:  
```yarn hardhat:test```  
Вывод:  
```bash
VotingWithReason
   Should allow voting with reason (200ms)
```  
## Автор проекта
Лира Сем  
lira1357@gmail.com  
GitHub: ```@lira1357```

