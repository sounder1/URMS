import { useEffect, useState } from "react";
import { getRakes, getWagons } from "./api/api";
import "./rakeList.css";

function Rake() {
  const [rakes, setRakes] = useState([]);
  const [wagons, setWagons] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const rakeData = await getRakes();
      const wagonData = await getWagons();
      setRakes(rakeData);
      setWagons(wagonData);
    } catch (err) {
      console.error("API Error", err);
    }
  };

  const getWagonCount = (rakeId) =>
    wagons.filter((w) => w.rake_id === rakeId).length;

  return (
    <div className="container">
      <h2>Rake Management</h2>

      <div className="table">
        <div className="table-header">
          <span>RAKE / FNR</span>
          <span>ROUTE</span>
          <span>STATUS</span>
          <span>ETA</span>
          <span>ACTION</span>
        </div>

        {rakes.map((rake) => (
          <div className="table-row" key={rake.sys_id}>
            <div>
              <a className="fnr">{rake.fnr_number}</a>
              <div className="sub">
                {getWagonCount(rake.sys_id)} wagons
              </div>
              <div className="sub">Coal</div>
            </div>

            <div>
              <strong>{rake.source}</strong>
              <div className="sub">→ {rake.destination}</div>
            </div>

            <div>
              <span
                className={`status ${
                  rake.status === "Reached"
                    ? "reached"
                    : "departed"
                }`}
              >
                {rake.status}
              </span>
            </div>

            <div>
              <div>{rake.eta_date}</div>
              <div className="sub">{rake.eta_time}</div>
            </div>

            <div>
              {rake.status === "Reached" ? (
                <button className="btn primary">
                  ▶ Start Unloading
                </button>
              ) : (
                <button className="btn outline">
                  View Details →
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Rake;
