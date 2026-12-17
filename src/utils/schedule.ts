import type { ShootDay, Scene, CastMember, ScheduleEntry } from "../types";

const kindOrder = { crew: 0, cast: 1, scene: 2 };

export const buildSchedule = (
  shootday: ShootDay,
  scenes: Scene[],
  castMembers: CastMember[],
): ScheduleEntry[] => {
  const entries: ScheduleEntry[] = [];

  if (shootday.callTime) {
    entries.push({
      id: "crew-call",
      time: shootday.callTime,
      kind: "crew",
      title: "Crew Call",
      subtitle: "Everyone on set.",
    });
  };

  scenes.forEach((scene) => {
    entries.push({
      id: scene.id,
      time: scene.time,
      kind: "scene",
      title: `Scene ${scene.number}`,
      subtitle: scene.description,
    });
  });

  castMembers.forEach((member) => {
    entries.push({
      id: member.id,
      time: member.time,
      kind: "cast",
      title: member.name,
      subtitle: `as ${member.character}`,
    });
  });

  return entries.sort((a, b) => {
    if (a.time !== b.time) return a.time < b.time ? -1 : 1;
    return kindOrder[a.kind] - kindOrder[b.kind];
  });
};

export const formatDate = (isoDate: string): string => {
  if (!isoDate) return "Date not set";
  const date = new Date(`${isoDate}T00:00`);
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};