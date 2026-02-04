import { useState } from "react";

const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues({
      ...values,
      [name]: value,
    });
  };
 
  const handleArrayAdd = (field, value) => {
    if (!value.trim()) return;

    setValues({
      ...values,
      [field]: [...values[field], value],
    });
  };

const validateForm = (step) => {
  const validationErrors = validate(values, step);
  setErrors(validationErrors);
  return Object.keys(validationErrors).length === 0;
};


  return {
    values,
    setValues,
    errors,
    handleChange,
    handleArrayAdd,
    validateForm,
  };
};

export default useForm;
