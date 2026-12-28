export const AREAS = ["Código", "Design", "Conteúdo"] as const;

export type Area = (typeof AREAS)[number];

export type Contributor = {
  name: string;
  username: string;
  avatarUrl: string;
  role: string;
  areas: Area[];
  isMaintainer?: boolean;
};

export const contributors: Contributor[] = [
  {
    name: "Lucas Lima",
    username: "ilucaslima",
    avatarUrl: "https://avatars.githubusercontent.com/u/167167412?v=4",
    role: "Criador do projeto",
    areas: ["Código", "Design"],
    isMaintainer: true,
  },
  {
    name: "Lucas Rocha",
    username: "lucaspy2215",
    avatarUrl: "https://avatars.githubusercontent.com/u/229401267?v=4",
    role: "Base do front-end",
    areas: ["Código"],
  },
];
