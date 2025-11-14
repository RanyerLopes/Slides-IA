import type { SlideData } from './types';
import { ClockIcon, LightbulbIcon, DocumentTextIcon, CodeBracketIcon, ServerIcon, PaperAirplaneIcon } from './components/Icons';

export const SLIDES: SlideData[] = [
  {
    id: 1,
    layout: 'title',
    title: 'IA & A Nova Era da Agilidade para Programadores',
    subtitle: 'Seu Multiplicador de Força na Codificação',
    paragraphs: ['Bem-vindos! Hoje, vamos explorar como a Inteligência Artificial está redefinindo o que significa ser um desenvolvedor "ágil". Esqueça o medo: a IA não é uma substituta, é a sua nova superpotência de produtividade.'],
    image: 'https://source.unsplash.com/random/1200x800/?ai,technology'
  },
  {
    id: 2,
    layout: 'intro',
    title: 'Quem sou eu?',
    paragraphs: [
      'Me chamo Ranyer Lopes, desenvolvedor de IA Generativa, Automações e Front-End na Digital College.',
      'Conhecido como aquele que tem vários nomes, EX-NPC, podcaster, gamer, músico e desenhista nas horas vagas.'
    ],
    image: 'https://i.imgur.com/k2vJ21b.png'
  },
  {
    id: 3,
    layout: 'two-column',
    title: 'A Evolução da Programação',
    subtitle: 'De Escrita de Código à Orquestração de Sistemas',
    paragraphs: [
      'O cenário da programação mudou drasticamente. Já não se trata apenas de escrever código linha por linha. O valor do desenvolvedor está migrando para a resolução de problemas complexos e a inovação em lógica de negócio.',
      'A IA entra nesse contexto como a principal ferramenta para aumentar a agilidade. Ela nos libera das tarefas repetitivas e burocráticas, permitindo que foquemos na arquitetura e no design.'
    ],
    image: 'https://source.unsplash.com/random/800x600/?system,network,architecture'
  },
  {
    id: 4,
    layout: 'three-column',
    title: 'O Conceito de Agilidade Multiplicada por IA',
    subtitle: 'Agilidade não é sobre a IA fazer o seu trabalho; é sobre a IA acelerar o seu trabalho. É a capacidade de entregar valor mais rápido, com menos atrito.',
    cards: [
      { icon: ClockIcon, title: 'Menos Tempo Repetitivo', text: 'Geração de testes unitários, tradução de código e criação de documentação em segundos.' },
      { icon: LightbulbIcon, title: 'Mais Tempo para Inovação', text: 'Foco exclusivo na lógica de negócio, na experiência do usuário e em novas funcionalidades.' },
      { icon: DocumentTextIcon, title: 'Aliada no Aprendizado', text: 'Explica conceitos complexos ou trechos de código desconhecidos, superando o "bloqueio da tela em branco".' }
    ]
  },
  {
    id: 5,
    layout: 'three-column',
    title: 'As Grandes IAs – Seus Novos Colegas de Trabalho',
    chapter: 'Capítulo 2',
    subtitle: 'Três Ferramentas Essenciais para Agilidade Diária',
    cards: [
      { title: 'OpenAI (ChatGPT/GPT-4o)', text: 'O Canivete Suíço: Perfeito para rascunhos rápidos, prototipagem, e explicação imediata de conceitos. Use-o para depurar erros de console.' },
      { title: 'Google (Gemini)', text: 'O Integrador: Forte na integração com o ecossistema Google (Cloud, Firebase) e excelente para criação de testes automatizados e planos de estudo personalizados.' },
      { title: 'Claude (Anthropic)', text: 'O Detalhista: Ideal para revisão de código aprofundada (code review) e para trabalhar com bases de código maiores devido à sua janela de contexto expandida e foco em segurança.' }
    ]
  },
  {
    id: 6,
    layout: 'chapter',
    title: 'A Revolução Open-Source',
    subtitle: 'Assumindo o Controle: Privacidade, Custo Zero e Especialização',
    chapter: 'Capítulo 3',
    isNew: true
  },
  {
    id: 7,
    layout: 'three-column',
    title: 'O Poder de Executar Localmente',
    subtitle: 'Por que o Open-Source é um "Multiplicador de Força" diferente:',
    isNew: true,
    cards: [
      { title: 'Hugging Face: O "GitHub" dos Modelos', text: 'É o hub para encontrar, baixar e compartilhar modelos. A agilidade aqui é não reinventar a roda, mas sim usar um modelo pré-treinado pela comunidade.' },
      { title: 'Llama 3 & Mistral: Os "Concorrentes Locais"', text: 'São os modelos que você pode baixar e rodar na sua própria máquina. E Daí? Privacidade total, custo zero de API e velocidade máxima.' },
      { title: 'Fine-Tuning: A "Especialização"', text: 'É a capacidade de "especializar" um modelo. Você pode pegar o Llama 3 e treiná-lo adicionalmente apenas no seu repositório de código.' }
    ]
  },
  {
    id: 8,
    layout: 'list-image',
    title: 'Dicas Rápidas de Uso para Iniciantes',
    image: 'https://source.unsplash.com/random/800x600/?code,developer,desk',
    bullets: [
      { title: 'Superando o Erro de Console', text: 'Cole o erro do seu console no OpenAI/Gemini e peça uma explicação da causa raiz e uma sugestão de correção.' },
      { title: 'Plano de Estudos Personalizado', text: 'Peça ao Gemini para criar um cronograma de 30 dias para aprender uma nova tecnologia, com foco em projetos práticos.' },
      { title: 'Refatoração com Explicação', text: 'Envie um trecho de código "sujo" para o Claude e peça para refatorá-lo, exigindo uma explicação detalhada, passo a passo, de todas as mudanças feitas.' }
    ]
  },
  {
    id: 10,
    layout: 'three-column',
    title: 'Limitações e Pontos de Atenção',
    subtitle: 'Nenhuma ferramenta é perfeita. Use com sabedoria para evitar armadilhas.',
    cards: [
      { title: 'Alucinações', text: 'A IA pode "inventar" fatos ou código. A revisão humana é sempre indispensável, especialmente em lógica de negócio sensível.' },
      { title: 'Privacidade de Dados', text: 'Nunca cole código-fonte proprietário ou dados sensíveis em IAs públicas. Use modelos open-source locais para esses casos.' },
      { title: 'Viés (Bias)', text: 'Modelos são treinados com dados da internet e podem perpetuar vieses. Revise criticamente respostas, especialmente sobre pessoas ou grupos.' }
    ]
  },
  {
    id: 11,
    layout: 'three-column',
    title: 'Automação de Fluxos de Trabalho',
    subtitle: 'Transformando Tarefas Manuais em Fluxos Automáticos Inteligentes',
    chapter: 'Capítulo 4',
    cards: [
      { title: 'n8n: O Orquestrador Open Source', text: 'Plataforma de automação que conecta APIs, bancos de dados e serviços sem a necessidade de escrever código complexo. Automatize o deploy no Slack, backups ou processamento de formulários.' },
      { title: 'Google Opal: Criador de Mini-Apps', text: 'Permite criar rapidamente ferramentas internas para a equipe usando apenas linguagem natural (ex: um app que resume logs de erro). Agilidade máxima sem construir um frontend completo.' },
      { title: 'OpenAI Agent Kit: A Fábrica de Agentes', text: 'Construa Agentes de IA autônomos que tomam decisões e executam tarefas. Crie softwares que monitoram o código, executam testes ou gerenciam a infraestrutura de forma inteligente.' }
    ]
  },
  {
    id: 12,
    layout: 'flow-diagram',
    title: 'Como a Automação Acelera Sua Carreira',
    paragraphs: ['Ao utilizar orquestradores e agentes, o desenvolvedor iniciante pode começar a trabalhar com arquiteturas de sistema mais complexas e sofisticadas muito mais cedo, focando no "o quê" em vez do "como" da integração manual.'],
    cards: [
      { icon: CodeBracketIcon, title: 'Coding Manual', text: '' },
      { icon: ServerIcon, title: 'Sistemas Automatizados', text: '' },
      { icon: PaperAirplaneIcon, title: 'Entrega Rápida', text: '' }
    ]
  },
  {
    id: 13,
    layout: 'chapter',
    title: 'O Ritmo Alucinante',
    subtitle: 'O Chão Está se Movendo: O que mudou nos últimos 6 meses e o que vem por aí.',
    chapter: 'Capítulo 5',
    isNew: true
  },
  {
    id: 14,
    layout: 'list-image',
    title: 'A Revolução Multimodal em Tempo Real',
    paragraphs: ['O fim do "Texto-para-Texto". A IA agora VÊ, OUVE e FALA. GPT-4o e Gemini 1.5 Pro são modelos multimodais nativos.'],
    isNew: true,
    image: 'https://source.unsplash.com/random/800x600/?multimodal,vision,audio',
    bullets: [
      { title: 'O Fim do "Mock"', text: 'Mostre um desenho ou um layout do Figma para a IA e peça o código (HTML/React/Flutter).' },
      { title: 'Debug Assistido por Visão', text: 'Mostre um vídeo de um bug acontecendo no celular e pergunte: "Por que isso está quebrando?"' },
      { title: 'Pair Programming Real', text: 'Fale com seu editor em tempo real. "Explique esta função... agora refatore-a... agora rode os testes."' }
    ]
  },
  {
    id: 15,
    layout: 'two-column',
    title: 'O Futuro Imediato: O Agente Autônomo',
    subtitle: 'A IA vai parar de sugerir e começar a FAZER.',
    isNew: true,
    paragraphs: [
      "Até agora, usamos IA como um 'Copiloto' (ele sugere). O próximo passo é o 'Agente' (ele dirige).",
      "O \"Dev Estagiário\" de IA: Você vai pedir: \"Crie a feature de login completa: crie a branch, escreva o código, gere os testes, abra o PR e me marque no Slack para revisão.\"",
      "Seu trabalho vira gerenciar uma equipe de Agentes de IA."
    ],
    image: 'https://source.unsplash.com/random/800x600/?robot,automation,future'
  },
  {
    id: 16,
    layout: 'two-column',
    title: 'A Próxima Fronteira: GPT-5 e Gemini 2.5',
    subtitle: 'O que esperamos é o salto do "Raciocínio" e da "Agência".',
    isNew: true,
    paragraphs: [
      '**Ontem (GPT-4o):** "Me dê o código para um formulário de login em React."',
      '**Hoje (GPT-5):** "A métrica de conversão da nossa tela de login caiu 10%. Analise a base de código, identifique os gargalos de UX e gere 3 Pull Requests com testes A/B para corrigir."'
    ],
    image: 'https://source.unsplash.com/random/800x600/?brain,connection,network'
  },
  {
    id: 17,
    layout: 'bullet-image',
    title: 'A Mentalidade do Programador Ágil',
    paragraphs: ['A IA transforma o desenvolvedor de um mero escritor de sintaxe para um engenheiro de prompts e orquestrador de sistemas. O valor agora reside na curadoria de soluções.'],
    image: 'https://source.unsplash.com/random/1000x400/?mind,keyboard,code',
    bullets: [
        { text: 'A IA é um Multiplicador de Força, não um atalho. Ela amplifica suas habilidades existentes.' },
        { text: 'A agilidade vem de saber o que perguntar (o prompt certo) e como automatizar (o fluxo de trabalho).' },
        { text: 'Migre seu foco de escrever código para Orquestrar Sistemas e Gerenciar Agentes.' }
    ]
  },
  {
    id: 18,
    layout: 'call-to-action',
    title: 'Chamada para Ação: O Desafio da Automação',
    subtitle: 'Seja um Engenheiro de Fluxos, não um Digitor de Código.',
    cards: [
      { title: '1. Identifique a Repetição', text: 'Escolha uma tarefa que você faz manualmente toda semana: geração de relatórios, monitoramento de logs, ou testes de regressão simples.' },
      { title: '2. Crie Seu Primeiro Agente', text: 'Use n8n, Opal, ou um script gerado por ChatGPT/Gemini para automatizar essa única tarefa. Não precisa ser perfeito.' },
      { title: '3. Meça o Impacto', text: 'Calcule o tempo que você economizou. Essa é a sua primeira vitória de agilidade com IA.' }
    ]
  },
  {
    id: 19,
    layout: 'next-steps',
    title: 'Próximos Passos',
    subtitle: 'A IA está pronta. E você?',
    image: 'https://source.unsplash.com/random/500x500/?robot,handshake,partnership',
    paragraphs: ['O futuro do desenvolvimento é colaborativo. Aproveite essas ferramentas para impulsionar sua carreira e focar no que realmente importa: a entrega de valor.'],
    bullets: [
        { title: 'Aprender o Prompting:', text: 'Domine a arte de dar instruções claras e detalhadas às IAs.' },
        { title: 'Estudar Orquestração:', text: 'Entenda como conectar sistemas (APIs e automação de workflow).' }
    ]
  },
  {
    id: 20,
    layout: 'final',
    title: 'Considerações finais.',
    subtitle: 'Bebam água, pois é melhor uma pedra no meio do caminho do que uma nos rins!',
    paragraphs: []
  },
  {
    id: 21,
    layout: 'contact',
    title: 'ISSO É TUDO PESSOAL!',
    qrCodes: [
        { title: 'Linkedin' },
        { title: 'Canal Youtube HOUSE.JS' },
        { title: 'Comunidade House JS' }
    ]
  }
];