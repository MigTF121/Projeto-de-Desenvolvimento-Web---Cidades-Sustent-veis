// URL base da API
const API_URL = 'http://localhost:3000/locais';

// Dados dos locais (serão carregados da API)
let locais = [];

const rotulosCategoria = {
    parque: 'Parque',
    trilha: 'Trilha',
    reserva: 'Reserva',
    praia: 'Praia',
    cachoeira: 'Cachoeira',
    jardim_botanico: 'Jardim Botânico',
    area_preservacao: 'Área de Preservação',
    outro: 'Outro'
};

const rotulosAcessibilidade = {
    facil: 'Fácil Acesso',
    moderado: 'Acesso Moderado',
    dificil: 'Acesso Difícil'
};

let categoriaAtual = 'all';
let buscaAtual = '';
let map = null;
let localEmEdicao = null;

// Carregar locais da API
async function carregarLocais() {
    try {
        const response = await fetch(API_URL);
        if (response.ok) {
            locais = await response.json();
            renderizarLocais();
        } else {
            console.error('Erro ao carregar locais:', response.statusText);
        }
    } catch (error) {
        console.error('Erro ao carregar locais:', error);
    }
}

// Inicializar ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    carregarLocais();
});

// Navegação entre páginas
function mostrarPagina(nomePagina) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    
    document.getElementById(`${nomePagina}-page`).classList.add('active');
    document.querySelector(`[data-page="${nomePagina}"]`).classList.add('active');
    
    if (nomePagina === 'map') {
        setTimeout(inicializarMapa, 100);
    }
}

// Event listeners para navegação
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = e.currentTarget.dataset.page;
        mostrarPagina(page);
        window.scrollTo(0, 0);
    });
});

// Renderizar cards
function renderizarLocais() {
    const grid = document.getElementById('locations-grid');
    const filtrados = locais.filter(loc => {
        const correspondeCategoria = categoriaAtual === 'all' || loc.categoria === categoriaAtual;
        const correspondeBusca = !buscaAtual ||
            loc.nome.toLowerCase().includes(buscaAtual.toLowerCase()) ||
            loc.descricao.toLowerCase().includes(buscaAtual.toLowerCase()) ||
            (loc.endereco && loc.endereco.toLowerCase().includes(buscaAtual.toLowerCase()));
        return correspondeCategoria && correspondeBusca;
    });
    
    document.getElementById('results-count').textContent = 
        `${filtrados.length} ${filtrados.length === 1 ? 'local encontrado' : 'locais encontrados'}`;
    
    if (filtrados.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 0;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Nenhum local encontrado</h3>
                <p style="color: var(--gray-600);">Tente ajustar seus filtros ou pesquisa</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filtrados.map(local => `
        <div class="location-card" onclick="mostrarDetalhesLocal('${local._id}')">
            ${local.imagem ? 
                `<img src="${local.imagem}" alt="${local.nome}" class="location-image">` :
                `<div class="location-image" style="display: flex; align-items: center; justify-content: center; font-size: 4rem;">🌿</div>`
            }
            <div class="location-content">
                <div class="location-header">
                    <span class="location-category">${rotulosCategoria[local.categoria]}</span>
                    ${local.avaliacao ? `<div class="location-rating">⭐ ${local.avaliacao.toFixed(1)}</div>` : ''}
                </div>
                <h3 class="location-title">${local.nome}</h3>
                <p class="location-description">${local.descricao}</p>
                ${local.endereco ? `
                    <div class="location-address">
                        <span>📍</span>
                        <span>${local.endereco}</span>
                    </div>
                ` : ''}
                ${local.caracteristicas && local.caracteristicas.length > 0 ? `
                    <div class="location-features">
                        ${local.caracteristicas.slice(0, 3).map(f => `<span class="feature-tag">${f}</span>`).join('')}
                        ${local.caracteristicas.length > 3 ? `<span class="feature-tag">+${local.caracteristicas.length - 3}</span>` : ''}
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Filtros de categoria
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        categoriaAtual = e.currentTarget.dataset.category;
        renderizarLocais();
    });
});

// Busca
document.getElementById('search-input').addEventListener('input', (e) => {
    buscaAtual = e.target.value;
    renderizarLocais();
});

// Mostrar detalhes do local
function mostrarDetalhesLocal(id) {
    const local = locais.find(loc => loc._id === id);
    if (!local) return;
    
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        ${local.imagem ? 
            `<img src="${local.imagem}" alt="${local.nome}" class="modal-image">` :
            `<div class="modal-image" style="display: flex; align-items: center; justify-content: center; font-size: 6rem;">🌿</div>`
        }
        <div class="modal-body">
            <div class="modal-badges">
                <span class="location-category">${rotulosCategoria[local.categoria]}</span>
                ${local.avaliacao ? `<div class="location-rating">⭐ ${local.avaliacao.toFixed(1)}</div>` : ''}
            </div>
            <h1 class="modal-title">${local.nome}</h1>
            ${local.endereco ? `
                <div class="modal-address">
                    <span>📍</span>
                    <span>${local.endereco}</span>
                </div>
            ` : ''}
            <p class="modal-description">${local.descricao}</p>
            
            <div class="info-grid">
                <div class="info-box">
                    <h4>Acessibilidade</h4>
                    <p>${rotulosAcessibilidade[local.acessibilidade]}</p>
                </div>
                ${local.caracteristicas && local.caracteristicas.length > 0 ? `
                    <div class="info-box">
                        <h4>Características</h4>
                        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem;">
                            ${local.caracteristicas.map(f => `<span class="feature-tag">${f}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <button class="btn btn-primary" onclick="window.open('https://www.google.com/maps/search/?api=1&query=${local.latitude},${local.longitude}', '_blank')" style="flex: 1;">
                    🧭 Como Chegar
                </button>
                <button class="btn btn-secondary" onclick="editarLocal('${local._id}')" style="flex: 1;">
                    ✏️ Editar
                </button>
                <button class="btn btn-danger" onclick="confirmarExclusao('${local._id}')" style="flex: 1;">
                    🗑️ Excluir
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Editar local
function editarLocal(id) {
    const local = locais.find(loc => loc._id === id);
    if (!local) return;
    
    localEmEdicao = local;
    fecharModal();
    
    // Preencher formulário com dados do local
    const form = document.getElementById('add-form');
    form.querySelector('[name="nome"]').value = local.nome;
    form.querySelector('[name="descricao"]').value = local.descricao;
    form.querySelector('[name="categoria"]').value = local.categoria;
    form.querySelector('[name="acessibilidade"]').value = local.acessibilidade;
    form.querySelector('[name="endereco"]').value = local.endereco || '';
    form.querySelector('[name="latitude"]').value = local.latitude;
    form.querySelector('[name="longitude"]').value = local.longitude;
    form.querySelector('[name="caracteristicas"]').value = local.caracteristicas ? local.caracteristicas.join(', ') : '';
    
    // Alterar título e botão do formulário
    document.querySelector('.add-header h1').textContent = 'Editar Local Ecológico';
    document.querySelector('.add-header p').textContent = 'Atualize as informações do local';
    document.querySelector('#add-form button[type="submit"]').textContent = 'Atualizar Local';
    
    mostrarPagina('add');
}

// Confirmar exclusão
function confirmarExclusao(id) {
    if (confirm('Tem certeza que deseja excluir este local? Esta ação não pode ser desfeita.')) {
        excluirLocal(id);
    }
}

// Excluir local
async function excluirLocal(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('✅ Local excluído com sucesso!');
            fecharModal();
            await carregarLocais();
        } else {
            alert('❌ Erro ao excluir local. Tente novamente.');
        }
    } catch (error) {
        console.error('Erro ao excluir local:', error);
        alert('❌ Erro ao excluir local. Verifique sua conexão.');
    }
}

// Fechar modal
function fecharModal() {
    document.getElementById('modal').classList.remove('active');
}

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') fecharModal();
});

// Adicionar ou atualizar local
document.getElementById('add-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    // Se estiver editando e não houver nova imagem, manter a imagem antiga
    if (localEmEdicao && !formData.get('imagem').size) {
        formData.delete('imagem');
        formData.append('imagemAntiga', localEmEdicao.imagem || '');
    }
    
    try {
        let response;
        if (localEmEdicao) {
            // Atualizar local existente
            response = await fetch(`${API_URL}/${localEmEdicao._id}`, {
                method: 'PUT',
                body: formData
            });
        } else {
            // Criar novo local
            response = await fetch(API_URL, {
                method: 'POST',
                body: formData
            });
        }
        
        if (response.ok) {
            alert(localEmEdicao ? '✅ Local atualizado com sucesso!' : '✅ Local adicionado com sucesso!');
            e.target.reset();
            localEmEdicao = null;
            
            // Restaurar título e botão do formulário
            document.querySelector('.add-header h1').textContent = 'Adicionar Local Ecológico';
            document.querySelector('.add-header p').textContent = 'Compartilhe um lugar especial com a comunidade';
            document.querySelector('#add-form button[type="submit"]').textContent = 'Adicionar Local';
            
            await carregarLocais();
            mostrarPagina('home');
        } else {
            alert('❌ Erro ao salvar local. Tente novamente.');
        }
    } catch (error) {
        console.error('Erro ao salvar local:', error);
        alert('❌ Erro ao salvar local. Verifique sua conexão.');
    }
});

// Cancelar edição
function cancelarEdicao() {
    localEmEdicao = null;
    document.getElementById('add-form').reset();
    document.querySelector('.add-header h1').textContent = 'Adicionar Local Ecológico';
    document.querySelector('.add-header p').textContent = 'Compartilhe um lugar especial com a comunidade';
    document.querySelector('#add-form button[type="submit"]').textContent = 'Adicionar Local';
    mostrarPagina('home');
}

// Inicializar mapa
function inicializarMapa() {
    if (map) {
        map.remove();
    }
    
    const locaisValidos = locais.filter(loc => loc.latitude && loc.longitude);
    
    if (locaisValidos.length === 0) return;
    
    const center = [locaisValidos[0].latitude, locaisValidos[0].longitude];
    map = L.map('map').setView(center, 11);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    locaisValidos.forEach(local => {
        const marker = L.marker([local.latitude, local.longitude]).addTo(map);
        marker.bindPopup(`
            <div style="min-width: 200px;">
                ${local.imagem ? `<img src="${local.imagem}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 8px; margin-bottom: 0.5rem;">` : ''}
                <h3 style="font-size: 1rem; font-weight: bold; margin-bottom: 0.5rem;">${local.nome}</h3>
                <p style="font-size: 0.875rem; color: #666; margin-bottom: 0.75rem;">${local.descricao.substring(0, 100)}...</p>
                <button onclick="mostrarDetalhesLocal('${local._id}'); fecharModal();" style="width: 100%; padding: 0.5rem; background: #10b981; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">
                    Ver Detalhes
                </button>
            </div>
        `);
    });
    
    document.getElementById('map-count').textContent = `${locaisValidos.length} locais marcados`;
}
