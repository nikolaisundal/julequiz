type Question = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  playerChoiceIndex: number | undefined;
};

export const questions: Question[] = [
  // Torri
  {
    id: crypto.randomUUID(),
    prompt: "Hva er den lengste delen av fordøyelseskanalen?",
    options: ["Spiserøret", "Tynntarmen", "Tykktarmen", "Magesekken"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // Sund
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken del av øyet blir uklar ved grå stær?",
    options: ["Linsen", "Hornhinnen", "Netthinnen", "Iris"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // Olav
  {
    id: crypto.randomUUID(),
    prompt: "Hva kalles en drone med 6 rotorer?",
    options: ["Trikopter", "Quadkopter", "Heksakopter", "Oktokopter"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  // Vegard
  {
    id: crypto.randomUUID(),
    prompt: "Hvilke farger har jordlederen?",
    options: ["Blå og hvit", "Brun og svart", "Rød og gul", "Gul og grønn"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // Morwen
  {
    id: crypto.randomUUID(),
    prompt: "Hvilket kjent vandretrofé får vinneren av sluttspillet i NHL?",
    options: ["Presidents' Trophy", "Stanley Cup", "Vince Lombardi Trophy", "Ryder Cup"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // Ytterbø
  {
    id: crypto.randomUUID(),
    prompt: "I hvilken by jobber Jo Nesbøs etterforsker Harry Hole?",
    options: ["Oslo", "Bergen", "Trondheim", "Stavanger"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // Jens
  {
    id: crypto.randomUUID(),
    prompt: "Hvilke to faktorer ganges for å beregne risiko?",
    options: ["Kostnad og tidsbruk", "Alder og erfaring", "Årsak og ansvar", "Sannsynlighet og konsekvens"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // Robert
  {
    id: crypto.randomUUID(),
    prompt: "Hva står VVS for?",
    options: ["Vann, vass og sanitær", "Varme, ventilasjon og sanitær", "Vann, vedlikehold og service", "Vann, varme og strøm"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // Sindre
  {
    id: crypto.randomUUID(),
    prompt: "Hvor gikk det store kvikkleireskredet i 1978?",
    options: ["Rissa", "Verdal", "Gjerdrum", "Alta"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // Fred
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken HTTP-kode får du når serveren ikke finner siden?",
    options: ["200", "423", "305", "404"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // Mamma
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken sauerase er mest kjent for å gi myk ull?",
    options: ["Spælsau", "Merinosau", "Gammelnorsk sau", "Suffolksau"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // T sølv
  {
    id: crypto.randomUUID(),
    prompt: "Hva het Oslo rett før byen skiftet navn i 1925?",
    options: ["Bjørgvin", "Nidaros", "Kristiania", "Viken"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  // T åse
  {
    id: crypto.randomUUID(),
    prompt: "Hva står AAP for?",
    options: ["Arbeidsavklaringspenger", "Alminnelig arbeidspensjon", "Arbeidsavhengig pensjon", "Avtalt arbeidspermisjon"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // T britt
  {
    id: crypto.randomUUID(),
    prompt: "Hvem spiller Maximus i «Gladiator» (2000)?",
    options: ["Brad Pitt", "Mel Gibson", "Joaquin Phoenix", "Russell Crowe"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // Marcus
  {
    id: crypto.randomUUID(),
    prompt: "Hva het Manchester Citys hjemmebane før Etihad?",
    options: ["Old Trafford", "Maine Road", "Goodison Park", "Highbury"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // Magnus
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken av disse er vanligvis sterkest?",
    options: ["Eau de parfum", "Eau de cologne", "Eau de toilette", "Body mist"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // Henrik
  {
    id: crypto.randomUUID(),
    prompt: "Hvilket land kommer Samsung fra?",
    options: ["Japan", "Kina", "Sør-Korea", "Taiwan"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
];