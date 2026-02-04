import { jobs } from '../../Data/Jobs'
import { Link } from "react-router-dom";
import styles from "./Home.module.css";
const Home = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Availabel Jobs</h1>
      <div className={styles.jobcontainer}>
        {
          jobs.map((job) => (
            <div className={styles.jobCard} key={job.id}>
              <h2 className={styles.jobTitle}>{job.title}</h2>
              <p className={styles.company}>{job.company}</p>
              <p className={styles.description}>{job.description}</p>
              <Link className={styles.view} to={`/job/${job.id}`}>
                View Details.....
              </Link>
              <Link className={styles.apply} to={`/apply/${job.id}`}>
                Apply Now
              </Link>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Home
