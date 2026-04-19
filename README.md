# 🎮 LojaGames

> Loja virtual de jogos hospedada em [thriving-belekoy-deebd2.netlify.app](https://thriving-belekoy-deebd2.netlify.app/)

---

## 📋 Sobre o Projeto

**LojaGames** é uma aplicação web de e-commerce voltada para a venda de jogos. O projeto é hospedado na plataforma **Netlify**, com deploy contínuo e entrega via CDN global.

---

## 🚀 Acesso

| Ambiente   | URL                                                                 |
|------------|---------------------------------------------------------------------|
| Produção   | [https://thriving-belekoy-deebd2.netlify.app/](https://thriving-belekoy-deebd2.netlify.app/) |

---

## 🛠️ Tecnologias Utilizadas

- **Frontend:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Hospedagem:** [Netlify](https://www.netlify.com/)
- **Deploy:** Automático via Netlify (CI/CD)

---

## 📁 Estrutura do Projeto

```
lojagames/
├── public/            # Arquivos públicos estáticos
├── src/               # Código-fonte principal
│   ├── components/    # Componentes React reutilizáveis
│   ├── pages/         # Páginas da aplicação
│   ├── assets/        # Imagens e recursos
│   └── main.jsx       # Ponto de entrada do React
├── index.html         # HTML base do Vite
├── vite.config.js     # Configuração do Vite
└── package.json       # Dependências e scripts
```

> ⚠️ A estrutura acima é uma sugestão padrão. Adapte conforme a organização real do seu projeto.

---

## ⚙️ Como Rodar Localmente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/lojagames.git

# Entre na pasta do projeto
cd lojagames

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O Vite iniciará o projeto em `http://localhost:5173` por padrão.

### Build para produção

```bash
npm run build
```

Os arquivos gerados ficarão na pasta `dist/`, prontos para deploy.

---

## 🌐 Deploy

O projeto está configurado para deploy automático via **Netlify**. Qualquer push na branch principal (`main` ou `master`) dispara um novo deploy automaticamente.

Para fazer deploy manualmente via CLI:

```bash
# Instale a Netlify CLI
npm install -g netlify-cli

# Faça login
netlify login

# Deploy para produção
netlify deploy --prod
```

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---

## 👤 Autor

Feito  por **[Wallace]**  
