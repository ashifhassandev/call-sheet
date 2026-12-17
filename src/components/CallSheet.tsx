import type { ShootDay, Scene, CastMember } from "../types";
import { buildSchedule, formatDate } from "../utils/schedule";

type CallSheetProps = {
  shootDay: ShootDay;
  scenes: Scene[];
  castMembers: CastMember[];
};

const CallSheet = ({ shootDay, scenes, castMembers }: CallSheetProps) => {
  const schedule = buildSchedule(shootDay, scenes, castMembers);

  return (
    <div>
      <header className="sheet-header">
        <h1>{shootDay.location || "Location not set"}</h1>
        <p>{formatDate(shootDay.date)}</p>
        {shootDay.callTime && (
          <span className="call-badge">
            General call <strong>{shootDay.callTime}</strong>
          </span>
        )}
      </header>

      {schedule.length === 0 ? (
        <p className="empty-text">
          Nothing scheduled yet. Open Edit to add scenes and cast.
        </p>
      ) : (
        <ul className="timeline">
          {schedule.map((entry) => (
            <li key={entry.id} className={`timeline-row ${entry.kind}`}>
              <span className="timeline-time">{entry.time}</span>
              <span>
                <strong>{entry.title}</strong>
                <small>{entry.subtitle}</small>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CallSheet;