const Interests = ({ data, setFormData }) => {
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
    </form>
  );
};

export default Interests;
