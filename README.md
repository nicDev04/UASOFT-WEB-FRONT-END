🐾 UASOFT-WEB-FRONT-END

<div align="center">
<img src="https://github.com/user-attachments/assets/fe588e6d-dd0d-48a8-80ce-d73c452dd7e1" width="600px"> 
</div>

O UASOFT é um sistema de gerenciamento para clínicas veterinárias e petshops. Este repositório contém o Front-end da aplicação, desenvolvido seguindo o conceito de SPA (Single Page Application) utilizando apenas tecnologias nativas (Vanilla JS), garantindo leveza e performance.
🚀 Tecnologias Utilizadas

    HTML5: Estrutura semântica das telas.

    CSS3: Estilização moderna com foco em responsividade e Flexbox.

    JavaScript (ES6+): Lógica de roteamento dinâmico, manipulação de DOM e consumo de API via fetch/async-await.  

💻 Funcionalidades

O sistema centraliza todas as operações administrativas da clínica:
🛠️ Gestão de Cadastros (CRUD)

O sistema permite Cadastrar, Listar e Editar as seguintes entidades:

    Pets: Gerenciamento de animais vinculados aos seus respectivos tutores.

    Funcionários: Controle de equipe com diferenciação de cargos (ex: Veterinário, Administrador).

    Clientes (Tutores): Base de dados para contato e vínculo com os pets.

    Produtos: Controle de estoque de medicamentos e itens de petshop.

🏥 Operações Clínicas e Vendas

    Consultas: Agendamento dinâmico com seleção de pet/tutor e registro de observações clínicas e medicamentos utilizados.

    Vendas: Registro de transações comerciais de produtos.

🏗️ Arquitetura SPA

Diferente de sites tradicionais, o UASOFT carrega uma única página e utiliza JavaScript para alternar entre as seções.

    Roteamento: A função trocarTela(id) gerencia a visibilidade das seções sem refresh.

    Sessão: Utilização de localStorage para persistência de dados do usuário logado (ID, Nome, Cargo).

    Dinamicidade: Os selects de cadastros (como selecionar um Pet para uma Consulta) são preenchidos em tempo real via chamadas ao Back-end.

🔧 Como Executar o Projeto

    Clone o repositório:
    
    git clone https://github.com/seu-usuario/uasoft-web-front-end.git


Configuração da API: Certifique-se de que o Back-end (Spring Boot) está rodando em http://localhost:8080.

Execução: Como o projeto é Vanilla JS, basta abrir o arquivo index.html em seu navegador ou utilizar a extensão Live Server no VS Code para uma melhor experiência de desenvolvimento.
