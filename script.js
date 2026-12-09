/* =========================================================
   Musical Formação — interações da página
   Menu mobile acessível, cabeçalho no scroll, scrollspy,
   revelação de blocos e ano dinâmico no rodapé.
   ========================================================= */

(function () {
    "use strict";

    var cabecalho = document.querySelector(".cabecalho");
    var navegacao = document.getElementById("navegacao");
    var menuBotao = document.querySelector(".menu-botao");
    var menuAberto = false;
    var primeiroLink = navegacao ? navegacao.querySelector("a") : null;
    var linksNavegacao = Array.prototype.slice.call(
        document.querySelectorAll('.navegacao a[href^="#"]')
    );
    var linksMenu = Array.prototype.slice.call(navegacao ? navegacao.querySelectorAll("a") : []);

    /* ---------- Cabeçalho ao rolar ---------- */

    function atualizarCabecalho() {
        if (!cabecalho) {
            return;
        }
        cabecalho.classList.toggle("rolado", window.scrollY > 24);
    }

    atualizarCabecalho();
    window.addEventListener("scroll", atualizarCabecalho, { passive: true });

    /* ---------- Menu mobile ---------- */

    function abrirMenu() {
        if (!navegacao || !menuBotao) {
            return;
        }
        menuAberto = true;
        navegacao.classList.add("aberta");
        document.body.classList.add("menu-aberto");
        menuBotao.setAttribute("aria-expanded", "true");
        menuBotao.setAttribute("aria-label", "Fechar menu");
        if (primeiroLink) {
            window.setTimeout(function () {
                if (menuAberto) {
                    primeiroLink.focus();
                }
            }, 180);
        }
    }

    function fecharMenu(devolverFoco) {
        if (!navegacao || !menuBotao) {
            return;
        }
        menuAberto = false;
        navegacao.classList.remove("aberta");
        document.body.classList.remove("menu-aberto");
        menuBotao.setAttribute("aria-expanded", "false");
        menuBotao.setAttribute("aria-label", "Abrir menu");
        if (devolverFoco) {
            menuBotao.focus();
        }
    }

    if (menuBotao && navegacao) {
        menuBotao.addEventListener("click", function () {
            if (menuAberto) {
                fecharMenu(true);
            } else {
                abrirMenu();
            }
        });

        linksMenu.forEach(function (link) {
            link.addEventListener("click", function () {
                if (menuAberto) {
                    fecharMenu(false);
                }
            });
        });

        navegacao.addEventListener("click", function (evento) {
            if (evento.target === navegacao) {
                fecharMenu(true);
            }
        });

        navegacao.addEventListener("keydown", function (evento) {
            if (!menuAberto || evento.key !== "Tab") {
                return;
            }
            var focaveis = Array.prototype.slice
                .call(navegacao.querySelectorAll("a, button"))
                .filter(function (elemento) {
                    return elemento.offsetParent !== null;
                });
            var primeiro = focaveis[0];
            var ultimo = focaveis[focaveis.length - 1];
            if (!primeiro || !ultimo) {
                return;
            }
            if (evento.shiftKey && document.activeElement === primeiro) {
                evento.preventDefault();
                ultimo.focus();
            } else if (!evento.shiftKey && document.activeElement === ultimo) {
                evento.preventDefault();
                primeiro.focus();
            }
        });
    }

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && menuAberto) {
            fecharMenu(true);
        }
    });

    window.addEventListener("resize", function () {
        if (menuAberto && window.innerWidth > 900) {
            fecharMenu(false);
        }
    });

    /* ---------- Scrollspy ---------- */

    var secoes = Array.prototype.slice.call(
        document.querySelectorAll("main section[id]")
    );

    if ("IntersectionObserver" in window && secoes.length) {
        var porId = {};
        linksNavegacao.forEach(function (link) {
            porId[link.getAttribute("href").slice(1)] = link;
        });

        var observadorSecoes = new IntersectionObserver(
            function (entradas) {
                entradas.forEach(function (entrada) {
                    if (!entrada.isIntersecting) {
                        return;
                    }
                    linksNavegacao.forEach(function (link) {
                        link.classList.remove("ativo");
                    });
                    var linkAtivo = porId[entrada.target.id];
                    if (linkAtivo) {
                        linkAtivo.classList.add("ativo");
                    }
                });
            },
            { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
        );

        secoes.forEach(function (secao) {
            observadorSecoes.observe(secao);
        });
    }

    /* ---------- Revelação de blocos ---------- */

    var blocos = Array.prototype.slice.call(document.querySelectorAll("[data-revelar]"));
    var reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if ("IntersectionObserver" in window && !reduzirMovimento) {
        var observadorBlocos = new IntersectionObserver(
            function (entradas, observador) {
                entradas.forEach(function (entrada) {
                    if (!entrada.isIntersecting) {
                        return;
                    }
                    entrada.target.classList.add("visivel");
                    observador.unobserve(entrada.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        );

        blocos.forEach(function (bloco) {
            observadorBlocos.observe(bloco);
        });
    } else {
        blocos.forEach(function (bloco) {
            bloco.classList.add("visivel");
        });
    }

    /* ---------- Ano no rodapé ---------- */

    var ano = document.getElementById("ano-atual");
    if (ano) {
        ano.textContent = String(new Date().getFullYear());
    }
})();
