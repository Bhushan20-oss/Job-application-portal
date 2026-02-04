import { Link, useParams } from "react-router-dom";
import { jobs } from "../../Data/Jobs";
import styles from "./JobDetails.module.css";

const JobDetails = () => {
  const { id } = useParams();
  const job = jobs.find((job) => job.id === Number(id));

  if (!job) return <h2>Job not found</h2>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{job.title}</h1>
      <h3 className={styles.company}>{job.company}</h3>

      <p className={styles.description}>{job.description}</p>

      <p className={styles.info}>
        <strong>Requirements:</strong> {job.requirements}
      </p>

      <p className={styles.info}>
        <strong>Salary:</strong> {job.salary}
      </p>

      <Link to={`/apply/${job.id}`}>
        <button className={styles.applyButton}>Apply Now</button>
      </Link>

      <Link to="/" className={styles.backLink}>
          Back to Jobs
      </Link>
    </div>
  );
};

export default JobDetails;
