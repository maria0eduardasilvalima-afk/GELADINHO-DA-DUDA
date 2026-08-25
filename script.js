/*
====================================================
GELADINHO DA DUDA
JavaScript principal
====================================================
*/

/*
====================================================
CONFIGURAÇÃO DO WHATSAPP
====================================================
*/

const WHATSAPP_NUMERO = "5500000000000";


/*
====================================================
PRODUTOS PADRÃO
====================================================
*/

const produtosPadrao = [

    {
        id: 1,
        nome: "Morango Cremoso",
        categoria: "frutas",
        preco: 7.00,
        emoji: "🍓",
        foto: "",
        descricao:
            "Geladinho cremoso de morango, refrescante e delicioso."
    },

    {
        id: 2,
        nome: "Maracujá Cremoso",
        categoria: "frutas",
        preco: 7.00,
        emoji: "🥭",
        foto: "",
        descricao:
            "O equilíbrio perfeito entre o azedinho do maracujá e a cremosidade."
    },

    {
        id: 3,
        nome: "Chocolate",
        categoria: "chocolate",
        preco: 8.00,
        emoji: "🍫",
        foto: "",
        descricao:
            "Chocolate cremoso para quem ama um sabor intenso."
    },

    {
        id: 4,
        nome: "Ninho com Nutella",
        categoria: "especiais",
        preco: 10.00,
        emoji: "🥛",
        foto: "",
        descricao:
            "Uma combinação irresistível de leite Ninho e Nutella."
    },

    {
        id: 5,
        nome: "Brigadeiro",
        categoria: "chocolate",
        preco: 9.00,
        emoji: "🍫",
        foto: "",
        descricao:
            "Cremoso, chocolatudo e cheio de sabor."
    },

    {
        id: 6,
        nome: "Paçoca",
        categoria: "especiais",
        preco: 8.00,
        emoji: "🥜",
        foto: "",
        descricao:
            "Geladinho cremoso com aquele sabor delicioso de paçoca."
    },

    {
        id: 7,
        nome: "Coco Cremoso",
        categoria: "frutas",
        preco: 7.00,
        emoji: "🥥",
        foto: "",
        descricao:
            "Coco cremoso e refrescante para deixar seu dia mais gostoso."
    },

    {
        id: 8,
        nome: "Oreo",
        categoria: "especiais",
        preco: 9.00,
        emoji: "🍪",
        foto: "",
        descricao:
            "Cremoso e crocante na medida certa."
    }

];


/*
====================================================
CARREGAR PRODUTOS
====================================================
*/

let produtos =
    JSON.parse(
        localStorage.getItem("geladinhoProdutos")
    ) || produtosPadrao;


/*
====================================================
CATEGORIA ATUAL
====================================================
*/

let categoriaAtual = "todos";


/*
====================================================
FORMATAR PREÇO
====================================================
*/

function formatarPreco(valor) {

    return Number(valor).toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


/*
====================================================
RENDERIZAR PRODUTOS DA LOJA
====================================================
*/

function renderProdutos() {

    const grid =
        document.getElementById("productsGrid");

    if (!grid) return;


    const campoBusca =
        document.getElementById("searchInput");


    const busca =
        campoBusca
            ? campoBusca.value
                .toLowerCase()
                .trim()
            : "";


    let produtosFiltrados =
        produtos.filter(produto => {

            const correspondeCategoria =
                categoriaAtual === "todos" ||
                produto.categoria === categoriaAtual;


            const correspondeBusca =
                produto.nome
                    .toLowerCase()
                    .includes(busca);


            return (
                correspondeCategoria &&
                correspondeBusca
            );

        });


    if (produtosFiltrados.length === 0) {

        grid.innerHTML = `

            <div class="empty-products">

                <h3>
                    😢 Nenhum sabor encontrado
                </h3>

                <p>
                    Tente pesquisar por outro sabor.
                </p>

            </div>

        `;

        return;
    }


    grid.innerHTML =
        produtosFiltrados
            .map(produto => `

                <article class="product-card">

                    <div class="product-image">

                        <span class="product-flavor">
                            GELADINHO GOURMET
                        </span>


                        ${
                            produto.foto

                            ?

                            `<img
                                src="${produto.foto}"
                                alt="${produto.nome}"
                                style="
                                    width:100%;
                                    height:100%;
                                    object-fit:cover;
                                "
                            >`

                            :

                            `<span style="font-size:120px;">
                                ${produto.emoji || "🍦"}
                            </span>`
                        }

                    </div>


                    <div class="product-info">

                        <h3>
                            ${produto.nome}
                        </h3>


                        <p class="product-description">
                            ${produto.descricao}
                        </p>


                        <div class="product-bottom">

                            <div class="price">

                                <small>
                                    A partir de
                                </small>

                                ${formatarPreco(
                                    produto.preco
                                )}

                            </div>


                            <button
                                class="product-button"
                                onclick="
                                    pedirProduto(
                                        ${produto.id}
                                    )
                                "
                                title="Pedir pelo WhatsApp"
                            >
                                💬
                            </button>

                        </div>

                    </div>

                </article>

            `)
            .join("");

}


/*
====================================================
FILTRAR CATEGORIA
====================================================
*/

function filtrarCategoria(
    categoria,
    botao
) {

    categoriaAtual = categoria;


    document
        .querySelectorAll(".category")
        .forEach(item => {

            item.classList.remove("active");

        });


    if (botao) {

        botao.classList.add("active");

    }


    renderProdutos();

}


/*
====================================================
PEDIR PRODUTO
====================================================
*/

function pedirProduto(id) {

    const produto =
        produtos.find(
            item => item.id === id
        );


    if (!produto) return;


    const mensagem =
        `Olá, Duda! 🍦💕 ` +
        `Tenho interesse no Geladinho ` +
        `Gourmet de ${produto.nome}. ` +
        `Ele está ${formatarPreco(
            produto.preco
        )}. ` +
        `Gostaria de saber a disponibilidade!`;


    abrirWhatsApp(mensagem);

}


/*
====================================================
WHATSAPP
====================================================
*/

function abrirWhatsApp(mensagem) {

    const numero =
        WHATSAPP_NUMERO.replace(
            /\D/g,
            ""
        );


    if (
        numero === "5500000000000" ||
        numero.length < 12
    ) {

        mostrarToast(
            "Configure o número do WhatsApp no script.js."
        );

        return;
    }


    const url =
        `https://wa.me/${numero}` +
        `?text=${encodeURIComponent(
            mensagem
        )}`;


    window.open(
        url,
        "_blank"
    );

}


/*
====================================================
BOTÃO PRINCIPAL DO WHATSAPP
====================================================
*/

function configurarWhatsApp() {

    const botao =
        document.getElementById(
            "whatsappMain"
        );


    if (!botao) return;


    botao.addEventListener(
        "click",
        function(event) {

            event.preventDefault();


            const mensagem =
                "Olá, Duda! 🍦💕 " +
                "Vi o site do Geladinho da Duda " +
                "e gostaria de fazer um pedido!";


            abrirWhatsApp(mensagem);

        }
    );

}


/*
====================================================
MENU MOBILE
====================================================
*/

function toggleMenu() {

    const nav =
        document.getElementById(
            "mainNav"
        );


    if (!nav) return;


    nav.classList.toggle("open");

}


/*
====================================================
TOAST
====================================================
*/

function mostrarToast(mensagem) {

    const existente =
        document.querySelector(
            ".toast"
        );


    if (existente) {
        existente.remove();
    }


    const toast =
        document.createElement("div");


    toast.className = "toast";


    toast.textContent =
        mensagem;


    document.body.appendChild(
        toast
    );


    setTimeout(
        () => {

            toast.remove();

        },
        4000
    );

}


/*
====================================================
INICIALIZAÇÃO
====================================================
*/

document.addEventListener(
    "DOMContentLoaded",
    function() {

        renderProdutos();

        configurarWhatsApp();


        document
            .querySelectorAll(
                "#mainNav a"
            )
            .forEach(link => {

                link.addEventListener(
                    "click",
                    function() {

                        const nav =
                            document.getElementById(
                                "mainNav"
                            );

                        if (nav) {
                            nav.classList.remove(
                                "open"
                            );
                        }

                    }
                );

            });

    }
);