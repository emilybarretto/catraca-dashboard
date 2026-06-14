# Dashboard de Controle de Catraca Inteligente

Um dashboard web moderno para controlar uma catraca Arduino via Firebase em tempo real.

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou pnpm instalado
- Acesso ao Firebase (credenciais já configuradas no código)

## 🚀 Como Instalar e Executar

### 1. Instalar Dependências

```bash
pnpm install
# ou
npm install
```

### 2. Iniciar o Servidor de Desenvolvimento

```bash
pnpm dev
# ou
npm run dev
```

O dashboard estará disponível em: **http://localhost:5173**

### 3. Build para Produção

```bash
pnpm build
# ou
npm run build
```

## 📁 Estrutura dos Arquivos

```
src/
├── components/
│   ├── PasswordInput.tsx      # Teclado numérico interativo
│   └── StatusIndicator.tsx    # Indicador de status em tempo real
├── hooks/
│   └── useFirebaseGate.ts     # Hook de integração com Firebase
├── pages/
│   └── Home.tsx               # Página principal do dashboard
├── App.tsx                    # Componente raiz
├── main.tsx                   # Entry point
└── index.css                  # Estilos globais (Tailwind)
```

## 🎨 Design

O dashboard utiliza:
- **Glassmorphism**: Efeito de vidro fosco com backdrop blur
- **Tailwind CSS 4**: Framework de CSS utilitário
- **shadcn/ui**: Componentes React pré-estilizados
- **Lucide React**: Ícones modernos

## 🔧 Configuração Firebase

As credenciais do Firebase estão configuradas em `src/hooks/useFirebaseGate.ts`:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyBGqh92wsQESKccPVLAvdhWY_toaMqrEPA",
  authDomain: "iot---sensor.firebaseapp.com",
  databaseURL: "https://iot---sensor-default-rtdb.firebaseio.com",
  projectId: "iot---sensor",
  storageBucket: "iot---sensor.appspot.com",
  messagingSenderId: "1068661181882",
  appId: "1:1068661181882:web:a1b2c3d4e5f6g7h8i9j0k1",
};
```

## 📱 Funcionalidades

### Teclado Numérico
- Botões 0-9 com efeito glassmorphism
- Display que mostra pontos (•) para cada dígito
- Botão de backspace para apagar último dígito
- Botão "Limpar" para limpar tudo
- Máximo de 6 dígitos

### Indicador de Status
- **Livre** (Verde): Vaga disponível para entrada
- **Ocupado** (Laranja): Vaga ocupada
- **Aguardando** (Azul): Aguardando detecção do carro
- **Desconectado** (Vermelho): Sem conexão com Firebase

### Monitoramento em Tempo Real
- Sincronização automática com Firebase
- Atualização instantânea do status
- Indicador de vaga ocupada/livre

## 🔐 Segurança

A senha é enviada para o Firebase, onde o Arduino a compara com a senha mestra armazenada localmente no microcontrolador.

**Fluxo de Segurança:**
1. Usuário digita a senha no dashboard
2. Dashboard envia para Firebase: `{senha: "1234"}`
3. Arduino lê do Firebase e compara com `#define SENHA_MESTRA "1234"`
4. Se correto: Arduino abre a catraca
5. Se incorreto: Arduino ignora e limpa o campo

## 📊 Estrutura do Firebase

```
estacionamento/
├── senha: "1234"              # Tentativa de senha
├── status: "livre"            # Estado da catraca
├── vagaOcupada: false         # Situação da vaga
└── senhaValida: false         # Flag de validação
```

## 🛠️ Desenvolvimento

### Scripts Disponíveis

```bash
pnpm dev       # Inicia servidor de desenvolvimento
pnpm build     # Build para produção
pnpm preview   # Visualiza build de produção
pnpm check     # Verifica tipos TypeScript
pnpm format    # Formata código com Prettier
```

### Adicionar Novos Componentes

Use o CLI do shadcn/ui:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
```

## 📝 Notas Importantes

- O projeto usa **Vite** como bundler (muito mais rápido que Webpack)
- **TypeScript** para type safety
- **Tailwind CSS 4** com OKLCH colors
- **React 19** com hooks
- **Firebase Realtime Database** para sincronização

## 🐛 Troubleshooting

### "Cannot find module '@/components/...'"
Certifique-se de que o `vite.config.ts` e `tsconfig.json` estão na raiz do projeto.

### "Firebase connection error"
Verifique se as credenciais do Firebase estão corretas em `useFirebaseGate.ts`.

### "Tailwind styles not loading"
Execute `pnpm install` novamente para garantir que todas as dependências estão instaladas.

## 📞 Suporte

Para dúvidas ou problemas, consulte:
- [Documentação Vite](https://vitejs.dev)
- [Documentação React](https://react.dev)
- [Documentação Firebase](https://firebase.google.com/docs)
- [Documentação Tailwind CSS](https://tailwindcss.com)

---

**Desenvolvido com ❤️ para controle inteligente de catracas**
