const Interests = ({ data, setFormData, errors }) => {
  const { interests } = data;
  const options = ["coding", "javascript", "music"];

  const onChangeHandler = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => {
      const newInterests = checked
        ? [...prev.interests, name]
        : prev.interests.filter((interest) => interest !== name);
      return {
        ...prev,
        interests: newInterests,
      };
    });
  };

  console.log(errors)

  return (
    <form className="p-5">
      {options.map((interest) => (
        <div key={interest} className="">
          <label htmlFor={interest}>
            <input
              id={interest}
              type="checkbox"
              name={interest}
              checked={interests.includes(interest)}
              onChange={onChangeHandler}
            />
            {interest.charAt(0).toUpperCase() + interest.slice(1)}
          </label>
        </div>
      ))}
      {errors.interests && <span className="text-red-500">{errors.interests}</span>}
    </form>
  );
};

export default Interests;
