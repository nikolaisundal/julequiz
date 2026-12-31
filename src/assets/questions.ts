type Question = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  playerChoiceIndex: number | undefined;
};

export const questions: Question[] = [
  {
    id: crypto.randomUUID(),
    prompt: "Hva er hovedstaden på Cuba?",
    options: ["Santiago de Cuba", "Havana", "Santo Domingo", "San Juan"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hvordan uttales «Munch» ifølge Edvard Munchs familie?",
    options: ["«Monk» med o-lyd", "«Mønsj» som munch på engelsk", "«Månk» med å-lyd", "«Munk» med u-lyd"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva heter børs- og finansgaten i New York?",
    options: ["Wall Street", "Fifth Avenue", "Broadway", "Madison Avenue"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva het Tors hammer?",
    options: ["Trollhammaren", "Gungne", "Mjølner", "Draupne"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva er en autodidakt?",
    options: ["En som er selvlært", "En selvkjørende bil", "En som er født med perfekt gehør", "En automatisk oversetter"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hvem i gresk mytologi ble forelsket i sitt eget speilbilde?",
    options: ["Adonis", "Narcissus", "Icarus", "Apollo"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva er det maksimale antallet tippoldeforeldre et menneske kan ha?",
    options: ["2", "4", "8", "16"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Ingenting som å bli slått i arma etter å ha tatt BCG. Hva beskytter BCG-vaksinen mot?",
    options: ["Meslinger", "Stivkrampe", "Tuberkulose", "Polio"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hvor i landet kommer DDE fra?",
    options: ["Tiller", "Namsos", "Steinkjer", "Levanger"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hvilket vesen sier «Mrrglglglgl»?",
    options: ["Murloc", "Kobold", "Gnoll", "Troll"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hvilken artist går under tilnavnet «The Boss»?",
    options: ["Elvis Presley", "Petter Wavold", "Bruce Springsteen", "Jon Bon Jovi"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hvilket organ rammes av myopi?",
    options: ["Øret", "Hjertet", "Lungene", "Øyet"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva slags vesen er en guppy?",
    options: ["En akvariefisk", "En groupie med dysleksi", "En gnager", "En papegøye"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva kalles de to korteste sidene i en rettvinklet trekant?",
    options: ["Hypotenusene", "Katetene", "Cosinusene", "Perpendikulærene"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva er klengenavnet til bokseren Ole Klemetsen?",
    options: ["Majonesen", "Knusern", "Lukkøye", "Hammeren"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Paven snakker ofte om «Spiritus Sanctus». Hva betyr det på latin?",
    options: ["Den hellige sprit", "Den hellige stol", "Det hellige vann", "Den hellige ånd"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva er verdens mestselgende brus?",
    options: ["Fanta", "Coca-Cola", "Pepsi", "Julebrus"],
    answerIndex: 1,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "I 2026 ble det annonsert hvem som blir den nye James Bond. Hvem?",
    options: ["Robert Pattinson", "Nils Ole Oftebro", "Callum Turner", "Aaron Taylor-Johnson"],
    answerIndex: 0,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hvem grunnla Nidaros (Trondheim) i 997?",
    options: ["Olav den hellige", "Tore Hund", "Harald Hårfagre", "Olav Tryggvason"],
    answerIndex: 3,
    playerChoiceIndex: undefined,
  },
  {
    id: crypto.randomUUID(),
    prompt: "Hva kalles brettet kunstnere bruker for å blande maling?",
    options: ["Staffeli", "Lerret", "Palett", "Spatel"],
    answerIndex: 2,
    playerChoiceIndex: undefined,
  },
];