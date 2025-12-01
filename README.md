#  Atividade Prática 03 - Sistema de Gerenciamento de Alunos

Sistema frontend completo para gerenciar alunos, com funcionalidades de **criar**, **listar**, **editar** e **deletar** (CRUD completo).

##  Funcionalidades Implementadas

✅ **Criar Aluno** - Adicionar novo aluno via formulário  
✅ **Listar Alunos** - Carregar e exibir todos os alunos da API  
✅ **Editar Aluno** - Atualizar dados usando o formulário (método PUT)  
✅ **Deletar Aluno** - Remover aluno com confirmação  
✅ **Interface Responsiva** - Design moderno e adaptável  
✅ **Mensagens de Feedback** - Notificações de sucesso/erro  

##  Como Executar

### Pré-requisitos

1. **Backend API rodando** (Node.js + Express + MongoDB)
   - A API deve estar disponível em `http://localhost:3000/alunos`
   - Certifique-se que o servidor backend está ativo

2. **Navegador web** moderno (Chrome, Firefox, Edge, etc.)

### Passos para Executar

1. **Clone o repositório**
```bash
git clone https://github.com/Vinicius-Camilo/aula_06_pi2_2025.git
cd aula_06_pi2_2025
```

2. **Abra o arquivo HTML**
   - Opção 1: Abra `index.html` diretamente no navegador
   - Opção 2: Use a extensão Live Server do VS Code
   - Opção 3: Use um servidor local simples:
   
```bash
# Python 3
python -m http.server 8000

# Node.js (com http-server instalado)
npx http-server
```

3. **Acesse no navegador**
   - Se usar servidor local: `http://localhost:8000`
   - Se abrir diretamente: apenas abra o arquivo `index.html`

##  Estrutura do Projeto

```
aula_06_pi2_2025/
├── index.html      # Estrutura HTML da página
├── style.css       # Estilos e layout
├── script.js       # Lógica JavaScript e integração com API
└── README.md       # Este arquivo
```

##  Função Principal: `atualizarAluno(id)`

A função implementada para editar alunos funciona da seguinte forma:

### Fluxo de Funcionamento

1. **Usuário clica em "Editar"** no aluno desejado
2. **Função busca dados** do aluno na API via `GET /alunos/:id`
3. **Formulário é preenchido** com os dados atuais
4. **Interface muda para modo edição**:
   - Título muda para "Editar Aluno"
   - Botão "Adicionar" vira "Salvar Alterações"
   - Botão "Cancelar" aparece
   - Formulário ganha destaque visual verde
5. **Usuário edita** os campos desejados
6. **Ao submeter**, faz `PUT /alunos/:id` com dados atualizados
7. **Lista é recarregada** automaticamente

### Código da Função

```javascript
async function atualizarAluno(id) {
    try {
        // Buscar dados do aluno na API
        const response = await fetch(`${API_URL}/${id}`);
        
        if (!response.ok) {
            throw new Error('Erro ao buscar dados do aluno');
        }
        
        const aluno = await response.json();
        
        // Preencher o formulário com os dados do aluno
        alunoIdInput.value = aluno._id;
        nomeInput.value = aluno.nome;
        idadeInput.value = aluno.idade;
        cursoInput.value = aluno.curso;
        
        // Alterar interface para modo de edição
        modoEdicao = true;
        formTitle.textContent = 'Editar Aluno';
        submitBtn.textContent = 'Salvar Alterações';
        cancelBtn.style.display = 'block';
        formContainer.classList.add('editing');
        
        // Scroll para o formulário
        formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Foco no primeiro campo
        nomeInput.focus();
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarMensagem('Erro ao carregar dados do aluno para edição.', 'error');
    }
}
```

##  Endpoints da API Utilizados

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/alunos` | Lista todos os alunos |
| GET | `/alunos/:id` | Busca um aluno específico |
| POST | `/alunos` | Cria novo aluno |
| PUT | `/alunos/:id` | Atualiza aluno existente |
| DELETE | `/alunos/:id` | Remove um aluno |

##  Recursos de Interface

- **Design Moderno**: Gradiente roxo no fundo, cards com sombras
- **Feedback Visual**: 
  - Formulário muda de cor quando em modo edição
  - Mensagens de sucesso (verde) e erro (vermelho)
  - Animações suaves nos botões e cards
- **Responsivo**: Adapta-se a diferentes tamanhos de tela
- **Acessibilidade**: Labels claros, botões intuitivos

##  Como Testar

1. **Criar um aluno**:
   - Preencha o formulário com nome, idade e curso
   - Clique em "Adicionar Aluno"
   - Veja o aluno aparecer na lista

2. **Editar um aluno**:
   - Clique no botão "Editar" de qualquer aluno
   - Veja o formulário preencher automaticamente
   - Modifique os dados desejados
   - Clique em "Salvar Alterações"
   - Veja as mudanças refletidas na lista

3. **Deletar um aluno**:
   - Clique no botão "Deletar"
   - Confirme a ação no popup
   - Veja o aluno ser removido da lista

## Configuração da API

Se sua API estiver em uma URL diferente, edite a constante no `script.js`:

```javascript
const API_URL = 'http://localhost:3000/alunos';
// Altere para sua URL, exemplo:
// const API_URL = 'https://minha-api.com/alunos';
```

## Tratamento de Erros

O sistema trata diversos cenários de erro:

- API offline ou inacessível
- Erros de rede
- Respostas inválidas da API
- Validação de campos obrigatórios
- Mensagens claras para o usuário em todos os casos
