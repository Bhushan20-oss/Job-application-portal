import React from "react";
import styles from "./Step3.module.css";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  addApplication,
  updateApplication,
} from "../../redux/applicationSlice";
const Step3 = ({ values, errors, back, jobId, handleChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const editId = params.get("edit");

  const tommorow= new Date();
  tommorow.setDate(tommorow.getDate()+1);
  const mindate= tommorow.toISOString().split("T")[0];
  const handleSubmit = () => {
    if (Object.keys(errors).length > 0) return;

    if (editId) {
      dispatch(
        updateApplication({
          id: Number(editId),
  jobId,
  applicantName: values.name,
  email: values.email,
  phone: values.phone,
  experience: values.experience,
  CurrentCompany: values.CurrentCompany,
  skills: values.skills,
  coverLetter: values.coverLetter,
  startDate: values.startDate,
        }),
      );
    } else {
dispatch(
  addApplication({
     jobId,
  applicantName: values.name,
  email: values.email,
  phone: values.phone,
  experience: values.experience,
  CurrentCompany: values.CurrentCompany,
  skills: values.skills,
  coverLetter: values.coverLetter,
  startDate: values.startDate,
  })
);

    }

    navigate("/applications");
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Step 3: Additional Information</h2>

      <div className={styles.formGroup}>
        <textarea
          className={styles.textarea}
          name="coverLetter"
          placeholder="coverLetter"
          value={values.coverLetter}
          onChange={handleChange}
        />
        {errors.coverLetter && (
          <p style={{ color: "red" }}>{errors.coverLetter}</p>
        )}
        <input
          className={styles.input}
          type="date"
          name="startDate"
          value={values.startDate}
          onChange={handleChange}
          min={mindate} 
        />

        {errors.startDate && <p style={{ color: "red" }}>{errors.startDate}</p>}
      </div>

      <div className={styles.buttonGroup}>
        <button className={`${styles.button} ${styles.back}`} onClick={back}>
          ← Back
        </button>

        <button
          className={`${styles.button} ${styles.submit}`}
          onClick={handleSubmit}
        >
          Submit Application
        </button>
      </div>
    </div>
  );
};

export default Step3;
