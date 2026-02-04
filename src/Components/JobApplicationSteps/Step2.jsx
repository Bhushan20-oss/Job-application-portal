
import styles from "./Step2.module.css";
import { useState } from "react";
const Step2 = ({ values, errors, handleChange, next, back,  handleArrayAdd}) => {
    const [skill, setSkill] = useState("");

    const addSkill = () => {
        handleArrayAdd("skills", skill);
        setSkill("");
    };
  const removeSkill = (skillToRemove) => {
    const updatedSkills = values.skills.filter(
      (skill) => skill !== skillToRemove
    );

        handleChange({
      target: {
        name: "skills",
        value: updatedSkills,
      },
    });
  };
    return (
        <div className={styles.wrapper}>
            <h2 className={styles.heading}>Step 2: Experience</h2>

            <div className={styles.formGroup}>
                <input
                    className={styles.input}
                    type="number"
                    name="experience"
                    placeholder="Years of Experience"
                    value={values.experience}
                    onChange={handleChange}
                />
                {errors.experience && <p style={{ color: "red" }}>{errors.experience}</p>}

                <input
                    className={styles.input}
                    name="CurrentCompany"
                    placeholder="Current company"
                    value={values.CurrentCompany}
                    onChange={handleChange}
                />
            </div>

            <div className={styles.skillRow}>
                <input
                    className={styles.input}
                    placeholder="Enter a skill"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                />
                <button className={styles.addButton} onClick={addSkill}>
                    Add Skill
                </button>
            </div>

            <div className={styles.skillList}>
                {values.skills.map((s, index) => (
                    <span key={index} className={styles.skill}>
                    {s}
                       <button
              className={styles.removeBtn}
              onClick={() => removeSkill(s)}
            >
                X
            </button>  
                    </span>
                ))}
            </div>

            <div className={styles.buttonGroup}>
                <button
                    className={`${styles.navButton} ${styles.back}`}
                    onClick={back}
                >
                    Back
                </button>
                <button
                    className={`${styles.navButton} ${styles.next}`}
                    onClick={next}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Step2;
