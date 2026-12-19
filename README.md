# Estoque de insumos

Controle de estoque de insumos da Nuvi Sorveteria: quantidade atual, estoque mínimo, entrada e saída, alerta dos itens para repor e lista de compras para copiar no WhatsApp.

Site (GitHub Pages): https://rossifelipe60-ai.github.io/Estoque-Geral/

Atalho no Claude (só abre o site): https://claude.ai/artifact/C6bnzxSSJWgQLSFcZwufxL

## Arquivos

- `index.html`: a tela, as regras e a lista inicial de 99 insumos (da nota Sorvfoods de 27/11/2026).

## Onde o estoque fica salvo

No banco online gratuito do Firebase (projeto `nuvi-estoque`, Realtime Database, `https://nuvi-estoque-default-rtdb.firebaseio.com`). O site usa esse banco, então mostra o mesmo estoque em qualquer computador ou celular, atualizado na hora.

- As regras do banco estão abertas (qualquer pessoa com o endereço consegue ler e editar). Não divulgue o endereço.
- Se o banco ficar fora do ar ou sem internet, a página cai para o salvamento no próprio navegador daquele aparelho.

## Estoque Fábrica (`/fabrica/`)

Controle de picolés e potes da fábrica com leitor de código de barras: https://rossifelipe60-ai.github.io/Estoque-Geral/fabrica/

- `fabrica/index.html` e `fabrica/produtos.js` (catálogo e códigos de barras).
- Dados no mesmo Firebase, em `/fabrica/estoque` (1 documento por produto). Cada gravação usa ETag, então dois aparelhos não apagam a contagem um do outro.
- `fabrica/backup-estoque-fabrica-2026-12-19.json`: saldos copiados do artefato do Claude (30 produtos, 2.055 unidades).
