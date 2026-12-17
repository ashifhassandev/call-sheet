import type { ShootDay } from "../types";

type ShootDayProps = {
  shootDay: ShootDay;
  onShootDayUpdate: (updatedDay: ShootDay) => void;
};

const DayForm = ({ shootDay, onShootDayUpdate }: ShootDayProps) => {
  const handleLocationChange = (newLocation: string) => {
    onShootDayUpdate({ ...shootDay, location: newLocation });
  };

  const handleDateChange = (newDate: string) => {
    onShootDayUpdate({ ...shootDay, date: newDate });
  };

  const handleCallTimeChange = (newCallTime: string) => {
    onShootDayUpdate({ ...shootDay, callTime: newCallTime });
  };

  return (
    <section className="card">
      <h2>Shoot day</h2>

      <div className="form-grid">
        <label className="full-width">
          Location
          <input
            type="text"
            value={shootDay.location}
            onChange={(event) => handleLocationChange(event.target.value)}
            placeholder="Blue Door Café, Fort Kochi"
          />
        </label>

        <label>
          Date
          <input
            type="date"
            value={shootDay.date}
            onChange={(event) => handleDateChange(event.target.value)}
          />
        </label>

        <label>
          General call time
          <input
            type="time"
            value={shootDay.callTime}
            onChange={(event) => handleCallTimeChange(event.target.value)}
          />
        </label>
      </div>
    </section>
  );
};

export default DayForm;