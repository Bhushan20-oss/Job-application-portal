import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import Step1 from "../../Components/JobApplicationSteps/Step1";
import Step2 from "../../Components/JobApplicationSteps/Step2";
import Step3 from "../../Components/JobApplicationSteps/Step3";
import { useParams } from "react-router-dom";
import styles from "./Apply.module.css";
import useForm from '../../hooks/useForm.js'
import { validateApplication } from '../../utils/validation.js'
const Apply = () => {
    const { id } = useParams();
    const [step, setStep] = useState(1);

    const { 
        values,
        setValues,
        errors,
        handleChange,
        handleArrayAdd,
        validateForm,
    } = useForm(
        {
            name: "",
            email: "",
            phone: "",
            experience: "",
            CurrentCompany: "",
            skills: [],
            coverLetter: "",
            startDate: "",
        },
        validateApplication
    );

        const [params] = useSearchParams();
const editId = params.get("edit");

const applications = useSelector((state) => state.applications);

const applicationToEdit = applications.find(
  (app) => app.id === Number(editId)
);

useEffect(() => {
    if (!editId || !applicationToEdit) return;
    setValues({
    name: applicationToEdit.applicantName || "",
    email: applicationToEdit.email || "",
    phone: applicationToEdit.phone || "",
    experience: applicationToEdit.experience || "",
    CurrentCompany: applicationToEdit.CurrentCompany || "",
    skills: applicationToEdit.skills || [],
    coverLetter: applicationToEdit.coverLetter || "",
    startDate: applicationToEdit.startDate || "",
    });
 
}, [editId,applicationToEdit, setValues]);


const next = () => {
  if (validateForm(step)) {
    setStep((prev) => prev + 1);
  }
};


   const back = () => {
    setStep((prev) => prev - 1);
  };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Apply for this Job</h1>
            <p className={styles.subtitle}>Job ID: {id}</p>


            <div className={styles.steps}>
                <div className={`${styles.step} ${step === 1 ? styles.active : ""}`}>
                    Personal Info
                </div>
                <div className={`${styles.step} ${step === 2 ? styles.active : ""}`}>
                    Experience
                </div>
                <div className={`${styles.step} ${step === 3 ? styles.active : ""}`}>
                    Review
                </div>
            </div>

            {step === 1 && (
                <Step1
                    values={values}
                    errors={errors}
                    handleChange={handleChange}
                    next={next}
                />
            )}

            {step === 2 && (
                <Step2
                    values={values}
                    errors={errors}
                    handleChange={handleChange}
                    handleArrayAdd={handleArrayAdd}
                    next={next}
                    back={back}
                />
            )}

            {step === 3 && (
                <Step3
                   values={values}
                    errors={errors}
                    back={back}
                    jobId={id}
                    handleChange={handleChange}
                />
            )}
        </div>
    );
};

export default Apply;
