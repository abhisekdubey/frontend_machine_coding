import React from "react";

const Settings = ({ data, setFormData }) => {
  const { theme } = data;

  const options = ["light", "dark"];

  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form className="p-5">
      {options.map((option) => (
        <div key={option}>
          <label htmlFor={option}>
            <input
              id={option}
              type="radio"
              name="theme"
              value={option}
              checked={option === theme}
              onChange={onChangeHandler}
            />
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </label>
        </div>
      ))}
    </form>
  );
};

export default Settings;
