import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styles from "./Applications.module.css";

const Applications = () => {
  const applications = useSelector((state) => state.applications);

  if (!applications || applications.length === 0) {
    return (
      <div className={styles.empty}>
        <h2>No applications submitted yet</h2>
        <p>Apply for a job to see your applications here.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Submitted Applications</h1>

      <div className={styles.list}>
        {applications.map((app) => (
          <div key={app.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3>{app.applicantName}</h3>
              <span className={styles.jobId}>Job ID: {app.jobId}</span>
            </div>

            <div className={styles.cardBody}>
              <p>
                <strong>Experience:</strong> {app.experience} years
              </p>
              <p>
                <strong>Skills:</strong> {app.skills.join(", ")}
              </p>
            </div>

            <div className={styles.cardFooter}>
              <Link to={`/applications/${app.id}`}>
                <button className={styles.viewBtn}>View Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applications;
