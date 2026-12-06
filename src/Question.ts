export type Question = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  done: boolean;
};
export const question: Question[] = [
  {
    id: 1,
    question: "What track was added to the F1 circuit this year?",
    options: [
      "Las Vegas strip circuit",
      "Miami international autodrome",
      "Madring",
      "Yas Marina circuit",
    ],
    correctIndex: 2,
    done: false,
  },
  {
    id: 2,
    question: "Who has had the most wins this season?",
    options: [
      "Max Verstappen",
      "Kimi Antonelli",
      "Oscar Piastri",
      "Lewis Hamilton",
    ],
    correctIndex: 1,
    done: false,
  },
  {
    id: 3,
    question:
      "What track did they race on for the Bahrain gran prix this year?",
    options: [
      "Bahrain international circuit",
      "Algarve international circuit",
      "Sepang international ciruit",
      "Ain-Diab circuit",
    ],
    correctIndex: 2,
    done: false,
  },
  {
    id: 4,
    question: "Who won the opening race in Australia?",
    options: [
      "George Russel",
      "Lando Norris",
      "Charles Leclerc",
      "Isak Hadjar",
    ],
    correctIndex: 0,
    done: false,
  },
  {
    id: 5,
    question: "Who won the Miami sprint?",
    options: ["Carlos Sains", "George Russel", "Isak Hadjar", "Lando Norris"],
    correctIndex: 3,
    done: false,
  },
];
