
/*
 * PH Art Design
 * Arquivo responsável pelas interações das páginas da loja,
 * pelos modais de artes e pelas telas de cadastro e login.
 */

// ============================================== //
// REFERÊNCIAS DOS ELEMENTOS HTML
// ============================================== //

// Modal de detalhes da arte.
const modalArte = document.getElementById("modal-arte");
const fecharArte = document.getElementById("fechar-arte");
const voltarLoja = document.getElementById("voltar-loja");
const tituloArte = document.getElementById("titulo-arte");
const precoArte = document.getElementById("preco-arte");
const descricaoArte = document.getElementById("descricao-arte");
const imagemArte = document.getElementById("imagem-arte-detalhe");
const adicionarCarrinho = document.getElementById("adicionar-carrinho");

// Modal de cadastro.
const modalCadastro = document.getElementById("modal-cadastro");
const abrirCadastro = document.getElementById("abrir-cadastro");
const formCadastro = document.getElementById("form-cadastro");
const irParaCadastro = document.getElementById("ir-para-cadastro");

// Modal de login.
const modalLogin = document.getElementById("modal-login");
const abrirLogin = document.getElementById("abrir-login");
const formLogin = document.getElementById("form-login");
const irParaLogin = document.getElementById("ir-para-login");

// ============================================== //
// DADOS DAS ARTES
// ============================================== //

let arteSelecionadaId = null;

const artes = {
    1: {
        nome: "Logo Mecânica",
        preco: "29,90",
        descricao: "Uma identidade visual para oficinas e serviços automotivos.",
        imagem: "logo-mecanica.png"
    },

    2: {
        nome: "Estampa Urbana",
        preco: "24,90",
        descricao: "Uma estampa com estilo urbano para projetos criativos.",
        imagem: "estampa-urbana.png"
    },

    3: {
        nome: "Logo Esportiva",
        preco: "34,90",
        descricao: "Uma identidade visual para equipes, times e projetos esportivos.",
        imagem: "logo-esportiva.png"
    },

    4: {
        nome: "Ilustração Criativa",
        preco: "19,90",
        descricao: "Uma ilustração digital para dar personalidade ao seu projeto.",
        imagem: "ilustracao-criativa.png"
    },

    5: {
        nome: "Pack de Banners",
        preco: "39,90",
        descricao: "Um pacote de banners digitais para divulgação.",
        imagem: "pack-banners.png"
    },

    6: {
        nome: "Logo Minimalista",
        preco: "29,90",
        descricao: "Uma identidade visual minimalista e versátil.",
        imagem: "logo-minimalista.png"
    },

    7: {
        nome: "Estampa Tropical",
        preco: "22,90",
        descricao: "Uma estampa inspirada em elementos tropicais.",
        imagem: "estampa-tropical.png"
    },

    8: {
        nome: "Banner Digital",
        preco: "17,90",
        descricao: "Um banner digital para divulgação de produtos e serviços.",
        imagem: "banner-digital.png"
    },

    9: {
        nome: "Logo Vintage",
        preco: "27,90",
        descricao: "Uma identidade visual com estilo clássico e retrô.",
        imagem: "logo-vintage.png"
    },

    10: {
        nome: "Pack Criativo",
        preco: "44,90",
        descricao: "Um pacote de artes digitais para diferentes necessidades.",
        imagem: "pack-criativo.png"
    }
};

// ============================================== //
// FUNÇÕES GERAIS DOS MODAIS
// ============================================== //

function abrirModal(modal) {
    if (!modal) return;

    modal.classList.add("aberta");
    modal.setAttribute("aria-hidden", "false");
}

function fecharModal(modal) {
    if (!modal) return;

    modal.classList.remove("aberta");
    modal.setAttribute("aria-hidden", "true");
}

// ============================================== //
// DETALHES DAS ARTES
// ============================================== //

function abrirDetalhes(id, caminhoImagem) {
    const arte = artes[id];

    if (!arte || !modalArte) return;

    arteSelecionadaId = Number(id);

    tituloArte.textContent = arte.nome;
    precoArte.textContent = `R$ ${arte.preco}`;
    descricaoArte.textContent = arte.descricao;

    // Aproveita o caminho da imagem do próprio card.
    imagemArte.src = caminhoImagem;
    imagemArte.alt = arte.nome;

    abrirModal(modalArte);

    if (fecharArte) {
        fecharArte.focus();
    }
}

function fecharDetalhes() {
    fecharModal(modalArte);
}

// ============================================== //
// CLIQUES NOS CARDS DE PRODUTOS
// ============================================== //

document.addEventListener("click", function (evento) {
    const card = evento.target.closest(".card-arte");

    if (!card || !modalArte) return;

    evento.preventDefault();

    const endereco = new URL(card.href);
    const id = endereco.searchParams.get("id");

    const imagemCard = card.querySelector("img");

    if (!imagemCard) return;

    abrirDetalhes(id, imagemCard.src);
});


// ============================================== //
// FECHAR MODAL DE DETALHES
// ============================================== //

if (fecharArte) {
    fecharArte.addEventListener("click", fecharDetalhes);
}

if (voltarLoja) {
    voltarLoja.addEventListener("click", function (evento) {
        evento.preventDefault();
        fecharDetalhes();
    });
}

if (modalArte) {
    modalArte.addEventListener("click", function (evento) {
        if (evento.target === modalArte) {
            fecharDetalhes();
        }
    });
}

// Fecha a sobreposição com a tecla ESC.
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        fecharDetalhes();
        fecharModal(modalCadastro);
        fecharModal(modalLogin);
    }
});

// ============================================== //
// ADICIONAR ARTE AO CARRINHO
// ============================================== //

if (adicionarCarrinho) {
    adicionarCarrinho.addEventListener("click", function () {
        const arte = artes[arteSelecionadaId];

        if (!arte) return;

        const carrinho = JSON.parse(
            localStorage.getItem("carrinho")
        ) || [];

        const arteJaAdicionada = carrinho.some(function (produto) {
            return produto.id === Number(arteSelecionadaId);
        });

        if (arteJaAdicionada) {
            alert("Esta arte já está no seu carrinho!");
            return;
        }

        const preco = Number(arte.preco.replace(",", "."));

        const produto = {
            id: Number(arteSelecionadaId),
            nome: arte.nome,
            preco: preco,
            imagem: `../public/imagens/${arte.imagem}`
        };

        carrinho.push(produto);

        localStorage.setItem("carrinho", JSON.stringify(carrinho));

        alert("Arte adicionada ao carrinho!");

        fecharDetalhes();
    });
}

// ============================================== //
// CADASTRO E LOGIN
// ============================================== //

// Abre o modal de cadastro.
if (abrirCadastro) {
    abrirCadastro.addEventListener("click", function (evento) {
        evento.preventDefault();

        fecharModal(modalLogin);
        abrirModal(modalCadastro);
    });
}

// Abre o modal de login.
if (abrirLogin) {
    abrirLogin.addEventListener("click", function (evento) {
        evento.preventDefault();

        fecharModal(modalCadastro);
        abrirModal(modalLogin);
    });
}

// Alterna do cadastro para o login.
if (irParaLogin) {
    irParaLogin.addEventListener("click", function (evento) {
        evento.preventDefault();

        fecharModal(modalCadastro);
        abrirModal(modalLogin);
    });
}

// Alterna do login para o cadastro.
if (irParaCadastro) {
    irParaCadastro.addEventListener("click", function (evento) {
        evento.preventDefault();

        fecharModal(modalLogin);
        abrirModal(modalCadastro);
    });
}

// ============================================== //
// ENVIO DOS FORMULÁRIOS
// ============================================== //

if (formCadastro) {
    formCadastro.addEventListener("submit", function (evento) {
        evento.preventDefault();

        alert("O cadastro será implementado nas próximas etapas.");
    });
}

if (formLogin) {
    formLogin.addEventListener("submit", function (evento) {
        evento.preventDefault();

        alert("O login será implementado nas próximas etapas.");
    });
}


// ============================================== //
// PÁGINA DE CATEGORIAS
// ============================================== //

// Distribuição provisória das artes por categoria.

const categorias = {
    logos: {
        nome: "Logos",
        artes: [1, 3]
    },

    ilustracoes: {
        nome: "Ilustrações",
        artes: [4]
    },

    logotipos: {
        nome: "Logotipos",
        artes: [6, 9]
    },

    estampas: {
        nome: "Estampas",
        artes: [2, 7]
    },

    pacotes: {
        nome: "Pacotes",
        artes: [5, 10]
    },

    banners: {
        nome: "Banners",
        artes: [8]
    }
};

// Identifica os elementos da página de categorias.

const tituloCategoria = document.getElementById("titulo-categoria");
const produtosCategoria = document.getElementById("produtos-categoria");

// Verifica se estamos na página de categorias.

if (tituloCategoria && produtosCategoria) {

    // Recupera a categoria informada na URL.

    const parametros = new URLSearchParams(window.location.search);
    const categoriaSelecionada = parametros.get("categoria");

    const categoria = categorias[categoriaSelecionada];

    // Verifica se a categoria existe.

    if (!categoria) {

        tituloCategoria.textContent = "Categoria não encontrada";

        produtosCategoria.innerHTML = `
            <p>Não encontramos essa categoria.</p>
        `;

    } else {

        // Atualiza o título da página.

        tituloCategoria.textContent = categoria.nome;

        // Percorre as artes pertencentes à categoria.

        categoria.artes.forEach(function (id) {

            const arte = artes[id];

            if (!arte) return;

            // Cria o card do produto.

            const card = document.createElement("a");

            card.href = `categoria.html?id=${id}`;
            card.classList.add("card-arte");

            card.innerHTML = `
                <div class="imagem-arte">
                    <img
                        src="../public/imagens/${arte.imagem}"
                        alt="${arte.nome}"
                    >
                </div>

                <h3>${arte.nome}</h3>

                <p>R$ ${arte.preco}</p>
            `;

            // Adiciona o card à grade.

            produtosCategoria.appendChild(card);

        });

    }

}
