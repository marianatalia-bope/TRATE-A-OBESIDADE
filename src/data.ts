/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pillar, BenefitReason, Testimonial, FAQItem, QuizQuestion } from "./types";

export const HERO_COPY = {
  superHead: "Você não está sozinho(a). Cuidar da saúde do seu filho é um ato de amor, sem culpas ou cobranças.",
  headline: "O futuro e a saúde do seu filho começam em casa, através de um caminho prático, leve e feliz.",
  subHeadline: "Descubra o método focado em cultivar novos hábitos em família de forma gradual, sem sofrimento, sem brigas na mesa e absolutamente livre de dietas restritivas para a criança.",
  cta: "Quero Ajudar Meu Filho Agora",
  supportingText: "Acesso imediato • Conteúdo digital pensado com cuidado e respeito para famílias"
};

export const PILLARS_DATA: Pillar[] = [
  {
    id: 1,
    title: "Pilar 1: Entendendo as Causas e Sinais de Alerta",
    description: "Saiba identificar os gatilhos emocionais, rotinas silenciosas e comportamentos que impactam diretamente o peso e o bem-estar do seu filho.",
    benefits: [
      "Como diferenciar a fome física da fome emocional nas crianças",
      "Identificação de sinais de alerta no sono e ansiedade infantil",
      "O papel das telas na saciedade e alimentação passiva"
    ]
  },
  {
    id: 2,
    title: "Pilar 2: Alimentação Saudável em Família sem Brigas na Mesa",
    description: "Transforme a hora das refeições de um campo de batalha para um momento de prazer e conexão, inserindo alimentos nutritivos de forma natural.",
    benefits: [
      "Técnicas de transição suave de alimentos ultraprocessados para opções naturais",
      "Como lidar com a recusa alimentar sem punições ou chantagens emocionais",
      "Ideias de receitas simples e magnéticas que agradam o paladar infantil"
    ]
  },
  {
    id: 3,
    title: "Pilar 3: Atividade Física Divertida no Dia a Dia",
    description: "Incentive o movimento de maneira orgânica e alegre, tirando o foco da obrigação e trazendo a brincadeira ativa de volta ao cotidiano.",
    benefits: [
      "Estratégias amigáveis para reduzir o tempo de telas em até 50%",
      "Brincadeiras clássicas e dinâmicas de quintal ou apartamento",
      "Como tornar o exercício uma atividade desejada e compartilhada por todos"
    ]
  },
  {
    id: 4,
    title: "Pilar 4: Como Fortalecer a Autoestima da Criança no Processo",
    description: "Proteja a saúde mental e emocional do seu filho. Aprenda a falar sobre saúde e peso de forma construtiva e acolhedora, sem gerar traumas.",
    benefits: [
      "Comunicação livre de estigma: o que falar (e o que nunca falar) sobre o corpo",
      "Como blindar a criança contra o bullying escolar e comentários externos",
      "Práticas para valorizar o esforço e as pequenas conquistas da rotina"
    ]
  }
];

export const CONTRAST_REASONS: BenefitReason[] = [
  {
    title: "Linguagem simples e sem julgamentos",
    description: "Aqui não há espaço para culpa. Entendemos a rotina corrida das famílias modernas e oferecemos um tom acolhedor, focado em pequenas vitórias diárias."
  },
  {
    title: "Baseado em práticas de nutrição infantil saudável",
    description: "Direcionamento seguro com foco no desenvolvimento biológico e emocional correto para a infância, sem intervenções radicais ou fórmulas milagrosas."
  },
  {
    title: "Custo-benefício acessível para toda a família",
    description: "Menos que o valor de uma única consulta particular para obter um roteiro completo de mudança duradoura aplicável a todos em casa."
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    name: "Marcos Vinícius",
    role: "Pai do Lucas (9 anos)",
    ageOfChild: "9 anos",
    before: "Lucas passava de 6 a 7 horas diárias no tablet e se cansava subindo poucos degraus.",
    after: "Lucas agora pede para andar de bicicleta e nós estipulamos brincadeiras diárias juntos.",
    quote: "Ver o Pedro (Lucas) passar o dia todo no tablet me preocupava muito. O guia nos mostrou como fazer brincadeiras em casa que ele adora. Hoje ele corre, dorme muito melhor e está incrivelmente mais disposto!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Ana Cláudia",
    role: "Mãe da Sofia (7 anos)",
    ageOfChild: "7 anos",
    before: "Tinha medo de falar sobre peso com a Sofia e causar algum complexo alimentar.",
    after: "A Sofia passou a se interessar por frutas e verduras e fala sobre saúde com alegria.",
    quote: "Eu tinha muito medo de falar sobre peso com a Sofia e gerar algum trauma de infância. Com o material, aprendi a focar em saúde, energia e bem-estar. Ela se sente amada, confiante e já adotou hábitos ótimos com alegria!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Carolina e Roberto",
    role: "Pais da Beatriz (11 anos)",
    ageOfChild: "11 anos",
    before: "Alimentação desregulada, fast food constante e brigas diárias na mesa do jantar.",
    after: "Cozinhar virou atividade de sábado e o consumo de vegetais aumentou 3 vezes na casa.",
    quote: "Percebemos que não adiantava cobrar nossa filha se nós mesmos comíamos mal. Mudamos nossos próprios hábitos juntos, de forma leve. Perdemos peso em família e as refeições viraram momentos felizes de conexão!",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "Como vou receber o produto?",
    answer: "O envio é 100% digital e imediato. Assim que o pagamento for confirmado, você receberá em seu e-mail os dados de acesso para ler o guia completo em seu celular, tablet ou computador."
  },
  {
    question: "O conteúdo é indicado para qual faixa etária?",
    answer: "As estratégias de comunicação, dinâmicas de alimentação saudável e rotina ativa foram estruturadas principalmente para pais com crianças entre 3 e 12 anos de idade, fase de formação de comportamento."
  },
  {
    question: "Preciso levar meu filho a um médico mesmo assim?",
    answer: "Sim, com certeza. Nosso material é um guia educativo de apoio para auxiliar na implementação de hábitos diários mais saudáveis e suporte psicológico em família. Ele NÃO substitui, de forma alguma, a consulta presencial, o acompanhamento e o diagnóstico de um pediatra, nutricionista ou outro profissional de saúde qualificado."
  },
  {
    question: "Posso parcelar no cartão?",
    answer: "Sim! Você pode parcelar o valor de R$ 97,00 em até 12 vezes de apenas R$ 9,68 no cartão de crédito. Também oferecemos pagamento à vista via PIX com liberação imediata."
  },
  {
    question: "Por quanto tempo terei acesso ao material?",
    answer: "O seu acesso é vitalício! Uma vez adquirido, o conteúdo é seu para sempre. Você pode reler, aplicar no seu ritmo e rever as brincadeiras e receitas conforme seu filho for crescendo e se desenvolvendo."
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Quanto tempo, em média, seu filho passa em frente às telas (celular, TV, tablet, videogame) por dia?",
    options: [
      { text: "Menos de 1 hora — Ele equilibra bem com outras atividades", score: 3 },
      { text: "Entre 1 e 3 horas — Às vezes interfere nos deveres ou sono", score: 2 },
      { text: "Mais de 3 horas — É muito difícil tirá-lo da frente das telas", score: 1 }
    ]
  },
  {
    id: 2,
    question: "Como costuma ser a hora da refeição em família na sua casa?",
    options: [
      { text: "Momento calmo e alegre, com alimentos variados na mesa", score: 3 },
      { text: "Com alguma insistência, mas ele acaba comendo o básico", score: 2 },
      { text: "Sempre há brigas, choros ou barganhas para fazê-lo comer vegetais", score: 1 }
    ]
  },
  {
    id: 3,
    question: "Com que frequência seu filho pratica atividades físicas ativas (correr, brincar no parque, esportes)?",
    options: [
      { text: "Praticamente todos os dias — Tem muita energia e adora brincar fora", score: 3 },
      { text: "De 2 a 3 vezes por semana — Gosta, mas falta incentivo ou companhia", score: 2 },
      { text: "Raramente — Prefere jogos de videogame e repouso absoluto", score: 1 }
    ]
  },
  {
    id: 4,
    question: "Você sente segurança ao falar sobre alimentação, peso ou corpo com o seu filho?",
    options: [
      { text: "Sim, sei exatamente como abordar o assunto de forma positiva", score: 3 },
      { text: "Sinto alguma insegurança e evito para não chatear ou gerar traumas", score: 2 },
      { text: "Não sei como falar, tenho medo de magoá-lo ou incentivar distúrbios", score: 1 }
    ]
  }
];
