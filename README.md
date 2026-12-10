# 🏛️ Galeria do Absurdo

![Banner da Galeria do Absurdo](./src/assets/preview.png)

Bem-vindo ao repositório oficial da **Galeria do Absurdo**, uma landing page e catálogo interativo dedicado à curadoria definitiva de objetos questionáveis e soluções brilhantes para problemas que ninguém nunca teve. O projeto foi desenvolvido em React com foco em componentização, gerenciamento de estado e experiência do usuário.

---

## 🚀 Funcionalidades & Arquitetura

* **Arquitetura Componentizada:** Interface dividida em componentes reutilizáveis (`Header`, `Hero`, `ProdutoCard` e `Footer`) configurados dinamicamente via `props`.
* **Simulação Assíncrona (`useEffect`):** Carregamento inicial do catálogo simulando o ciclo de vida de uma requisição à API com indicador visual de *loading*.
* **Filtro em Tempo Real:** Barra de busca controlada com `useState` que filtra as invenções instantaneamente pelo nome e atualiza o contador de itens exibidos.
* **Formulário Controlado:** Seção dedicada ao cadastro de novas invenções com validação de campos obrigatórios, atualização dinâmica da vitrine e imagem padrão de *fallback* para itens cadastrados sem foto.
* **Interatividade nos Cards:** Botão de compra com estado próprio e feedback temporizado (*"Adicionado ao carrinho imaginário!"*).
* **Identidade Visual de Galeria:** Estilização modular em CSS3 inspirada em museus de arte contemporânea, combinando paleta escura com destaques em âmbar.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando as seguintes tecnologias e ferramentas:

* **React:** Biblioteca principal para construção da interface e gerenciamento de estado com Hooks (`useState` e `useEffect`).
* **Vite:** Ambiente de desenvolvimento rápido e empacotador (*bundler*) moderno.
* **JavaScript (ES6+):** Manipulação dinâmica de listas (`.map()`, `.filter()`), eventos e lógica assíncrona.
* **CSS3:** Estilização organizada por componente, Flexbox, Grid Layout e rolagem suave (*smooth scroll*).
* **Git & GitHub:** Controle de versionamento e hospedagem do código-fonte.