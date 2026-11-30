# Soda — Landing page 3D de refrigerante diet

Site multipágina de uma marca **fictícia** de refrigerante zero açúcar, com lata 3D interativa, frutas que reagem ao cursor e troca de sabor animada.

## Páginas

| Página | Arquivo | Destaques |
| --- | --- | --- |
| Início | `index.html` | Lata 3D que segue o cursor, frutas com efeito de repulsão, troca de sabor (Diet Clássico ↔ Zero Limão) com giro e troca de textura |
| Ingredientes | `ingredientes.html` | Lista de ingredientes, tabela nutricional e números principais |
| Sabor | `sabor.html` | Duas latas 3D giráveis, perfil de sabor em barras e dicas de consumo |
| Eco | `eco.html` | Indicadores de sustentabilidade e ciclo de reciclagem da lata |
| Avaliações | `avaliacoes.html` | Média, distribuição de notas e filtro por sabor |
| Fale conosco | `contato.html` | Formulário com validação, canais de atendimento e FAQ |

## Tecnologias

- HTML, CSS e JavaScript puros (sem build)
- [`<model-viewer>`](https://modelviewer.dev/) para os modelos 3D (`.glb`)
- [GSAP](https://gsap.com/) para as animações da troca de sabor
- Fontes Google: Galada, Inter, Manrope

## Responsividade

- **Desktop:** layout em colunas, home em tela cheia sem rolagem
- **Tablet e celular (≤ 960px):** menu hambúrguer, home empilhada com rolagem, grids em uma ou duas colunas
- Respeita `prefers-reduced-motion`

## Estrutura

```
├── index.html
├── ingredientes.html
├── sabor.html
├── eco.html
├── avaliacoes.html
├── contato.html
├── vercel.json
└── assets
    ├── css/style.css
    └── js
        ├── config.js      # endereço base dos modelos e imagens
        ├── fetch-fix.js   # compatibilidade do model-viewer com previews em iframe
        ├── main.js        # menu, bolhas, parallax e animações compartilhadas
        └── home.js        # interações da página inicial
```

## Rodando localmente

Abra o `index.html` no navegador ou use uma extensão como o Live Server do VS Code.

## Deploy

Publicado na Vercel como site estático (`cleanUrls` ativado em `vercel.json`).

---

Projeto conceitual para portfólio. "Soda" é uma marca fictícia; avaliações e contatos são ilustrativos.
