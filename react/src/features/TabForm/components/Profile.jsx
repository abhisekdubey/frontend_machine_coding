import React from "react";

const Profile = ({ data, setFormData, errors }) => {
  const { name, email, age } = data;

  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form className="p-5">
      <div className="my-2.5 p-2.5 outline-1">
        <label htmlFor="name">Name : </label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name..."
          value={name}
          className="outline-1 mx-2.5 outline-amber-300"
          onChange={onChangeHandler}
          name="name"
        />
        {errors.name && <span className="text-red-500">{errors.name}</span>}
      </div>
      <div className="my-2.5 p-2.5 outline-1">
        <label htmlFor="email">Email : </label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email..."
          value={email}
          className="outline-1 mx-2.5 outline-amber-300"
          onChange={onChangeHandler}
          name="email"
        />
        {errors.email && <span className="text-red-500">{errors.email}</span>}
      </div>
      <div className="my-2.5 p-2.5 outline-1">
        <label htmlFor="age">Age : </label>
        <input
          id="age"
          type="number"
          placeholder="Enter your age..."
          value={age}
          className="outline-1 mx-2.5 outline-amber-300"
          onChange={onChangeHandler}
          name="age"
        />
        {errors.age && <span className="text-red-500">{errors.age}</span>}
      </div>
    </form>
  );
};

export default Profile;
