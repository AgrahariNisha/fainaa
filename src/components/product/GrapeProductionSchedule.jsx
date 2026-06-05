import { grapeScheduleSections } from "../../data/grapeProductionSchedule";
import "../../styles/grape-schedule.css";

function GrapeCell({ active, color }) {
  return (
    <td className={`grape-schedule__cell${active ? " grape-schedule__cell--on" : ""}`}>
      {active && (
        <span
          className={`grape-schedule__grape grape-schedule__grape--${color}`}
          aria-hidden="true"
        />
      )}
    </td>
  );
}

function ScheduleTable({ section }) {
  const activeSet = (weeks) => new Set(weeks);

  return (
    <div className={`grape-schedule__block grape-schedule__block--${section.theme}`}>
      <div className="grape-schedule__scroll">
        <table className="grape-schedule__table">
          <thead>
            <tr>
              <th className="grape-schedule__th grape-schedule__th--label">Varieties</th>
              <th className="grape-schedule__th grape-schedule__th--label">Type</th>
              <th
                className="grape-schedule__th grape-schedule__th--weeks"
                colSpan={section.weeks.length}
              >
                Production Weeks
              </th>
            </tr>
            <tr>
              <th className="grape-schedule__th grape-schedule__th--corner" colSpan={2} />
              {section.weeks.map((w) => (
                <th key={w} className="grape-schedule__th grape-schedule__th--num">
                  {w}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row) => {
              const active = activeSet(row.activeWeeks);
              return (
                <tr key={row.variety}>
                  <td className="grape-schedule__variety">{row.variety}</td>
                  <td className="grape-schedule__type">{row.type}</td>
                  {section.weeks.map((w) => (
                    <GrapeCell
                      key={w}
                      active={active.has(w)}
                      color={section.grapeColor}
                    />
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function GrapeProductionSchedule() {
  return (
    <section className="grape-schedule" aria-labelledby="grape-schedule-heading">
      <h2 id="grape-schedule-heading" className="grape-schedule__title">
        Grape Production Schedule
      </h2>
      <p className="grape-schedule__subtitle">
        Variety-wise availability across production weeks for export planning.
      </p>
      {grapeScheduleSections.map((section) => (
        <ScheduleTable key={section.id} section={section} />
      ))}
    </section>
  );
}
