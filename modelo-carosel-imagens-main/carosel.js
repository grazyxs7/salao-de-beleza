<script>
// =======================
// 🎞️ CARROSSEL
// =======================

let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    if (slides.length === 0) return;

    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    for (i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    slides[slideIndex - 1].style.display = "block";

    if (dots.length > 0) {
        dots[slideIndex - 1].classList.add("active");
    }
}

// auto slide
setInterval(() => {
    slideIndex++;
    showSlides(slideIndex);
}, 5000);


// =======================
// 🛒 CARRINHO
// =======================

let carrinho = [];
let total = 0;

function addCarrinho(nome, preco) {

    let item = carrinho.find(i => i.nome === nome);

    if (item) {
        item.qtd += 1;
    } else {
        carrinho.push({ nome, preco, qtd: 1 });
    }

    total += preco;
    atualizarCarrinho();
}

function atualizarCarrinho() {
    let lista = document.getElementById("listaCarrinho");
    if (!lista) return;

    lista.innerHTML = "";

    carrinho.forEach((item, index) => {
        lista.innerHTML += `
            <li>
                ${item.nome} x${item.qtd} - R$ ${(item.preco * item.qtd).toFixed(2)}
                <button onclick="remover(${index})">❌</button>
            </li>
        `;
    });

    let totalEl = document.getElementById("total");
    if (totalEl) {
        totalEl.innerText = total.toFixed(2);
    }
}

function remover(index) {
    total -= carrinho[index].preco * carrinho[index].qtd;
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function finalizar() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio 🍔");
        return;
    }

    alert("Pedido enviado! 🍔 Total: R$ " + total.toFixed(2));

    carrinho = [];
    total = 0;
    atualizarCarrinho();
}
</script>