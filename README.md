# Estoque de insumos

Controle de estoque de insumos da Nuvi Sorveteria: quantidade atual, estoque mínimo, entrada e saída, alerta dos itens para repor e lista de compras para copiar no WhatsApp.

Site (GitHub Pages): https://rossifelipe60-ai.github.io/Estoque-Geral/

Versão no Claude (salva na nuvem, igual em todos os aparelhos): https://claude.ai/artifact/C6bnzxSSJWgQLSFcZwufxL

## Arquivos

- `index.html`: a tela, as regras e a lista inicial de 99 insumos (da nota Sorvfoods de 27/11/2026).

## Onde o estoque fica salvo

No banco online gratuito do Firebase (projeto `nuvi-estoque`, Realtime Database, `https://nuvi-estoque-default-rtdb.firebaseio.com`). O site e o link do Claude usam o mesmo banco, então mostram o mesmo estoque em qualquer computador ou celular, atualizado na hora.

- As regras do banco estão abertas (qualquer pessoa com o endereço consegue ler e editar). Não divulgue o endereço.
- Se o banco ficar fora do ar ou sem internet, a página cai para o salvamento no próprio navegador daquele aparelho.
- A primeira vez que o link do Claude abre com o banco vazio, ele copia para lá o estoque que estava salvo no Claude.
