import React, { useMemo, useState } from "react";
import PageLayout from "./components/PageLayout.jsx";

export default function CPUSchedulingPage() {
  const [arrivalTime, setArrivalTime] = useState("");
  const [burstTime, setBurstTime] = useState("");
  // using inline inputs (arrivalTime, burstTime)
  const [queue, setQueue] = useState([]);
  const [previousQueue, setPreviousQueue] = useState(null);
  const [error, setError] = useState("");

  // FCFS scheduling by arrival time -> compute start / waiting / completion / turnaround
  const enrichedQueue = useMemo(() => {
    if (!queue.length) return [];
    let elapsed = 0;
    const sorted = [...queue].sort((a, b) => a.arrival - b.arrival);
    return sorted.map((job) => {
      const start = Math.max(elapsed, job.arrival);
      const waiting = Math.max(0, start - job.arrival);
      const completion = start + job.burst;
      const turnaround = completion - job.arrival;
      elapsed = completion;
      return { ...job, start, waiting, completion, turnaround };
    });
  }, [queue]);

  const averages = useMemo(() => {
    if (!enrichedQueue.length) {
      return { waiting: 0, turnaround: 0 };
    }
    const totalWaiting = enrichedQueue.reduce((sum, job) => sum + job.waiting, 0);
    const totalTurn = enrichedQueue.reduce(
      (sum, job) => sum + (job.waiting + job.burst),
      0
    );
    return {
      waiting: (totalWaiting / enrichedQueue.length).toFixed(2),
      turnaround: (totalTurn / enrichedQueue.length).toFixed(2),
    };
  }, [enrichedQueue]);

  const handleAdd = (event) => {
    event?.preventDefault?.();
    const parsedArrival = Number(arrivalTime);
    const parsedBurst = Number(burstTime);

    if (parsedArrival < 0 || parsedBurst <= 0 || Number.isNaN(parsedArrival) || Number.isNaN(parsedBurst)) {
      setError("Please enter valid non-negative arrival and positive burst times.");
      return;
    }

    // Automatically name processes P1, P2, ...
    const nextName = `P${queue.length + 1}`;
    setQueue((prev) => [...prev, { name: nextName, arrival: parsedArrival, burst: parsedBurst }]);
    setArrivalTime("");
    setBurstTime("");
    setError("");
    setPreviousQueue(null);
  };

  // no modal helper — inline inputs used

  const handleReset = () => {
    if (!queue.length) return;
    setPreviousQueue(queue);
    setQueue([]);
    setError("");
    // stop any animation (no-op now)
  };

  const handleRemove = (name) => {
    setQueue((prev) => prev.filter((job) => job.name !== name));
    setPreviousQueue(null);
    // stop any animation (no-op now)
  };

  const handleUndo = () => {
    if (!previousQueue?.length) return;
    setQueue(previousQueue);
    setPreviousQueue(null);
  };

  return (
    <PageLayout activePath="/cpu-scheduling">
      <h1 className="page-title" style={{ textAlign: "center", margin: "1.6rem 0" }}>
        First Come First Served (FCFS)
      </h1>

      <div className="scheduling-card">
        <p className="eyebrow">CPU Scheduling</p>
        <h2>Add Processes</h2>
        <p className="lede" style={{ textAlign: "center", marginTop: 0 }}>
          Enter arrival time and burst time (AT/BT) for processes — add them in the
          order they arrive, then visualize FCFS execution.
        </p>

        <form className="scheduler-form" onSubmit={handleAdd}>
          <label className="input-field">
            <span>Arrival Time (AT)</span>
            <input
              type="number"
              placeholder="Arrival Time (AT)"
              min="0"
              value={arrivalTime}
              onChange={(event) => setArrivalTime(event.target.value)}
            />
          </label>

          <label className="input-field">
            <span>Burst Time (BT)</span>
            <input
              type="number"
              placeholder="Burst Time (BT)"
              min="1"
              value={burstTime}
              onChange={(event) => setBurstTime(event.target.value)}
            />
          </label>

          <button type="submit" className="add-square" aria-label="Add process">
            <div className="plus">+</div>
            <div className="add-text">Add</div>
          </button>
        </form>
        {error ? <p className="form-error">{error}</p> : null}

        <div className="queue-header">
          <div>
            <h2>Ready Queue</h2>
            <p>{queue.length || "No"} process(es) in FCFS order</p>
          </div>
          {queue.length ? (
            <button className="ghost-btn" type="button" onClick={handleReset}>
              Clear Queue
            </button>
          ) : null}
        </div>

        {previousQueue?.length ? (
          <div className="undo-banner">
            <span>Queue cleared. Want it back?</span>
            <button type="button" className="ghost-btn" onClick={handleUndo}>
              Undo Clear
            </button>
          </div>
        ) : null}

        <div className="queue-table">
          <div className="table-row table-head">
            <span>Process</span>
            <span>Arrival</span>
            <span>Burst</span>
            <span>Waiting</span>
            <span>Completion</span>
            <span>Action</span>
          </div>
          {enrichedQueue.length ? (
            enrichedQueue.map((job) => (
              <div key={job.name} className="table-row">
                <span>{job.name}</span>
                <span>{job.arrival}</span>
                <span>{job.burst}</span>
                <span>{job.waiting}</span>
                <span>{job.completion}</span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleRemove(job.name)}
                  aria-label={`Remove ${job.name}`}
                >
                  ✕
                </button>
              </div>
            ))
          ) : (
            <p className="empty-state">No processes added yet. Add one above!</p>
          )}
        </div>

        {enrichedQueue.length ? (
          <div className="metrics">
            <div>
              <span>Average Waiting Time</span>
              <strong>{averages.waiting}</strong>
            </div>
            <div>
              <span>Average Turnaround</span>
              <strong>{averages.turnaround}</strong>
            </div>
            <div>
              <span>Total Burst Time</span>
              <strong>
                {enrichedQueue.reduce((sum, job) => sum + job.burst, 0)} units
              </strong>
            </div>
          </div>
        ) : null}

        {/* controls removed (visualize/reset) */}

        {/* end scheduling-card */}
      </div>

      {/* Gantt chart removed */}

      {/* Results row: Process Details and Average Values */}
      <div className="results-row">
        <div className="details-card">
          <h3>Process Details</h3>
          <table className="details-table">
            <thead>
              <tr>
                <th>P</th>
                <th>AT</th>
                <th>BT</th>
                <th>CT</th>
                <th>TAT</th>
                <th>WT</th>
              </tr>
            </thead>
            <tbody>
              {enrichedQueue.map((j) => (
                <tr key={j.name}>
                  <td>{j.name}</td>
                  <td>{j.arrival}</td>
                  <td>{j.burst}</td>
                  <td>{j.completion}</td>
                  <td>{j.turnaround}</td>
                  <td>{j.waiting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="averages-card">
          <h3 style={{ textAlign: 'center' }}>Average Values</h3>
          <div className="avg-grid">
            <div>
              <div className="muted">Average Turnaround Time</div>
              <div className="big-number">{averages.turnaround}</div>
            </div>
            <div>
              <div className="muted">Average Waiting Time</div>
              <div className="big-number">{averages.waiting}</div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

