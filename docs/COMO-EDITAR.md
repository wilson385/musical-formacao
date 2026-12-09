# Como editar o site

Guia rápido para manter o site da Musical Formação sem precisar mexer na estrutura toda.

## 1. Textos gerais

Abra o `index.html`. O conteúdo está organizado em seções comentadas pelo próprio texto:

| Seção | O que contém |
| --- | --- |
| `#inicio` (hero) | Título principal, frase de apoio e botões |
| `#escola` | Texto sobre a escola e os três pilares |
| `#cursos` | Título, introdução e os nove cards de curso |
| `#experiencia` | A experiência, pocket shows e acompanhamento |
| `#visite` | Contato, endereço, mapa e Instagram |

Ao editar, mantenha as tags (`<p>`, `<h2>`, `<strong>`) para não quebrar o layout.

## 2. Cursos

Cada curso é um bloco `<a class="curso">` dentro de `<ul class="cursos__grade">`. Para alterar:

- **Nome:** texto dentro de `<h3 class="curso__nome">`.
- **Descrição:** texto dentro de `<span class="curso__descricao">`.
- **Imagem:** troque o `src` em `<img class="...">` (veja a seção 4).
- **Link do WhatsApp:** no `href`, a parte após `text=` é a mensagem já pronta. Ao mudar a mensagem, codifique o texto para URL (ex.: espaço vira `%20`).

Para **adicionar** um curso, copie um bloco inteiro, ajuste o número (`curso__numero`), nome, descrição, imagem e link. Para **remover**, apague o bloco `<li>` inteiro.

## 3. Cores e identidade

No topo do `style.css` fica o bloco `:root` com as cores principais:

```css
--tinta: #0a0714;      /* fundo escuro */
--verde: #b8ff3f;      /* verde elétrico (destaques) */
--verde-escuro: #3f6b00;
--papel: #f4efe4;      /* fundo claro */
--texto: #1b1428;
```

Troque os valores para ajustar a paleta em todo o site de uma vez. Evite alterar as regras de layout sem necessidade.

## 4. Imagens

- **Originais** ficam em `assets/`.
- **Versões usadas pelo site** ficam em `assets/otimizadas/` (formato WebP, mais leve).

Para trocar uma imagem:

1. Coloque o arquivo novo em `assets/`.
2. Gere a versão WebP em `assets/otimizadas/` (pode usar o utilitário de conversão de sua preferência).
3. Atualize o `src` no HTML para apontar para a nova versão.
4. Ajuste `width` e `height` no `<img>` para as dimensões reais, evitando "pulos" no carregamento.

O logo é `assets/otimizadas/logo.webp` (fundo transparente, ideal para áreas escuras).

## 5. Links de contato

O WhatsApp aparece em vários botões com o número `5521959565247`. Se o número mudar, atualize **todos** os links `https://wa.me/5521959565247...`.

O Instagram é `https://www.instagram.com/musicalformacaoschool1/` e o endereço fica no contato e no rodapé.

## 6. Mapa

O mapa é um `iframe` do Google Maps dentro da seção `#visite`. Para atualizar a localização, gere um novo código de incorporação no Google Maps e substitua o `src` do `iframe`.

## 7. Testar antes de publicar

1. Abra o site em um servidor local (ex.: `python -m http.server 8123`).
2. Confira em celular e computador.
3. Verifique se todos os links de WhatsApp e Instagram abrem corretamente.
4. Confira se não apareceu rolagem horizontal (arraste para os lados).

## 8. Publicação

O site é estático e pode ser publicado em qualquer hospedagem (Vercel, Netlify, GitHub Pages etc.). **Não publique sem autorização.**

## Observações

- A fonte usa três famílias do Google Fonts; se remover alguma, ajuste o `font-family` correspondente no `style.css`.
- O Google Analytics está configurado com o ID `G-L1S8G50SMV` no `<head>` do `index.html`. Mantenha-o se quiser continuar medindo acessos.
- O arquivo `google7755c1e6778498d2.html` é a verificação do Google Search Console; não o remova.
