import { Service, Testimony } from './types';

export const servicesData: Service[] = [
  {
    id: 'instalacao',
    title: 'Instalação Técnica de Ar Condicionado',
    shortDescription: 'Instalação técnica qualificada para splits, cassetes, piso-teto, muti-splits e sistemas VRF.',
    fullDescription: 'Nossa equipe realiza a instalação de equipamentos de todas as marcas e modelos do mercado nacional e importados. Garantimos a total preservação da garantia do fabricante do seu ar-condicionado, utilizando materiais de primeira liga, flanges feitas com ferramentas precisas e vácuo estrito conforme orientações da engenharia termoelétrica.',
    iconName: 'Wrench',
    benefits: [
      'Preservação integral da garantia do fabricante.',
      'Tubulações de cobre de alta qualidade revestidas individualmente.',
      'Processo rigoroso de vácuo no sistema contra umidade interna.',
      'Instalação esteticamente alinhada e dreno por gravidade calibrado.',
      'Testes de rendimento técnico em todos os modos antes da entrega.'
    ],
    recommendedFrequency: 'Realizado uma única vez (ou na reinstalação/mudança de local).',
    isPopular: true
  },
  {
    id: 'manutencao',
    title: 'Contratos e Manutenção PMOC',
    shortDescription: 'Manutenção preventiva conforme a Lei Federal do PMOC para empresas, clínicas e escritórios.',
    fullDescription: 'O PMOC (Plano de Manutenção, Operação e Controle) é uma exigência obrigatória pela Lei Federal 13.589/2018 para edifícios de uso público e coletivo. Nós elaboramos o plano completo, assinamos como técnicos responsáveis qualificados, realizamos as visitas mensais obrigatórias e fornecemos o livro de registros exigido pela Vigilância Sanitária (ANVISA).',
    iconName: 'ClipboardCheck',
    benefits: [
      'Conformidade integral com as exigências da Vigilância Sanitária e lei federal PMOC.',
      'Economia de até 30% na conta de eletricidade eliminando sobrecargas.',
      'Laudos e prontuários técnicos assinados por responsáveis habilitados.',
      'Redução drástica no índice de quebras repentinas dos equipamentos.',
      'Melhoria comprovada do bem-estar e produtividade com ar limpo.'
    ],
    recommendedFrequency: 'Mensal (Contratos corporativos) / Anual (Residencial comum).',
    isPopular: true
  },
  {
    id: 'higienizacao',
    title: 'Limpeza e Higienização Química Profunda',
    shortDescription: 'Desinfecção completa com produtos específicos regulamentados pela Anvisa contra ácaros e fungos.',
    fullDescription: 'A higienização química é recomendada a cada 6 meses e vai muito além de lavar a redinha plástica do filtro. Nós desmontamos as carenagens da evaporadora, aplicamos produtos bactericidas e fungicidas regulamentados pela ANVISA diretamente nas colmeias da serpentina e na turbina, expelindo toda poeira acumulada, crostas de mofo e esporos nocivos.',
    iconName: 'Sparkles',
    benefits: [
      'Remoção profunda de fungos, ácaros, bactérias e mau cheiro acumulados.',
      'Prevenção de gotejamentos incômodos causados por limo no dreno.',
      'Rendimento técnico recuperado (o ar gela muito mais rápido).',
      'Auxílio direto na prevenção de crises de rinite, asma e alergias.',
      'Limpeza realizada sem sujeira no local através de coletores profissionais.'
    ],
    recommendedFrequency: 'A cada 6 meses para residências, a depender do uso diário.',
  },
  {
    id: 'infraestrutura',
    title: 'Infraestrutura e Pré-Instalação em Obras',
    shortDescription: 'Planejamento e embutimento de tubulações de cobre, cabos e drenos durante sua construção.',
    fullDescription: 'Não quebre paredes finalizadas após pintar. Nós atuamos junto ao seu arquiteto ou engenheiro civil de obras de reforma ou construção, embutindo todas as tubulações frigorígenas de cobre devidamente isoladas, os cabos de energia de interligação dos aparelhos e a canalização de drenos nas alvenarias ou gessos.',
    iconName: 'Building',
    benefits: [
      'Acabamento estético perfeito, com todos os fios e coletores embutidos.',
      'Garantia de vazão perfeita nos drenos para evitar infiltrações.',
      'Uso de soldas brasadas industriais quando necessário.',
      'Planejamento de carga elétrica junto à fiação geral do imóvel.',
      'Praticidade total no momento de instalar o aparelho final de sua escolha.'
    ],
    recommendedFrequency: 'Ideal durante a fase de alvenaria e reboco de obras.',
  },
  {
    id: 'diagnostico',
    title: 'Recarga de Gás e Reparo de Vazamentos',
    shortDescription: 'Deteção de micro-vazamentos com nitrogênio pressurizado e carga inteligente de gás ecológico.',
    fullDescription: 'Se o ar-condicionado parou de esfriar, o primeiro passo é investigar. Não basta simplesmente injetar gás – os vazamentos devem ser sanados. Fazemos testes de estanqueidade pressurizando com gás Nitrogênio para achar pequenos poros, refazer conexões desgastadas e, apenas em seguida, injetamos a carga de fluido refrigerante ecológico (R410A, R32) exata indicada por balança digital do fabricante.',
    iconName: 'Gauge',
    benefits: [
      'Identificação de vazamentos ocultos evitando retrabalho.',
      'Uso estrito de fluidos ecológicos de alta performance.',
      'Pesagem milimétrica do gás por balança eletrônica.',
      'Proteção contra queima do compressor por superaquecimento.',
      'Serviço transparente e com garantia de estanqueidade.'
    ],
    recommendedFrequency: 'Sob demanda (quando detectado perda de capacidade ou vício técnico).',
  },
  {
    id: 'dimensionamento',
    title: 'Dimensionamento Térmico e Consultoria',
    shortDescription: 'Cálculo de BTUs exato por ambiente para escolha inteligente e redução no gasto energético.',
    fullDescription: 'Comprar um aparelho subdimensionado fará com que ele nunca vença o calor, consuma energia excessiva e apresente defeito precocemente. Já um aparelho sobredimensionado gasta energia sem necessidade. Nossa consultoria analisa a posição do sol (nascente/poente), espessura das paredes, vidros, fluxo de pessoas e dispositivos eletrônicos ativos para prescrever com precisão matemática a potência correta de seu novo aparelho.',
    iconName: 'SunDim',
    benefits: [
      'Seleção da potência exata em BTUs indispensável para cada cômodo.',
      'Redução de gastos desnecessários na aquisição de modelos inadequados.',
      'Economia contínua de eletricidade utilizando tecnologia Inverter recomendada.',
      'Previsão de layouts para melhor distribuição física do fluxo frio.',
      'Análise de viabilidade elétrica para novas disjuntoras residenciais.'
    ],
    recommendedFrequency: 'Antes da compra de novos equipamentos.'
  }
];

export const testimonialsData: Testimony[] = [
  {
    id: 't1',
    name: 'Renée Calasans',
    role: 'Cliente Residencial (Google)',
    company: 'Penápolis/SP',
    rating: 5,
    comment: 'SUPER indico o serviço do Leone e seus colaboradores. Há 10 anos prestando um ótimo serviço para a minha família.',
    type: 'residential'
  },
  {
    id: 't2',
    name: 'Mario Fiorotto Neto',
    role: 'Cliente Residencial (Google)',
    company: 'Penápolis/SP',
    rating: 5,
    comment: 'Pontualidade é primordial e eles tem isso . Vc combina e eles aparecem e normalmente resolvem seu problema inicial. Ou remarcam para próximo dia .',
    type: 'residential'
  },
  {
    id: 't3',
    name: 'Jose Carlos Pontes',
    role: 'Cliente Residencial (Google)',
    company: 'Penápolis/SP',
    rating: 5,
    comment: 'Serviços realizados com pontualidade, confiança e profissionalismo, custo beneficio junto. Eu recomendo.',
    type: 'residential'
  },
  {
    id: 't4',
    name: 'Paulo Sergio do Rosario Rosario',
    role: 'Cliente Comercial (Google)',
    company: 'Penápolis/SP',
    rating: 5,
    comment: 'LT soluções,uma excelente empresa, trabalho muito bom,cumpre sua agenda,data marcada, serviço realizado. Estão sempre indo em feira internacional de climatização,buscando conhecimento para ser aplicado nos clientes.',
    type: 'commercial'
  },
  {
    id: 't5',
    name: 'Manuela Hecht',
    role: 'Cliente Residencial (Google)',
    company: 'Penápolis/SP',
    rating: 5,
    comment: 'Excelente serviço, todas as vezes q contratamos ficamos 100% satisfeitos .',
    type: 'residential'
  },
  {
    id: 't6',
    name: 'Silvia Bussaneli',
    role: 'Cliente Residencial (Google)',
    company: 'Penápolis/SP',
    rating: 5,
    comment: 'Muito bem atendida .... Sempre que preciso, estão sempre a disposição.',
    type: 'residential'
  }
];

export const faqsData = [
  {
    question: 'O que significa a sigla PMOC e minha empresa precisa dele?',
    answer: 'PMOC significa Plano de Manutenção, Operação e Controle. Ele é obrigatório por lei federal (Lei 13.589/18) para todos os edifícios públicos ou privados que possuem carga instalada de climatização superior a 60.000 BTUs (soma dos aparelhos). A falta de PMOC pode gerar autuações e multas pesadas por parte da Vigilância Sanitária.'
  },
  {
    question: 'Com qual frequência devo realizar a higienização do meu ar-condicionado residencial?',
    answer: 'Para uso doméstico normal, recomendamos uma limpeza simples de filtros mensalmente pelo próprio usuário, e uma higienização química profissional feita pela nossa equipe a cada 6 ou 12 meses. Em locais com pessoas alérgicas, animais de estimação que soltam pelos, ou áreas litorâneas, o ideal é realizar a cada 6 meses.'
  },
  {
    question: 'Como funciona a tecnologia Inverter e ela realmente vale a pena?',
    answer: 'Sim! Na tecnologia convencional (On/Off), o compressor liga e desliga bruscamente para atingir a temperatura. Já os modelos Inverter mantêm o compressor operando continuamente de forma suave, apenas ajustando a velocidade de rotação. Isso evita picos de corrente elétrica e gera uma economia de até 60% na conta de eletricidade, além de ser muito mais silencioso.'
  },
  {
    question: 'Qual a garantia oferecida pela LT Soluções nos serviços de instalação?',
    answer: 'Fornecemos garantia integral de 1 ano na nossa mão de obra de instalação. Além disso, por sermos técnicos credenciados e utilizarmos as diretrizes exatas requisitadas, você não perde a garantia estendida de fábrica do seu aparelho (que em algumas marcas pode durar até 10 anos no compressor).'
  },
  {
    question: 'Quais marcas de ar-condicionado vocês atendem e realizam manutenção?',
    answer: 'Atendemos todas as principais marcas líderes de mercado, incluindo Daikin, Fujitsu, LG, Samsung, Midea, Carrier, Gree, Elgin, Springer, Panasonic e Consul, tanto para modelos residenciais básicos quanto para ar centrais robustos.'
  }
];
