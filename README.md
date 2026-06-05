# Mapa de Empresas Juniores SP

Primeira versao de um mapa interativo de Empresas Juniores do estado de Sao Paulo, usando Next.js App Router, TypeScript, TailwindCSS, Leaflet, React Leaflet e dados vindos de uma planilha Google publicada como CSV.

## Arquitetura proposta

- `app/page.tsx`: server component que busca os dados das EJs.
- `src/components/map/MapPageLoader.tsx`: client component que carrega o mapa com `dynamic(..., { ssr: false })`, evitando SSR do Leaflet.
- `src/components/map/MapPage.tsx`: estado principal da tela, busca, cidade selecionada e EJ selecionada.
- `src/components/map/EjMap.tsx`: mapa Leaflet, marcadores por cidade, marcadores de EJs por coordenada e ajuste automatico de zoom.
- `src/components/map/NucleoBauruLayer.tsx`: camada GeoJSON com fronteiras municipais do recorte do Nucleo Bauru.
- `src/components/map/SearchBar.tsx`: busca por cidade, universidade, curso ou nome.
- `src/components/map/ResultsPanel.tsx`: painel lateral no desktop e inferior no mobile para listar EJs sem poluir o mapa.
- `src/components/map/EjDetailsCard.tsx`: card grande com detalhes e links.
- `src/lib/ejs.ts`: filtro, agrupamento por cidade e bounds dos resultados.
- `src/lib/sheets.ts`: busca CSV da planilha e fallback para mocks.
- `src/data/mock-ejs.ts`: dados ficticios para rodar sem planilha.
- `src/data/nucleo-bauru.ts`: regioes intermediarias usadas para filtrar os municipios do recorte do Nucleo Bauru.
- `app/api/nucleo-bauru-boundaries/route.ts`: rota que busca a malha municipal do IBGE e devolve somente os municipios do recorte.

## Instalacao

```bash
pnpm install
```

Dependencias principais:

```bash
pnpm add leaflet react-leaflet lucide-react
pnpm add -D @types/leaflet
```

## Estrutura de pastas

```txt
app/
  globals.css
  layout.tsx
  page.tsx
public/
  logos/
    placeholder.svg
src/
  components/
    map/
      CityMarker.tsx
      EjDetailsCard.tsx
      EjMap.tsx
      EjMiniCard.tsx
      MapPage.tsx
      MapPageLoader.tsx
      NucleoBauruLayer.tsx
      ResultsPanel.tsx
      SearchBar.tsx
  data/
    mock-ejs.ts
    nucleo-bauru.ts
  lib/
    csv.ts
    ejs.ts
    sheets.ts
    text.ts
  types/
    ej.ts
```

## Como criar a planilha

1. Crie uma Google Planilha.
2. Crie uma aba chamada `ejs`.
3. Na primeira linha, adicione exatamente estas colunas:

```txt
id,nome,cidade,estado,universidade,curso,descricao,instagram_url,site_url,logo_url,latitude,longitude,ativa
```

4. Preencha uma linha por Empresa Junior.
5. Use `ativa` como `true` para exibir e `false` para ocultar.
6. Use coordenadas da cidade ou da universidade em `latitude` e `longitude`.

Exemplo ficticio:

```csv
id,nome,cidade,estado,universidade,curso,descricao,instagram_url,site_url,logo_url,latitude,longitude,ativa
ej-usp-consultoria,Poli Consulting,Sao Paulo,SP,Universidade de Sao Paulo,Engenharia,Consultoria em engenharia e gestao,https://www.instagram.com/,https://example.com,https://example.com/logo.png,-23.5614,-46.7308,true
ej-unicamp-tech,Unicamp Tech Jr.,Campinas,SP,Universidade Estadual de Campinas,Ciencia da Computacao,Software e dados,https://www.instagram.com/,https://example.com,https://example.com/logo.png,-22.8172,-47.0696,true
ej-unesp-agro,Agro Jr Botucatu,Botucatu,SP,Universidade Estadual Paulista,Agronomia,Solucoes para o agronegocio,https://www.instagram.com/,,https://example.com/logo.png,-22.8858,-48.445,true
```

## Publicar como CSV

Opcao simples:

1. Na planilha, clique em `Arquivo > Compartilhar > Publicar na Web`.
2. Escolha a aba `ejs`.
3. Escolha o formato `Valores separados por virgula (.csv)`.
4. Clique em publicar.
5. Copie a URL gerada.

Crie `.env.local`:

```bash
EJS_SHEET_CSV_URL="https://docs.google.com/spreadsheets/d/e/.../pub?gid=0&single=true&output=csv"
```

Se essa variavel nao existir, o app usa os mocks de `src/data/mock-ejs.ts`.

Tambem funciona com `NEXT_PUBLIC_EJS_SHEET_CSV_URL`, mas `EJS_SHEET_CSV_URL` e preferivel porque a busca roda no servidor. Depois de criar ou alterar `.env.local`, reinicie o `pnpm dev`.

### Limitacoes do CSV publico

- A planilha fica publicamente legivel por quem tiver a URL.
- Nao ha autenticacao nem permissao por usuario.
- Atualizacoes podem demorar alguns minutos por cache.
- O app nao escreve na planilha, apenas le.
- Dados sensiveis nao devem entrar nessa planilha.

## Alternativa com Google Sheets API

Para dados privados, use uma service account:

1. Crie um projeto no Google Cloud.
2. Ative a Google Sheets API.
3. Crie uma service account.
4. Gere uma chave JSON.
5. Compartilhe a planilha com o e-mail da service account.
6. No Next.js, leia as credenciais por variaveis de ambiente da Vercel.
7. Busque os dados em um server component ou route handler.

Essa abordagem e melhor para dados privados e controle de acesso, mas adiciona credenciais, configuracao de Google Cloud e mais pontos de manutencao. Por isso a versao implementada usa CSV publico.

## Logos

A implementacao funciona com `logo_url`.

Opcoes simples:

- URL publica de imagem: cole uma URL HTTPS em `logo_url`.
- Arquivos no projeto: coloque imagens em `public/logos` e use caminhos como `/logos/minha-ej.png`.
- Google Drive: deixe o arquivo publico para "qualquer pessoa com o link" e converta o link para um formato direto de visualizacao, por exemplo:

```txt
https://drive.google.com/uc?export=view&id=ID_DO_ARQUIVO
```

Para uma primeira versao, a opcao mais estavel costuma ser hospedar em `public/logos` quando as logos mudam pouco, ou usar URLs publicas de um CMS/Drive quando pessoas nao tecnicas precisarem atualizar sem mexer no codigo.

## Como rodar localmente

```bash
pnpm dev
```

Abra:

```txt
http://localhost:3000
```

Teste:

- Ao carregar, o mapa aparece centralizado no estado de Sao Paulo.
- A area do Nucleo Bauru aparece destacada de forma sutil usando as fronteiras municipais do IBGE.
- Cada cidade com EJ aparece com um marcador numerico.
- Clique em uma cidade para dar zoom, abrir o painel com todas as EJs da cidade e mostrar cada EJ na latitude/longitude cadastrada.
- Busque por cidade, universidade, curso ou nome.
- Se as EJs encontradas estiverem muito proximas, elas aparecem agrupadas em um marcador quadrado com contador.
- Clique em uma EJ no painel para abrir o card completo.
- Clique em uma logo quadrada no mapa para abrir o card completo da EJ.
- Busque algo sem correspondencia para ver a mensagem amigavel.

## Deploy na Vercel

1. Suba o projeto para um repositorio Git.
2. Importe o repositorio na Vercel.
3. Configure `NEXT_PUBLIC_EJS_SHEET_CSV_URL` em `Project Settings > Environment Variables`.
4. Rode o build normalmente.

Cuidados:

- Como o CSV e lido no servidor, a URL precisa estar disponivel durante o build/runtime.
- O fetch usa `revalidate: 300`, entao os dados podem ficar em cache por ate 5 minutos.
- Se usar imagens externas em `<img>`, nao precisa configurar `next/image`.
- Se trocar para `next/image`, configure os dominios remotos no `next.config.ts`.

## O que cada parte faz

- `normalizeText`: remove acentos, coloca em minusculas e permite busca case-insensitive.
- `filterEjs`: pesquisa em `cidade`, `universidade`, `curso` e `nome`.
- `groupEjsByCity`: agrupa EJs para mostrar um marcador por cidade com contador.
- `groupNearbyEjs`: agrupa EJs que estejam muito proximas para nao poluir o mapa.
- `getResultBounds`: calcula a area que o mapa deve enquadrar quando ha resultados.
- `getEjs`: busca o CSV publicado; se falhar, usa mocks.
- `EjMap`: renderiza mapa, tiles OpenStreetMap e marcadores.
- `ResultsPanel`: lista as EJs encontradas sem jogar todas as logos no mapa.
- `EjDetailsCard`: mostra logo, nome, universidade, curso, cidade, descricao e links.

## Area do Nucleo Bauru

A camada sutil do Nucleo Bauru usa a malha municipal do IBGE e filtra municipios das regioes intermediarias de Bauru, Marilia, Aracatuba e Presidente Prudente. Isso destaca tambem cidades do Oeste Paulista que fazem parte do recorte regional, mesmo quando ainda nao ha EJ cadastrada nelas.

Fontes:

- https://servicodados.ibge.gov.br/api/docs/malhas?versao=3
- https://servicodados.ibge.gov.br/api/docs/localidades
- https://www2.bauru.sp.gov.br/materia.aspx?n=38773

Essa camada e informativa e depende do recorte configurado em `src/data/nucleo-bauru.ts`. Se o nucleo divulgar uma lista oficial diferente, atualize as regioes ou substitua por uma lista fechada de codigos IBGE.
