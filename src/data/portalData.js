import {
  Users, BookOpen, CreditCard, Layers, Globe, ShieldCheck,
  Briefcase, HeartPulse, Zap, Wheat, Building2, Radio
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* HELPER DE SLUG & CONTEÚDO COMPLETO PARA PÁGINA PRÓPRIA DA MATÉRIA  */
/* ------------------------------------------------------------------ */

export const slugify = (str) =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const buildFullBody = (item) => {
  if (item.paragraphs) return item.paragraphs;
  return [
    item.text || item.description || 'A Central Única dos Trabalhadores acompanha de perto os desdobramentos da pauta em defesa dos direitos da classe trabalhadora em todo o país.',
    'Segundo lideranças sindicais e estudos técnicos das entidades parceiras, a mobilização organizada nos locais de trabalho, nas ruas e no Congresso Nacional tem sido decisiva para consolidar avanços concretos na renda, no emprego formal e na proteção social.',
    'A direção nacional da CUT reforça que os sindicatos filiados e as centrais estaduais seguem em agenda permanente de diálogo com as categorias, promovendo plenárias, campanhas de comunicação e acompanhamento legislativo em Brasília e nos estados.',
  ];
};

const enrichArticle = (item, extra = {}) => ({
  ...item,
  slug: item.slug || `${item.id}-${slugify(item.title)}`,
  author: item.author || 'Redação CUT',
  authorRole: item.authorRole || 'Secretaria de Comunicação Nacional',
  publishedAt: item.publishedAt || '03 de dezembro de 2026 • 14h20',
  readTime: item.readTime || '4 min de leitura',
  photoCredit: item.photoCredit || 'Foto: Acervo / CUT Brasil',
  pullQuote:
    item.pullQuote ||
    '“A organização sindical e a presença ativa da classe trabalhadora são pilares indispensáveis para o desenvolvimento com justiça social e democracia.”',
  tags: item.tags || [item.category, 'Direitos', 'CUT Brasil', 'Trabalho Decente'],
  paragraphs: buildFullBody(item),
  ...extra,
});

/* ------------------------------------------------------------------ */
/* DESTAQUE PRINCIPAL DO TOPO (MATÉRIA ÚNICA — SEM SLIDER)            */
/* ------------------------------------------------------------------ */

export const destaquePrincipal = enrichArticle({
  id: 'd1',
  category: 'VITÓRIA HISTÓRICA',
  image: '/images/cut-atual-1.jpg',
  title: 'A esperança venceu com a energia das ruas para construir o futuro. Obrigado, Lula!',
  text: 'Com a força da mobilização popular nas ruas e nas redes, Lula é reeleito e chega ao quarto mandato. A CUT celebra a vitória da classe trabalhadora e da democracia.',
  publishedAt: '03 de dezembro de 2026 • 16h10',
  readTime: '5 min de leitura',
  photoCredit: 'ROBERTO PARIZOTTI / CUT',
  relatedIds: ['r1', 'r2', 'r3'],
  pullQuote: '“A vitória nas urnas renova o compromisso histórico com a valorização do salário mínimo, a geração de empregos e o fim da jornada exaustiva.”',
  paragraphs: [
    'Com a força da mobilização popular nas ruas, nos locais de trabalho e nas redes sociais, o presidente Luiz Inácio Lula da Silva consolida uma vitória histórica que reafirma o projeto democrático e popular no Brasil.',
    'A Central Única dos Trabalhadores (CUT) destaca que o resultado expressa o desejo da maioria do povo brasileiro por mais empregos de qualidade, valorização real dos salários, ampliação dos serviços públicos e redução da jornada de trabalho.',
    'Para a direção nacional da Central, o novo ciclo abre caminho para aprofundar a pauta da classe trabalhadora no Congresso Nacional — incluindo o fim da escala 6x1, a isenção do Imposto de Renda para quem ganha até R$ 5 mil e a defesa irrestrita da negociação coletiva.',
    'Nas 27 unidades da federação, sindicatos, federações e confederações cutistas já organizam plenárias para atualizar a pauta unitária do movimento sindical e fortalecer a participação social nas políticas públicas.',
  ],
});

/* Mantido para compatibilidade com páginas internas (listagem de notícias) */
export const destaquesSlider = [destaquePrincipal];

/* ------------------------------------------------------------------ */
/* OUTRAS MATÉRIAS EM DESTAQUE (4 CARDS ABAIXO DA PRINCIPAL)          */
/* ------------------------------------------------------------------ */

export const secundarias = [
  enrichArticle({
    id: 's1',
    category: 'BANHO DE DEMOCRACIA',
    image: '/images/cut-atual-2.png',
    title: 'Reeleição de Lula repercute entre líderes mundiais e na imprensa internacional',
    text: 'Chefes de Estado e os principais veículos estrangeiros destacam a vitória de Lula como um "banho de democracia" e estabilidade institucional no Brasil.',
    publishedAt: '03 de dezembro de 2026 • 15h05',
    relatedIds: ['sr1', 'sr2'],
  }),
  enrichArticle({
    id: 's2',
    category: 'É CRIME!',
    image: '/images/cut-atual-3.jpg',
    title: 'MPT recebe 437 denúncias de assédio após eleições; órgão processa deputada do PL',
    text: 'Ministério Público do Trabalho intensifica a apuração de casos de assédio eleitoral e move ação civil pública contra parlamentar.',
    publishedAt: '03 de dezembro de 2026 • 14h15',
    relatedIds: ['sr3', 'sr4'],
  }),
  enrichArticle({
    id: 's3',
    category: 'PLENÁRIA NACIONAL',
    image: '/images/17plenaria-cut.png',
    title: '17ª Plenária Nacional da CUT define plano de lutas por emprego, renda e direitos',
    text: 'Delegados e delegadas de todo o país aprovam resoluções para fortalecer a organização sindical e ampliar conquistas da classe trabalhadora.',
    publishedAt: '03 de dezembro de 2026 • 13h20',
    relatedIds: ['sr5', 'sr6'],
  }),
  enrichArticle({
    id: 's4',
    category: 'PAUTA UNITÁRIA',
    image: '/images/cut-news-2.jpg',
    title: 'Centrais sindicais entregam pauta prioritária para valorização do trabalho em 2026',
    text: 'Documento reúne propostas de redução da jornada sem corte de salário, valorização do serviço público e proteção social.',
    publishedAt: '03 de dezembro de 2026 • 12h45',
    relatedIds: ['sr7', 'sr8'],
  }),
];

/* ------------------------------------------------------------------ */
/* MATÉRIAS RELACIONADAS AO DESTAQUE PRINCIPAL (VEJA TAMBÉM)          */
/* ------------------------------------------------------------------ */

export const relacionadas = [
  enrichArticle({
    id: 'r1',
    category: 'ELEIÇÕES 2026',
    image: '/images/cut-news-1.png',
    title: 'Nas ruas e nas redes, juventude trabalhadora celebra vitória da democracia',
    text: 'Mobilização de jovens trabalhadores e estudantes marcou a reta final da campanha e as celebrações pela reeleição de Lula em capitais e cidades do interior.',
  }),
  enrichArticle({
    id: 'r2',
    category: 'MOBILIZAÇÃO SINDICAL',
    image: '/images/cut-atual-1.jpg',
    title: 'Sérgio Nobre destaca papel dos sindicatos na mobilização pela reeleição de Lula',
    text: 'Presidente nacional da CUT ressalta a atuação da base nas fábricas, escolas e praças públicas como decisiva para a conquista do quarto mandato.',
  }),
  enrichArticle({
    id: 'r3',
    category: 'NOVO MANDATO',
    image: '/images/17plenaria-cut.png',
    title: 'CUT convoca plenárias estaduais para organizar pauta trabalhista no novo mandato',
    text: 'Direção nacional orienta as 27 centrais estaduais a consolidarem propostas de geração de emprego, valorização salarial e redução da jornada.',
  }),
];

/* ------------------------------------------------------------------ */
/* MATÉRIAS RELACIONADAS AOS 4 DESTAQUES EM LINHA (SEM FOTO NO CARD)  */
/* ------------------------------------------------------------------ */

export const relacionadasSecundarias = [
  /* Relacionadas a s1 (Repercussão internacional da reeleição) */
  enrichArticle({
    id: 'sr1',
    category: 'SOLIDARIEDADE GLOBAL',
    image: '/images/cut-atual-2.png',
    title: 'Centrais sindicais da América Latina e Europa saúdam reeleição no Brasil',
    text: 'Entidades internacionais como a CSI e a CSA enviam mensagens de apoio à classe trabalhadora brasileira e celebram a vitória democrática.',
  }),
  enrichArticle({
    id: 'sr2',
    category: 'IMPRENSA MUNDIAL',
    image: '/images/cut-atual-2.png',
    title: 'Jornais estrangeiros destacam força das instituições e estabilidade democrática',
    text: 'Principais diários da Europa e das Américas ressaltam a participação popular nas urnas e o protagonismo brasileiro na agenda ambiental e social.',
  }),
  /* Relacionadas a s2 (Assédio eleitoral / MPT) */
  enrichArticle({
    id: 'sr3',
    category: 'DENUNCIE',
    image: '/images/cut-news-3.jpg',
    title: 'Assédio eleitoral no trabalho: como reunir provas, denunciar e se proteger',
    text: 'Canais oficiais do MPT e da CUT recebem denúncias sigilosas de trabalhadores e trabalhadoras vítimas de coação política nas empresas.',
  }),
  enrichArticle({
    id: 'sr4',
    category: 'APOIO JURÍDICO',
    image: '/images/cut-atual-3.jpg',
    title: 'CUT reforça canal nacional de apoio jurídico a vítimas de coação laboral',
    text: 'Rede de advogados sindicais oferece orientação gratuita e acompanha inquéritos abertos pelo Ministério Público do Trabalho nos estados.',
  }),
  /* Relacionadas a s3 (17ª Plenária Nacional da CUT) */
  enrichArticle({
    id: 'sr5',
    category: 'PLANO DE LUTAS',
    image: '/images/cut-atual-5.jpg',
    title: 'Delegados aprovam calendário nacional de atos pelo fim da escala 6x1',
    text: 'Plenária define dias nacionais de mobilização nos locais de trabalho e pressão no Congresso pela redução da jornada sem corte de salário.',
  }),
  enrichArticle({
    id: 'sr6',
    category: 'RESOLUÇÕES',
    image: '/images/17plenaria-cut.png',
    title: 'Resoluções da 17ª Plenária priorizam igualdade salarial e organização na base',
    text: 'Documento final reforça a defesa da negociação coletiva, da proteção a trabalhadores por aplicativo e da equidade de gênero no trabalho.',
  }),
  /* Relacionadas a s4 (Pauta unitária das centrais sindicais) */
  enrichArticle({
    id: 'sr7',
    category: 'CONGRESSO NACIONAL',
    image: '/images/cut-news-5.jpg',
    title: 'Isenção do IR até R$ 5 mil e redução da jornada lideram agenda no Congresso',
    text: 'Centrais sindicais articulam audiências públicas e diálogo com lideranças partidárias para acelerar a votação das propostas prioritárias.',
  }),
  enrichArticle({
    id: 'sr8',
    category: 'SERVIÇO PÚBLICO',
    image: '/images/cut-news-2.jpg',
    title: 'Fórum das Centrais propõe mesa permanente de valorização do serviço público',
    text: 'Entidades cobram reestruturação de carreiras, ampliação de concursos e regulamentação da convenção 151 da OIT no setor público.',
  }),
];

/* ------------------------------------------------------------------ */
/* TOP 5 MAIS LIDAS (TRILHO INSPIRADO NA V2.2 COM NÚMEROS EQUILIBRADOS)*/
/* ------------------------------------------------------------------ */

export const maisLidas = [
  enrichArticle({
    id: 'ml1',
    n: 1,
    title: 'Fim da escala 6x1: 13 perguntas e respostas sobre o que muda na sua jornada',
    category: 'TIRE SUAS DÚVIDAS',
    image: '/images/cut-atual-5.jpg',
    text: 'Entenda ponto a ponto como funciona a proposta de redução da jornada sem corte de salário e os impactos positivos na saúde e na produtividade.',
  }),
  enrichArticle({
    id: 'ml2',
    n: 2,
    title: 'Obrigado, Lula! A esperança venceu com a energia das ruas',
    category: 'VITÓRIA HISTÓRICA',
    image: '/images/cut-atual-1.jpg',
    text: 'Com a força da mobilização popular nas ruas e nas redes, Lula é reeleito e chega ao quarto mandato.',
  }),
  enrichArticle({
    id: 'ml3',
    n: 3,
    title: 'MPT recebe 437 denúncias de assédio após eleições',
    category: 'É CRIME!',
    image: '/images/cut-atual-3.jpg',
    text: 'Ministério Público do Trabalho intensifica a apuração de casos de assédio eleitoral.',
  }),
  enrichArticle({
    id: 'ml4',
    n: 4,
    title: 'Sancionada lei que perdoa dívida e aumenta limite de MEI',
    category: 'ECONOMIA',
    image: '/images/cut-atual-6.jpg',
    text: 'Nova lei beneficia microempreendedores individuais com renegociação facilitada e ampliação do teto anual.',
  }),
  enrichArticle({
    id: 'ml5',
    n: 5,
    title: 'Pacotaço de 200 decretos ameaça direitos trabalhistas',
    category: 'DIREITOS',
    image: '/images/cut-news-5.jpg',
    text: 'Entidades sindicais alertam para o risco de retrocessos na legislação trabalhista e articulam frente no Congresso.',
  }),
];

/* ------------------------------------------------------------------ */
/* ÚLTIMAS NOTÍCIAS (SIDEBAR DIREITA — TROCADA COM MAIS LIDAS)        */
/* ------------------------------------------------------------------ */

export const ultimasNoticias = [
  enrichArticle({
    id: 'u1',
    hora: 'Há 14 min',
    category: 'TRANSPORTE',
    image: '/images/cut-news-4.jpg',
    title: 'Governo envia ao Congresso proposta de tarifa zero no transporte público',
    text: 'Projeto prevê fundo nacional tripartite para financiar o transporte coletivo gratuito nas capitais e regiões metropolitanas.',
  }),
  enrichArticle({
    id: 'u2',
    hora: 'Há 42 min',
    category: 'DIREITOS',
    image: '/images/cut-news-5.jpg',
    title: 'Centrais sindicais reagem a pacote de projetos que ameaça a CLT',
    text: 'Nota conjunta alerta parlamentares sobre os efeitos da precarização na arrecadação previdenciária e na renda familiar.',
  }),
  enrichArticle({
    id: 'u3',
    hora: '14:55',
    category: 'EMPREGO',
    image: '/images/cut-news-6.jpg',
    title: 'Mercado formal de trabalho registra melhor saldo da última década',
    text: 'Indústria de transformação, construção civil e serviços puxam a abertura de vagas com carteira assinada.',
  }),
  enrichArticle({
    id: 'u4',
    hora: '13:40',
    category: 'SAÚDE',
    image: '/images/cut-atual-6.jpg',
    title: 'Trabalhadores da saúde realizam dia nacional pelo piso e valorização',
    text: 'Entidades cobram cumprimento integral do piso da enfermagem e ampliação de concursos públicos para o SUS.',
  }),
  enrichArticle({
    id: 'u5',
    hora: '12:15',
    category: 'JUVENTUDE',
    image: '/images/cut-news-7.jpg',
    title: 'Juventude trabalhadora debate trabalho por aplicativos e previdência',
    text: 'Plenária nacional reúne entregadores, motoristas e sindicalistas para construir proposta de regulação justa.',
  }),
  enrichArticle({
    id: 'u6',
    hora: '11:05',
    category: 'EDUCAÇÃO',
    image: '/images/cut-news-1.png',
    title: 'CNTE defende reajuste do piso do magistério e mais verbas para escolas',
    text: 'Confederação apresenta estudo técnico sobre o financiamento da educação básica pública.',
  }),
];

/* ------------------------------------------------------------------ */
/* GRADE MODULAR FLEXÍVEL (15, 17 OU 19 MATÉRIAS EM DESTAQUE NA CAPA) */
/* Base fixa: 1 Destaque + 2 Secundárias + 3 Relacionadas + 5 Top5 = 11*/
/* + 4 (total 15) | + 6 (total 17) | + 8 (total 19)                   */
/* ------------------------------------------------------------------ */

export const gradeMateriasPool = [
  enrichArticle({
    id: 'g1',
    category: 'PORTUÁRIOS NA LUTA',
    cor: 'bg-cut-red',
    image: '/images/cut-atual-4.jpeg',
    title: 'Portuários se mobilizam por empregos, direitos e paz em ação internacional',
    text: 'Trabalhadores portuários de vários países realizam ação conjunta em defesa do emprego, dos direitos e da paz.',
  }),
  enrichArticle({
    id: 'g2',
    category: 'TIRE SUAS DÚVIDAS',
    cor: 'bg-blue-600',
    image: '/images/cut-atual-5.jpg',
    title: 'Fim da escala 6x1: 13 perguntas e respostas sobre o que muda com a nova regra',
    text: 'Tire suas dúvidas sobre a nova jornada de trabalho e os direitos garantidos com o fim da escala 6x1.',
  }),
  enrichArticle({
    id: 'g3',
    category: 'LEI DO GOVERNO LULA',
    cor: 'bg-emerald-600',
    image: '/images/cut-atual-6.jpg',
    title: 'Sancionada lei que perdoa dívida e aumenta limite de MEI',
    text: 'Nova lei beneficia microempreendedores individuais com perdão de dívidas e teto de faturamento maior.',
  }),
  enrichArticle({
    id: 'g4',
    category: 'BRASIL PROFUNDO',
    cor: 'bg-amber-600',
    image: '/images/cut-atual-7.jpg',
    title: 'Cortes em benefícios sociais podem derrubar renda, emprego e arrecadação no interior',
    text: 'Estudo mostra que cortes em programas sociais afetam diretamente a economia dos pequenos municípios do país.',
  }),
  enrichArticle({
    id: 'g5',
    category: 'TRANSPORTE',
    cor: 'bg-sky-600',
    image: '/images/cut-news-4.jpg',
    title: 'Tarifa zero no transporte: entenda como funciona a proposta enviada ao Congresso',
    text: 'Financiamento federal para o transporte coletivo urbano reduz custos das famílias e impulsiona o comércio local.',
  }),
  enrichArticle({
    id: 'g6',
    category: 'DIREITOS',
    cor: 'bg-rose-700',
    image: '/images/cut-news-5.jpg',
    title: 'Centrais sindicais articulam defesa da negociação coletiva e do trabalho decente',
    text: 'Frente sindical entrega manifesto a líderes partidários em Brasília contra projetos de precarização.',
  }),
  enrichArticle({
    id: 'g7',
    category: 'JORNADA',
    cor: 'bg-indigo-600',
    image: '/images/cut-news-6.jpg',
    title: 'Redução da jornada eleva produtividade e gera novos postos de trabalho, aponta estudo',
    text: 'Pesquisa analisa experiências internacionais e o impacto positivo na saúde mental dos trabalhadores brasileiros.',
  }),
  enrichArticle({
    id: 'g8',
    category: 'JUVENTUDE',
    cor: 'bg-purple-600',
    image: '/images/cut-news-7.jpg',
    title: 'Juventude trabalhadora ocupa as ruas pela democracia e por emprego digno',
    text: 'Atos e debates reuniram milhares de jovens em capitais de todas as regiões do país.',
  }),
];

/* ------------------------------------------------------------------ */
/* ÁREA DE ARTIGOS E OPINIÕES (ITEM 3)                                */
/* ------------------------------------------------------------------ */

export const artigosOpiniao = [
  enrichArticle({
    id: 'op1',
    isOpinion: true,
    category: 'ARTIGO',
    author: 'Sérgio Nobre',
    authorRole: 'Presidente Nacional da CUT',
    initials: 'SN',
    avatarColor: 'bg-cut-red',
    image: '/images/cut-atual-1.jpg',
    title: 'Reduzir a jornada é civilizatório: por que o fim da escala 6x1 fortalece o Brasil',
    text: 'Nenhum país desenvolvido construiu prosperidade esgotando fisicamente e emocionalmente quem produz a riqueza nacional.',
    pullQuote: '“Tempo livre para estudar, cuidar da família e viver com dignidade não é privilégio: é direito humano fundamental.”',
    paragraphs: [
      'A discussão sobre o fim da escala 6x1 tomou as ruas, as fábricas, o comércio e as redes sociais porque toca em uma ferida real vivida diariamente por milhões de brasileiros e brasileiras.',
      'Trabalhar seis dias seguidos para ter apenas um dia de descanso — muitas vezes gasto em deslocamentos longos e tarefas domésticas — impede o convívio familiar, adoece a mente e bloqueia a qualificação profissional.',
      'Historicamente, cada vez que a classe trabalhadora conquistou a redução da jornada de trabalho, os defensores do atraso previram o colapso da economia. O que aconteceu na prática foi exatamente o contrário: mais produtividade, menos acidentes de trabalho e geração de novos empregos.',
      'A CUT segue firme na mobilização nacional para garantir que a redução da jornada seja aprovada sem nenhuma redução de salário.',
    ],
  }),
  enrichArticle({
    id: 'op2',
    isOpinion: true,
    category: 'OPINIÃO',
    author: 'Juvandia Moreira',
    authorRole: 'Vice-presidenta da CUT e Presidenta da Contraf-CUT',
    initials: 'JM',
    avatarColor: 'bg-red-800',
    image: '/images/cut-news-2.jpg',
    title: 'Juros altos travam a indústria e punem quem vive do próprio trabalho',
    text: 'A política monetária precisa dialogar com a economia real, com o investimento produtivo e com a geração de emprego formal.',
    pullQuote: '“Não existe estabilidade econômica verdadeira quando o crédito é proibitivo para as famílias e para as pequenas empresas.”',
  }),
  enrichArticle({
    id: 'op3',
    isOpinion: true,
    category: 'ARTIGO',
    author: 'Amanda Corsino',
    authorRole: 'Secretária Nacional da Mulher Trabalhadora',
    initials: 'AC',
    avatarColor: 'bg-rose-700',
    image: '/images/cut-news-1.png',
    title: 'Igualdade salarial e economia do cuidado no centro da pauta sindical',
    text: 'A transparência remuneratória é um passo histórico, mas exige fiscalização ativa dos sindicatos nos locais de trabalho.',
    pullQuote: '“Valorizar o trabalho das mulheres é condição indispensável para superar a desigualdade estrutural no Brasil.”',
  }),
  enrichArticle({
    id: 'op4',
    isOpinion: true,
    category: 'ANÁLISE',
    author: 'Clemente Ganz Lúcio',
    authorRole: 'Sociólogo e Coordenador do Fórum das Centrais',
    initials: 'CG',
    avatarColor: 'bg-zinc-800',
    image: '/images/cut-atual-7.jpg',
    title: 'Negociação coletiva forte é o melhor antídoto contra a precarização digital',
    text: 'Os desafios da inteligência artificial e das plataformas exigem regulação democrática construída com os sindicatos.',
    pullQuote: '“A inovação tecnológica só é progresso quando amplia direitos e melhora a vida de quem trabalha.”',
  }),
];

/* ------------------------------------------------------------------ */
/* INDICADORES ECONÔMICOS (LAYOUT V2.1 — ITEM 6)                      */
/* ------------------------------------------------------------------ */

export const indicadoresEconomicos = [
  { label: 'Salário mínimo', valor: 'R$ 1.621,00', var: 'vigente' },
  { label: 'Mínimo necessário', valor: 'R$ 7.067,18', var: '+0,8% no mês' },
  { label: 'Cesta básica (SP)', valor: 'R$ 842,30', var: '-1,2% no mês' },
  { label: 'INPC', valor: '0,34%', var: 'mensal' },
  { label: 'Desemprego', valor: '5,6%', var: 'menor da série' },
];

/* ------------------------------------------------------------------ */
/* VÍDEOS CURTOS (SHORTS DA CUT)                                      */
/* ------------------------------------------------------------------ */

export const videosCurtos = [
  {
    id: 'v1',
    tag: 'Laço Branco',
    duration: '0:15',
    title: 'Dia do Laço Branco: mobilização pelo fim da violência',
    image: '/images/reels-laco-branco-thumb.jpg',
    video: '/videos/reels-laco-branco-15s.mp4',
    caption: 'Sérgio Nobre, presidente nacional da CUT, destaca o Dia do Laço Branco na mobilização pelo fim da violência contra as mulheres. #LaçoBranco #CUT',
  },
  { id: 'v2', tag: 'Direitos', duration: '0:15', title: 'Fim da 6x1 em 60 segundos', image: '/images/cut-atual-5.jpg', caption: 'Entenda em poucos segundos o que muda na sua jornada com o fim da escala 6x1. #6x1 #CUT' },
  { id: 'v3', tag: 'Democracia', duration: '0:15', title: 'Juventude nas ruas pela democracia', image: '/images/cut-news-1.png', caption: 'Nas ruas e nas redes, a juventude trabalhadora defende a democracia. #Democracia #CUT' },
  { id: 'v4', tag: 'Denuncie', duration: '0:15', title: 'Você sabe o que é assédio eleitoral?', image: '/images/cut-atual-3.jpg', caption: 'Assédio eleitoral é crime. Saiba como identificar e onde denunciar. #ÉCrime' },
  { id: 'v5', tag: 'Memória', duration: '0:15', title: 'Memória: o Conclat de 1983', image: '/images/conclat-1983-delegados.jpg', caption: 'Os 5.059 delegados que fundaram a CUT em São Bernardo do Campo. #Memória' },
];

/* ------------------------------------------------------------------ */
/* MULTIMÍDIA                                                         */
/* ------------------------------------------------------------------ */

export const multimediaItems = [
  enrichArticle({
    id: 'm1',
    isMultimedia: true,
    category: 'Fotografia',
    title: 'Congresso de Fundação da CUT (1983)',
    year: '1983',
    duration: 'Galeria Histórica',
    image: '/images/conclat-1983-fundacao.jpg',
    text: 'Plenária com 5.059 delegados e delegadas fundando a Central Única dos Trabalhadores no Pavilhão do Vera Cruz em São Bernardo do Campo.',
  }),
  enrichArticle({
    id: 'm2',
    isMultimedia: true,
    category: 'Vídeo',
    title: 'Primeiro Conclat: A Fundação da CUT',
    year: '1983',
    duration: 'Documentário',
    image: '/images/conclat-1983-delegados.jpg',
    text: 'Filme gravado em agosto de 1983 retratando a infraestrutura, os debates políticos e a organização dos delegados fundadores.',
  }),
  enrichArticle({
    id: 'm3',
    isMultimedia: true,
    category: 'Memória',
    title: '10º CONCUT: Desenvolvimento com Renda e Direitos',
    year: '2009',
    duration: 'Cartaz Oficial',
    image: '/images/10concut-2009.jpg',
    text: 'Selo oficial e identidade visual do 10º Congresso Nacional da CUT (Congresso José Olívio).',
  }),
];

/* ------------------------------------------------------------------ */
/* ESTADUAIS (27 UFs)                                                 */
/* ------------------------------------------------------------------ */

export const estaduais = [
  { uf: 'AC', nome: 'Acre', regiao: 'Norte', presidente: 'Edmilson Araújo', sindicatos: 45 },
  { uf: 'AL', nome: 'Alagoas', regiao: 'Nordeste', presidente: 'Luciano Silva', sindicatos: 82 },
  { uf: 'AM', nome: 'Amazonas', regiao: 'Norte', presidente: 'Valdemir Santana', sindicatos: 110 },
  { uf: 'AP', nome: 'Amapá', regiao: 'Norte', presidente: 'Nalha Amapá', sindicatos: 38 },
  { uf: 'BA', nome: 'Bahia', regiao: 'Nordeste', presidente: 'Leninha Valente', sindicatos: 195 },
  { uf: 'CE', nome: 'Ceará', regiao: 'Nordeste', presidente: 'Luma Andrade', sindicatos: 140 },
  { uf: 'DF', nome: 'Distrito Federal', regiao: 'Centro-Oeste', presidente: 'Rodrigo Rodrigues', sindicatos: 95 },
  { uf: 'ES', nome: 'Espírito Santo', regiao: 'Sudeste', presidente: 'Clemilde Cortes', sindicatos: 88 },
  { uf: 'GO', nome: 'Goiás', regiao: 'Centro-Oeste', presidente: 'Flávio Silva', sindicatos: 105 },
  { uf: 'MA', nome: 'Maranhão', regiao: 'Nordeste', presidente: 'Arnaldo Gonçalves', sindicatos: 130 },
  { uf: 'MG', nome: 'Minas Gerais', regiao: 'Sudeste', presidente: 'Jairo Nogueira', sindicatos: 220 },
  { uf: 'MS', nome: 'Mato Grosso do Sul', regiao: 'Centro-Oeste', presidente: 'Vilson Gimenes', sindicatos: 75 },
  { uf: 'MT', nome: 'Mato Grosso', regiao: 'Centro-Oeste', presidente: 'Henrique Lopes', sindicatos: 90 },
  { uf: 'PA', nome: 'Pará', regiao: 'Norte', presidente: 'Vera Paoloni', sindicatos: 160 },
  { uf: 'PB', nome: 'Paraíba', regiao: 'Nordeste', presidente: 'Tião Santos', sindicatos: 85 },
  { uf: 'PE', nome: 'Pernambuco', regiao: 'Nordeste', presidente: 'Paulo Rocha', sindicatos: 150 },
  { uf: 'PI', nome: 'Piauí', regiao: 'Nordeste', presidente: 'Paulo Bezerra', sindicatos: 70 },
  { uf: 'PR', nome: 'Paraná', regiao: 'Sul', presidente: 'Márcio Kieller', sindicatos: 175 },
  { uf: 'RJ', nome: 'Rio de Janeiro', regiao: 'Sudeste', presidente: 'Sandro Cezar', sindicatos: 180 },
  { uf: 'RN', nome: 'Rio Grande do Norte', regiao: 'Nordeste', presidente: 'Eliane Bandeira', sindicatos: 65 },
  { uf: 'RO', nome: 'Rondônia', regiao: 'Norte', presidente: 'Elisabeth Leite', sindicatos: 50 },
  { uf: 'RR', nome: 'Roraima', regiao: 'Norte', presidente: 'Chico de Assis', sindicatos: 30 },
  { uf: 'RS', nome: 'Rio Grande do Sul', regiao: 'Sul', presidente: 'Amarildo Cenci', sindicatos: 210 },
  { uf: 'SC', nome: 'Santa Catarina', regiao: 'Sul', presidente: 'Anna Julia Johnston', sindicatos: 145 },
  { uf: 'SE', nome: 'Sergipe', regiao: 'Nordeste', presidente: 'Roberto Silva', sindicatos: 60 },
  { uf: 'SP', nome: 'São Paulo', regiao: 'Sudeste', presidente: 'Raimundo Suzart', sindicatos: 340 },
  { uf: 'TO', nome: 'Tocantins', regiao: 'Norte', presidente: 'José Roque', sindicatos: 40 },
];

/* ------------------------------------------------------------------ */
/* RAMOS DE ATUAÇÃO (MESMO DISPLAY INTERATIVO DAS ESTADUAIS — ITEM 8) */
/* ------------------------------------------------------------------ */

export const ramos = [
  { sigla: 'CNTE', nome: 'Confederação Nacional dos Trabalhadores em Educação', setor: 'Educação Pública', presidente: 'Heleno Araújo', entidades: 52, icone: BookOpen },
  { sigla: 'CNM', nome: 'Confederação Nacional dos Metalúrgicos', setor: 'Indústria Metalúrgica', presidente: 'Loricardo de Oliveira', entidades: 86, icone: Layers },
  { sigla: 'Contraf', nome: 'Confederação Nacional dos Trabalhadores do Ramo Financeiro', setor: 'Bancários e Financeiro', presidente: 'Juvandia Moreira', entidades: 112, icone: CreditCard },
  { sigla: 'Confetam', nome: 'Confederação dos Trabalhadores no Serviço Público Municipal', setor: 'Servidores Municipais', presidente: 'Jucélia Vargas', entidades: 240, icone: Users },
  { sigla: 'CNTS', nome: 'Confederação Nacional dos Trabalhadores na Saúde', setor: 'Saúde e Enfermagem', presidente: 'Valdirlei Castagna', entidades: 68, icone: HeartPulse },
  { sigla: 'CNTRTT', nome: 'Confederação Nacional dos Trabalhadores em Transportes', setor: 'Transportes e Logística', presidente: 'Paulo João Estausia', entidades: 74, icone: Globe },
  { sigla: 'CNTV', nome: 'Confederação Nacional dos Vigilantes', setor: 'Segurança Privada', presidente: 'José Boaventura', entidades: 59, icone: ShieldCheck },
  { sigla: 'CNQ', nome: 'Confederação Nacional do Ramo Químico', setor: 'Químicos e Petroleiros', presidente: 'Geralcino Teixeira', entidades: 64, icone: Zap },
  { sigla: 'Contacs', nome: 'Confederação Nacional dos Trabalhadores no Comércio e Serviços', setor: 'Comércio e Serviços', presidente: 'Julimar Roberto', entidades: 135, icone: Briefcase },
  { sigla: 'Contraf-BR', nome: 'Confederação Nacional dos Trabalhadores na Agricultura Familiar', setor: 'Agricultura Familiar', presidente: 'Josana Lima', entidades: 190, icone: Wheat },
  { sigla: 'Conticom', nome: 'Confederação Nacional dos Trabalhadores na Construção e Madeira', setor: 'Construção e Madeira', presidente: 'Cláudio Gomes', entidades: 81, icone: Building2 },
  { sigla: 'Fitert', nome: 'Federação Interestadual dos Trabalhadores em Radiodifusão e TV', setor: 'Comunicação e Mídia', presidente: 'José Antônio Jesus', entidades: 34, icone: Radio },
];

/* ------------------------------------------------------------------ */
/* PARCEIROS (SLIDER COMPACTO SÓ LOGOS + NOVOS PARCEIROS — ITEM 13)   */
/* ------------------------------------------------------------------ */

export const parceiros = [
  { sigla: 'DIEESE', nome: 'DIEESE', url: 'https://www.dieese.org.br/', logo: '/images/parceiros/dieese_norm.png' },
  { sigla: 'DIAP', nome: 'DIAP', url: 'https://www.diap.org.br/', logo: '/images/parceiros/diap_norm.png' },
  { sigla: 'MPT', nome: 'Ministério Público do Trabalho', url: 'https://mpt.mp.br/', logo: '/images/parceiros/mpt_norm.png' },
  { sigla: 'IndustriALL', nome: 'IndustriALL Global Union', url: 'https://www.industriall-union.org/', logo: '/images/parceiros/industriaal_norm.png' },
  { sigla: 'Agência Brasil', nome: 'Agência Brasil (EBC)', url: 'https://agenciabrasil.ebc.com.br/', logo: '/images/parceiros/agencia-brasil.svg' },
  { sigla: 'ICL', nome: 'Instituto Conhecimento Liberta', url: 'https://icl.com.br/', logo: '/images/parceiros/icl.svg' },
  { sigla: 'OIT', nome: 'Organização Internacional do Trabalho', url: 'https://www.ilo.org/brasil', logo: '/images/parceiros/oit.png' },
  { sigla: 'AHEAD', nome: 'AHEAD', url: 'https://aheadmkt.com/', logo: '/images/parceiros/ahead.png' },
];

/* ------------------------------------------------------------------ */
/* REDES SOCIAIS & IDIOMAS                                            */
/* ------------------------------------------------------------------ */

export const redesSociais = [
  { id: 'instagram', nome: 'Instagram', url: 'https://www.instagram.com/cutbrasil', cor: 'hover:bg-pink-600' },
  { id: 'facebook', nome: 'Facebook', url: 'https://www.facebook.com/cutbrasil', cor: 'hover:bg-blue-600' },
  { id: 'x', nome: 'X', url: 'https://x.com/cut_brasil', cor: 'hover:bg-black' },
  { id: 'youtube', nome: 'YouTube', url: 'https://www.youtube.com/@cutbrasil', cor: 'hover:bg-red-600' },
  { id: 'tiktok', nome: 'TikTok', url: 'https://www.tiktok.com/@cutbrasil', cor: 'hover:bg-gray-800' },
  { id: 'whatsapp', nome: 'WhatsApp', url: 'https://www.whatsapp.com/channel/cutbrasil', cor: 'hover:bg-emerald-600' },
  { id: 'telegram', nome: 'Telegram', url: 'https://t.me/cutbrasil', cor: 'hover:bg-sky-600' },
];

export const idiomas = [
  { code: 'pt', label: 'Português' },
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
];

/* ------------------------------------------------------------------ */
/* ÍNDICE UNIFICADO PARA ROTEAMENTO DE PÁGINA PRÓPRIA                 */
/* ------------------------------------------------------------------ */

export const allArticles = [
  ...destaquesSlider,
  ...secundarias,
  ...relacionadas,
  ...relacionadasSecundarias,
  ...maisLidas,
  ...ultimasNoticias,
  ...gradeMateriasPool,
  ...artigosOpiniao,
  ...multimediaItems,
];

export const findArticleBySlug = (slug) =>
  allArticles.find((a) => a.slug === slug) || null;

export const findArticleById = (id) =>
  allArticles.find((a) => a.id === id) || null;
