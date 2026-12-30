# Landing pages

Cada landing page fica em sua própria pasta. As ferramentas de teste são compartilhadas na raiz do repositório.

## Testes com Playwright

É necessário ter Node.js e Google Chrome instalados. Na raiz do repositório, execute:

```sh
npm install
npm test
```

Os testes rodam em tamanhos de tela de computador e celular. O teste da BRISA verifica as imagens e a abertura dos cartões de sabores, e salva capturas da seção em `.artifacts/playwright/test-results/` para inspeção visual. O relatório pode ser aberto com `npm run test:report`.

Para novas páginas, crie testes em `tests/` e reutilize a configuração da raiz. As capturas auxiliam a revisão humana; o teste de caminho de imagem não garante que o conteúdo da imagem esteja visualmente correto.
