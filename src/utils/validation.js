export const validateApplication = (values, step) => {
  const errors = {};

  // STEP 1
  if (step === 1) {
    if (!values.name) errors.name = "Name is required";
    if (!values.email) errors.email = "Email is required";
    if (!values.phone) errors.phone = "Phone is required";
  }

  // STEP 2
  if (step === 2) {
    if (!values.experience) errors.experience = "Experience required";
    if (values.skills.length === 0)
      errors.skills = "Add at least one skill";
  }

  // STEP 3
  if (step === 3) {
    if (!values.coverLetter)
      errors.coverLetter = "Cover letter required";
    if (!values.startDate)
      errors.startDate = "Start date required";
  }

  return errors;
};
