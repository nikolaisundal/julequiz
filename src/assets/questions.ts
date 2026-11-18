type Question = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  playerChoiceIndex: number | undefined;
};

export const questions: Question[] = [
  // 1. Knut
  {
    id: crypto.randomUUID(),
    prompt: "Fra hvilket land kommer kampsporten taekwondo?",
    options: ["Japan", "Kina", "Sør-Korea", "Thailand"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  // 2. Kim
  {
    id: crypto.randomUUID(),
    prompt: "Hva heter broren til den italienske rørleggeren Mario?",
    options: ["Luigi", "Vecchio", "Leonardo", "Pancetta"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // 3. Thoa
  {
    id: crypto.randomUUID(),
    prompt: "Hva er arkene laget av når man lager vietnamesiske vårruller/sommerruller?",
    options: ["Hvetemel", "Maismel", "Potetmel", "Rismel"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // 4. Lene
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken norsk sjokoladefabrikk holder til i Trondheim?",
    options: ["Freia", "Nidar", "Brynild", "Cloetta"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // 5. Eva
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken hunderase regnes som verdens minste?",
    options: ["Chihuahua", "Pomeranian", "Yorkshire terrier", "Mops"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // 6. Alex
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken side av skipet er babord?",
    options: ["Høyre", "Foran", "Venstre", "Bak"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  // 7. Jean
  {
    id: crypto.randomUUID(),
    prompt: "Hvordan sier man «katt» på fransk?",
    options: ["Chien", "Cheval", "Oiseau", "Chat"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // 8. Ine
  {
    id: crypto.randomUUID(),
    prompt: "I 2012 fikk birøktere i Alsace i Frankrike en overraskelse etter at biene deres hadde funnet avfall fra M&M's-produksjon ved et biogassanlegg i nærheten. Hva skjedde?",
    options: ["Biene døde ganske fort", "Biene laget blå og grønn honning", "Biene fikk blå og grønne striper", "Biene begynte å lage honning med sjokoladesmak"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // 9. Trym
  {
    id: crypto.randomUUID(),
    prompt: "Fra hvilket land kommer mesteparten av snusen som selges i Norge?",
    options: ["Danmark", "Finland", "Sverige", "Norge"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  // 10. CV
  {
    id: crypto.randomUUID(),
    prompt: "Hva heter hovedstaden i Kroatia?",
    options: ["Brüssel", "Sarajevo", "Ljubljana", "Zagreb"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // 11. AraM
  {
    id: crypto.randomUUID(),
    prompt: "Hva kalles slaget i boksing der man slår oppover, gjerne mot haken?",
    options: ["Uppercut", "Jab", "Hook", "Cross"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // 12. Sara
  {
    id: crypto.randomUUID(),
    prompt: "Hva er den største byen i Agder?",
    options: ["Arendal", "Kristiansand", "Grimstad", "Kristiansund"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // 13. Tone
  {
    id: crypto.randomUUID(),
    prompt: "Hvis man bytter om fargene i Røde Kors-flagget, får man flagget til hvilket land?",
    options: ["Danmark", "England", "USA", "Sveits"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // 14. Kjærsti
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken av disse strendene ligger på Lade?",
    options: ["Hansbakkfjæra", "Øysand", "Korsvika", "Grilstadfjæra"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  // 15. Veronika
  {
    id: crypto.randomUUID(),
    prompt: "Hvordan sier man «hva er klokka?» på vefsning (dialekten som blant annet snakkes i Mosjøen)?",
    options: ["«Ka e klekko?»", "«Ke e klåkko?»", "«Kva er klukkjo?»", "«Ka e klokka, kiz?»"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // 16. Christina
  {
    id: crypto.randomUUID(),
    prompt: "Den antikke poeten Sapfo skrev kjærlighetsdikt til kvinner. Hun bodde på øya Lesbos. Hvilket land tilhører øya?",
    options: ["Hellas", "Italia", "Tyrkia", "Kroatia"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  // 17. Ann Kristin
  {
    id: crypto.randomUUID(),
    prompt: "Hvordan lagde man som regel pizzasaus til hjemmelaget pizza på 80-tallet?",
    options: ["Brukte bare ketsjup", "Kjøpte Peppes-saus fra butikken", "Blandet tomatpuré med vann", "Moste San Marzano- eller pomodorotomater med hendene"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  // 18. Tina
  {
    id: crypto.randomUUID(),
    prompt: "Hvor kommer du hvis du ringer 112?",
    options: ["Brann- og redningsvesenets nødmeldesentral", "Akuttmedisinsk kommunikasjonssentral", "Politiets sentralbord", "Politiets operasjonssentral"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  // 19. Adrian
  {
    id: crypto.randomUUID(),
    prompt: "Hva er verdens største hav?",
    options: ["Atlanterhavet", "Stillehavet", "Indiahavet", "Nordishavet"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  // 20. Berit
  {
    id: crypto.randomUUID(),
    prompt: "Stabburet har nylig endret oppskriften på Stabbur-Makrell (makrell i tomat). Hva har de gjort?",
    options: ["Mindre fisk og mer sukker", "Mer fisk og mindre sukker", "Byttet makrell med sild", "Fjernet tomatsausen og lansert makrell i olje"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
];