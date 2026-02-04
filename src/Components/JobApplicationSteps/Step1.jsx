import styles from "./Step1.module.css";

const Step1 = ({ values, errors, handleChange, next }) => {



    return (
        <div className={styles.wrapper}>
            <h2 className={styles.heading}>Step 1: Personal Information</h2>

            <div className={styles.formGroup}>
                <input
                    className={styles.input}
                    name="name"
                    placeholder="Name"
                    value={values.name}
                    onChange={handleChange}
                />
                {errors.name && <p>{errors.name}</p>}
                <input
                    className={styles.input}
                    name="email"
                    placeholder="Email"
                    value={values.email}
                    onChange={handleChange}
                />
                {errors.email && <p>{errors.email}</p>}
                <input
                    className={styles.input}
                    name="phone"
                    placeholder="Phone"
                    value={values.phone}
                    onChange={handleChange}
                />
            </div>
            {errors.phone && <p>{errors.phone}</p>}
            <div className={styles.buttonBox}>
                <button className={styles.nextButton} onClick={next}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default Step1;
