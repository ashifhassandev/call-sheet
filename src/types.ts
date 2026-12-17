export type ShootDay = { date: string; location: string; callTime: string };

export type Scene = {
  id: string;
  number: string;
  description: string;
  time: string;
};
export type NewScene = Omit<Scene, "id">;

export type CastMember = {
  id: string;
  name: string;
  character: string;
  time: string;
};
export type NewCastMember = Omit<CastMember, "id">;

export type ScheduleEntry = {
  id: string;
  time: string;
  kind: "crew" | "cast" | "scene";
  title: string;
  subtitle: string;
};

export type ListItem = {
  id: string;
  time: string;
  title: string;
  subtitle: string;
};