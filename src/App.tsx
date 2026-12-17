import { useState } from "react";
import DayForm from "./components/DayForm";
import SceneForm from "./components/SceneForm";
import CastForm from "./components/CastForm";
import ItemList from "./components/ItemList";
import CallSheet from "./components/CallSheet";
import { createId } from "./utils/id";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type {
  ShootDay,
  Scene,
  NewScene,
  CastMember,
  NewCastMember,
  ListItem,
} from "./types";

type View = "sheet" | "edit";

const App = () => {
  const [view, setView] = useState<View>("sheet");
  const [shootDay, setShootDay] = useLocalStorage<ShootDay>("callsheet-day", {
    date: "",
    location: "",
    callTime: "",
  });
  const [scenes, setScenes] = useLocalStorage<Scene[]>("callsheet-scenes", []);
  const [castMembers, setCastMembers] = useLocalStorage<CastMember[]>(
    "callsheet-cast",
    []
  );

  const handleSceneAdd = (newScene: NewScene) => {
    const sceneWithId: Scene = { ...newScene, id: createId() };
    setScenes([...scenes, sceneWithId]);
  };

  const handleSceneRemove = (sceneId: string) => {
    setScenes(scenes.filter((scene) => scene.id !== sceneId));
  };

  const handleCastMemberAdd = (newCastMember: NewCastMember) => {
    const castMemberWithId: CastMember = {
      ...newCastMember,
      id: createId(),
    };
    setCastMembers([...castMembers, castMemberWithId]);
  };

  const handleCastMemberRemove = (castMemberId: string) => {
    setCastMembers(castMembers.filter((member) => member.id !== castMemberId));
  };

  const sceneListItems: ListItem[] = scenes.map((scene) => ({
    id: scene.id,
    time: scene.time,
    title: `Scene ${scene.number}`,
    subtitle: scene.description,
  }));

  const castListItems: ListItem[] = castMembers.map((member) => ({
    id: member.id,
    time: member.time,
    title: member.name,
    subtitle: `as ${member.character}`,
  }));

  return (
    <main>
      <div className="tab-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={view === "sheet"}
          onClick={() => setView("sheet")}
        >
          Call sheet
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "edit"}
          onClick={() => setView("edit")}
        >
          Edit
        </button>
      </div>

      {view === "sheet" ? (
        <CallSheet
          shootDay={shootDay}
          scenes={scenes}
          castMembers={castMembers}
        />
      ) : (
        <>
          <DayForm shootDay={shootDay} onShootDayUpdate={setShootDay} />

          <SceneForm onSceneAdd={handleSceneAdd} />
          <ItemList
            heading="Scenes"
            items={sceneListItems}
            onItemRemove={handleSceneRemove}
          />

          <CastForm onCastMemberAdd={handleCastMemberAdd} />
          <ItemList
            heading="Cast"
            items={castListItems}
            onItemRemove={handleCastMemberRemove}
          />
        </>
      )}
    </main>
  );
};

export default App;