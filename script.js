// URL da API - ajuste conforme necessário
const API_URL = 'http://localhost:3000/alunos';

// Elementos do DOM
const alunoForm = document.getElementById('alunoForm');
const listaAlunos = document.getElementById('listaAlunos');
const alunoIdInput = document.getElementById('alunoId');
const nomeInput = document.getElementById('nome');
const idadeInput = document.getElementById('idade');
const cursoInput = document.getElementById('curso');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('form-title');
const formContainer = document.querySelector('.form-container');

// Variável para controlar o modo de edição
let modoEdicao = false;

// Carregar alunos ao iniciar a página
document.addEventListener('DOMContentLoaded', () => {
    carregarAlunos();
});

/**
 * Carrega todos os alunos da API e exibe na lista
 */
async function carregarAlunos() {
    try {
        listaAlunos.innerHTML = '<li class="loading">Carregando alunos...</li>';
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Erro ao carregar alunos');
        }
        
        const alunos = await response.json();
        
        listaAlunos.innerHTML = '';
        
        if (alunos.length === 0) {
            listaAlunos.innerHTML = '<li class="loading">Nenhum aluno cadastrado ainda.</li>';
            return;
        }
        
        alunos.forEach(aluno => {
            const li = criarElementoAluno(aluno);
            listaAlunos.appendChild(li);
        });
        
    } catch (error) {
        console.error('Erro:', error);
        listaAlunos.innerHTML = '<li class="loading" style="color: red;">Erro ao carregar alunos. Verifique se a API está rodando.</li>';
        mostrarMensagem('Erro ao carregar alunos. Verifique a conexão com a API.', 'error');
    }
}

/**
 * Cria um elemento HTML para um aluno
 * @param {Object} aluno - Dados do aluno
 * @returns {HTMLElement} - Elemento li com os dados do aluno
 */
function criarElementoAluno(aluno) {
    const li = document.createElement('li');
    li.className = 'aluno-item';
    li.innerHTML = `
        <div class="aluno-info">
            <h3>${aluno.nome}</h3>
            <p><strong>Idade:</strong> ${aluno.idade} anos</p>
            <p><strong>Curso:</strong> ${aluno.curso}</p>
        </div>
        <div class="aluno-actions">
            <button class="btn-editar" onclick="atualizarAluno('${aluno._id}')">
                ✏️ Editar
            </button>
            <button class="btn-deletar" onclick="deletarAluno('${aluno._id}')">
                🗑️ Deletar
            </button>
        </div>
    `;
    return li;
}

/**
 * Função principal para atualizar um aluno
 * Carrega os dados do aluno no formulário para edição
 * @param {string} id - ID do aluno a ser atualizado
 */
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

/**
 * Deleta um aluno
 * @param {string} id - ID do aluno a ser deletado
 */
async function deletarAluno(id) {
    if (!confirm('Tem certeza que deseja deletar este aluno?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Erro ao deletar aluno');
        }
        
        mostrarMensagem('Aluno deletado com sucesso!', 'success');
        carregarAlunos();
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarMensagem('Erro ao deletar aluno.', 'error');
    }
}

/**
 * Event listener para o formulário
 * Cria novo aluno ou atualiza existente conforme o modo
 */
alunoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const alunoData = {
        nome: nomeInput.value.trim(),
        idade: parseInt(idadeInput.value),
        curso: cursoInput.value.trim()
    };
    
    try {
        let response;
        
        if (modoEdicao) {
            // Modo de edição - fazer PUT
            const id = alunoIdInput.value;
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(alunoData)
            });
            
            if (!response.ok) {
                throw new Error('Erro ao atualizar aluno');
            }
            
            mostrarMensagem('Aluno atualizado com sucesso!', 'success');
            
        } else {
            // Modo de criação - fazer POST
            response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(alunoData)
            });
            
            if (!response.ok) {
                throw new Error('Erro ao criar aluno');
            }
            
            mostrarMensagem('Aluno adicionado com sucesso!', 'success');
        }
        
        // Resetar formulário e recarregar lista
        resetarFormulario();
        carregarAlunos();
        
    } catch (error) {
        console.error('Erro:', error);
        const acao = modoEdicao ? 'atualizar' : 'adicionar';
        mostrarMensagem(`Erro ao ${acao} aluno. Verifique a conexão com a API.`, 'error');
    }
});

/**
 * Event listener para o botão cancelar
 */
cancelBtn.addEventListener('click', () => {
    resetarFormulario();
});

/**
 * Reseta o formulário para o modo de criação
 */
function resetarFormulario() {
    alunoForm.reset();
    alunoIdInput.value = '';
    modoEdicao = false;
    formTitle.textContent = 'Adicionar Novo Aluno';
    submitBtn.textContent = 'Adicionar Aluno';
    cancelBtn.style.display = 'none';
    formContainer.classList.remove('editing');
}

/**
 * Exibe uma mensagem temporária para o usuário
 * @param {string} texto - Texto da mensagem
 * @param {string} tipo - Tipo da mensagem ('success' ou 'error')
 */
function mostrarMensagem(texto, tipo) {
    // Remove mensagem anterior se existir
    const mensagemAnterior = document.querySelector('.message');
    if (mensagemAnterior) {
        mensagemAnterior.remove();
    }
    
    const mensagem = document.createElement('div');
    mensagem.className = `message ${tipo}`;
    mensagem.textContent = texto;
    
    // Inserir mensagem no início do container
    const container = document.querySelector('.container');
    container.insertBefore(mensagem, container.firstChild);
    
    // Remover mensagem após 3 segundos
    setTimeout(() => {
        mensagem.remove();
    }, 3000);
}
