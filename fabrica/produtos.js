// Catálogo copiado da planilha "Cadastro de Produtos NUVI - Ex Sistemas" (09/12/2026).
// Cada linha: [nome, [códigos de barras], código interno, unidades por bipe]
// Zeros à esquerda não importam: o leitor pode mandar 12 ou 13 dígitos.
const CATALOGO = [
  // Embalagem genérica de leite: o mesmo código serve para vários sabores, e o site pergunta qual é.
  // Para um sabor novo, copie uma linha e troque só o nome.
  { grupo: "Genérico de Leite (por sabor)", cor: "#9c1c52", itens: [
    ["Picolé Leite Uva", ["035399540707"], "78621"],
    ["Picolé Leite Abacaxi Suíço", ["035399540707"], "78621"],
    ["Picolé Leite 4 Leites", ["035399540707"], "78621"],
    ["Picolé Leite Chocolate Branco", ["035399540707"], "78621"],
    ["Picolé Leite Limão Galego", ["035399540707"], "78621"],
    ["Picolé Leite Cupuaçu", ["035399540707"], "78621"],
    ["Picolé Leite Cappuccino", ["035399540707"], "78621"],
    ["Picolé Leite Genérico", ["035399540707"], "78621"],   // sem sabor definido
  ]},
  { grupo: "Outros genéricos", cor: "#495057", itens: [
    ["Picolé Água Genérico", ["035399540691"], "55136"],   // na planilha: "Picolé Fruta Genérico"
    ["Picolé Crocante Genérico", ["035399540714"], "79635"],
    // Código lido da arte NUVI-itu-generico-160x190.pdf. É o mesmo do Pote 2L Bombom de Coco.
    ["Picolé ITU Genérico", ["035399540721"], ""],
  ]},
  { grupo: "Picolé de Água", cor: "#0f8f87", itens: [
    ["Picolé Água Limão", ["035399540431"], "32904"],
    ["Picolé Água Abacaxi", ["035399540448"], "37523"],
    ["Picolé Água Maracujá", ["035399540455"], "14011"],
    ["Picolé Água Uva", ["035399540462"], "60617"],
    ["Picolé Água Groselha", ["035399540479"], "70208"],
    ["Picolé Água Pinta-Língua", ["035399540486"], "44075"],
    ["Picolé Água Acerola", [], ""],
    ["Picolé Água Laranja", [], ""],
    ["Picolé Água Melancia", [], ""],
    ["Picolé Água Tamarindo", [], ""],
  ]},
  { grupo: "Picolé de Leite", cor: "#d6336c", itens: [
    ["Picolé Leite Banana com Chocolate", ["035399540493"], "31352"],
    ["Picolé Leite Chiclete", ["035399540509"], "48756"],
    ["Picolé Leite Chocolate", ["035399540516"], "94420"],
    ["Picolé Leite Doce de Leite", ["035399540523"], "31683"],
    ["Picolé Leite Coco", ["035399540530"], "18080"],
    ["Picolé Leite Coco Queimado", ["035399540547"], "82852"],
    ["Picolé Leite Condensado", ["035399540554"], "95664"],
    ["Picolé Leitinho", ["035399540561"], "45440"],
    ["Picolé Leite Morango Cremoso", ["035399540578"], "70540"],
    ["Picolé Leite Milho Verde", ["035399540585"], "50484"],
    ["Picolé Leite Mousse de Maracujá", ["035399540592"], "47350"],
    ["Picolé Leite Goiaba", [], ""],
    ["Picolé Leite Limão Suíço", [], ""],
  ]},
  { grupo: "Picolé Crocante", cor: "#8a4b12", itens: [
    ["Picolé Crocante Brigadeiro", ["035399540608"], "61940"],
    ["Picolé Crocante Pistache", ["035399540615"], "87930"],
    ["Picolé Crocante Skimo", ["035399540622"], "49103"],
  ]},
  { grupo: "Picolé ITU", cor: "#6741d9", itens: [
    ["Picolé ITU Menta com Chocolate", ["035399540639"], "12900"],
    ["Picolé ITU Céu Azul com Morango", ["035399540646"], "14992"],
    ["Picolé ITU Marshmallow", ["035399540653"], "73031"],
    ["Picolé ITU Chocolate Belga", ["035399540660"], "77781"],
    ["Picolé ITU Iogurte de Morango", ["035399540677"], "69257"],
    ["Picolé ITU Pamonha", ["035399540684"], "75575"],
    ["Picolé ITU Capuccino", [], ""],
    ["Picolé ITU Céu com Chocolate", [], ""],
    ["Picolé ITU Churros", [], ""],
    ["Picolé ITU Frutas Vermelhas", [], ""],
    ["Picolé ITU Paçoca", [], ""],
    ["Picolé ITU Baunilha com Chocolate", [], ""],
    ["Picolé ITU Framboesa com Morango", [], ""],   // letra à mão na folha, confirmar o nome
  ]},
  { grupo: "Pote 2L", cor: "#c2410c", itens: [
    // Os três primeiros têm na embalagem o mesmo código de um picolé genérico
    ["Pote 2L Ninho Trufado", ["53549151", "035399540691"], "36900"],
    ["Pote 2L Chocomalte Crocante", ["53549152", "035399540707"], "76295"],
    ["Pote 2L Flocos", ["53549153", "035399540714"], "38120"],
    ["Pote 2L Bombom de Coco", ["035399540721"], "92368"],
    ["Pote 2L Chocolate", ["035399540738"], "30325"],
    ["Pote 2L Morango", ["035399540745"], "38541"],
    ["Pote 2L Açaí", ["035399540752"], "34702"],
    ["Pote 2L Coco", [], ""],
    ["Pote 2L Leite Condensado", [], ""],
    ["Pote 2L Maracujá", [], ""],
    ["Pote 2L Milho", [], ""],
    ["Pote 2L Ninho", [], ""],
    ["Pote 2L Brigadeiro com Brigadeiro", [], ""],
    ["Pote 2L Prestígio", [], ""],
    ["Pote 2L Ovomaltine com Chocolate", [], ""],
    ["Pote 2L Genérico", ["035399540769"], "17482"],
  ]},
  { grupo: "Pote 1L", cor: "#1971c2", itens: [
    ["Pote 1L Chocomalte Crocante", ["035399540776"], "87792"],
    ["Pote 1L Ovomaltine com Chocolate", ["035399540783"], "35728"],
    ["Pote 1L Bombom de Coco", ["035399540790"], "94050"],
    ["Pote 1L Prestígio", ["035399540806"], "54159"],
    ["Pote 1L Chocolate", ["035399540813"], "58979"],
    ["Pote 1L Morango", ["035399540820"], "61553"],
    ["Pote 1L Açaí", ["035399540837"], "31952"],
    ["Pote 1L Coco", [], ""],
    ["Pote 1L Flocos", [], ""],
    ["Pote 1L Leite Condensado", [], ""],
    ["Pote 1L Maracujá", [], ""],
    ["Pote 1L Milho", [], ""],
    ["Pote 1L Ninho", [], ""],
    ["Pote 1L Brigadeiro com Brigadeiro", [], ""],
    ["Pote 1L Genérico", ["035399540844"], "66801"],
  ]},
  // Grupos abaixo vêm da folha de contagem (sem código de barras ainda). Brigadeiro e Skimó dos Especiais = Picolé Crocante.
  { grupo: "Sorvete de 10 L", cor: "#e8590c", itens: [
    "Bombom","Chiclete","Chocolate","Coco","Creme","Danete","Flocos","Laka","Leite Condensado","Maracujá","Milho Verde","Morango","Ninho Trufado","Pavê","Prestígio","Ovo Maltine","Abacaxi","Marshmallow","Banana com Chocolate","Brigadeiro","Pedaço do Céu","Limão Suíço","Frutas Vermelhas","Salada de Frutas","Menta","Paçoca","Uva"
  ].map(n => ["Sorvete 10L " + n, [], ""]) },
  { grupo: "Moreninha", cor: "#7a3b12", itens: [
    "Bom bom","Morango","Flocos","Coco","Chocolate","Leite Condensado"
  ].map(n => ["Moreninha " + n, [], ""]) },
  { grupo: "Picolés Especiais", cor: "#364fc7", itens: [
    ["Picolé Especial Suflair", [], ""],
    ["Picolé Especial Bocaiuva", [], ""],
    ["Picolé Especial Skimo Morango", [], ""],
    ["Picolé Especial Skimo Branco", [], ""],
  ]},
  { grupo: "Açaí", cor: "#5f3dc4", itens: [
    "1 Litro","2 Litros","5 Litros","10 Litros","Balde 10 Litros"
  ].map(n => ["Açaí " + n, [], ""]) },
  { grupo: "Paleta Cremosa", cor: "#c2255c", itens: [
    "Bombom","Flocos","Ninho","Prestígio","Quatro Leites","Morango","Iogurte Morango","Iogurte Frutas Vermelhas","Iogurte Maracujá"
  ].map(n => ["Paleta Cremosa " + n, [], ""]) },
  { grupo: "Paletas Especiais", cor: "#9c36b5", itens: [
    "Ninho Trufado","Ovomaltine","Cacau com Avelã","Abacaxi com Hortelã","Limão com Leitinho","Brigadeiro com Brigadeiro","Café com Leitinho","Baunilha com Chocolate Trufado","Chocolate Suíço com Bombom"
  ].map(n => ["Paleta Especial " + n, [], ""]) },
];
