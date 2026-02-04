import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import styles from "./ApplicationDetails.module.css";

const ApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const application = useSelector((state) =>
    state.applications.find((app) => app.id === Number(id))
  );

  if (!application) {
    return <h2>Application not found</h2>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Application Summary</h1>

      <div className={styles.section}>
        <span className={styles.label}>Name</span>
        <div className={styles.value}>{application.applicantName}</div>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Experience</span>
        <div className={styles.value}>
          {application.experience} years
        </div>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Skills</span>
        <div className={styles.value}>
          {application.skills.join(", ")}
        </div>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Start Date</span>
        <div className={styles.value}>{application.startDate}</div>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Cover Letter</span>
        <div className={styles.coverLetter}>
          {application.coverLetter}
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button
          className={`${styles.button} ${styles.back}`}
          onClick={() => navigate("/applications")}
        >
          Back to Applications
        </button>

        <button
          className={`${styles.button} ${styles.edit}`}
          onClick={() =>
            navigate(`/apply/${application.jobId}?edit=${application.id}`)
          }
        >
          Edit Application
        </button>
      </div>
    </div>
  );
};

export default ApplicationDetails;
