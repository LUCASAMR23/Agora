# Ágora — A arte de pensar por si

Uma experiência editorial de arte e filosofia, criada por Lucas Amorim, inspirada em **A Escola de Atenas**, de Rafael.

[Abrir o site](https://lucasamr23.github.io/Agora/)

![Ágora no desktop](docs/images/desktop.png)

## Experiência

- Abertura com reprodução da pintura em uma moldura com perspectiva CSS 3D e movimento discreto do cursor.
- Galeria ampliada com zoom e contextualização de Platão e Aristóteles.
- Três leituras introdutórias originais, filtros e progresso salvo.
- Perguntas para reflexão, caderno local e exportação em texto.
- Layout responsivo, navegação por teclado e preferência de movimento reduzido.

Não se trata de uma reconstrução tridimensional do afresco: a profundidade é um efeito de apresentação CSS. Os textos são introduções editoriais, não citações literais dos filósofos. Cada leitura oferece sua referência.

## Executar

Node.js 24 e npm:

```sh
npm ci
npm run dev
```

No PowerShell, use `npm.cmd` se `npm.ps1` estiver bloqueado. O terminal informa o endereço local.

```sh
npm run build
npm run preview
```

## Verificar

```sh
npx playwright install chromium
npm test
```

No Windows com Edge instalado:

```powershell
$env:PLAYWRIGHT_CHANNEL = 'msedge'
npm.cmd test
```

Testes cobrem imagens, galeria, zoom, leitura, progresso, reflexão persistida, exportação, exclusão, filtros, dados inválidos, menu mobile e retorno de foco.

## Privacidade e limites

Reflexões e progresso ficam no `localStorage` deste navegador, sem backend ou sincronização. Limpar os dados do site remove o caderno. A exportação em texto permite guardar uma cópia. Há limite de 50 reflexões, com até 3.000 caracteres cada. A interface não envia notas a serviços externos. Fontes são carregadas do Google Fonts, com alternativas locais.

## Arquitetura

| Arquivo | Responsabilidade |
| --- | --- |
| `src/App.tsx` | Navegação, diálogos, leituras e caderno |
| `src/Artwork.tsx` | Apresentação da pintura e perspectiva |
| `src/content.ts` | Textos, referências e validação dos dados locais |
| `src/styles.css` | Identidade visual, responsividade e acessibilidade |
| `e2e/agora.spec.ts` | Testes dos fluxos reais |

O workflow Quality verifica build e testes. O workflow Publish GitHub Pages publica `dist` em pushes para `main`. Para regenerar capturas, inicie o Vite na porta 4199 e execute `node scripts/capture.mjs`.

## Obra e fontes

A imagem de referência do usuário orientou a composição. O site utiliza reproduções da mesma obra, com enquadramentos diferentes, obtidas na Web Gallery of Art. Rafael morreu em 1520; a obra original está em domínio público.

- [Detalhe de Platão e Aristóteles — Web Gallery of Art](https://www.wga.hu/html/r/raphael/4stanze/1segnatu/1/athens1.html), arquivo `public/athens.jpg`.
- [Composição e arquitetura — Web Gallery of Art](https://www.wga.hu/html_m/r/raphael/4stanze/1segnatu/1/athens01.html), arquivo `public/school-of-athens.jpg`.
- [A Escola de Atenas — Museus Vaticanos](https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html).
- [Platão, A República, livro VII](https://classics.mit.edu/Plato/republic.8.vii.html), tradução inglesa de Benjamin Jowett.
- [Aristóteles, Ética a Nicômaco, livro II](https://classics.mit.edu/Aristotle/nicomachaen.2.ii.html), tradução inglesa de W. D. Ross.
