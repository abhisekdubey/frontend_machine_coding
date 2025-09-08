import Profile from "./Profile";
import Interests from "./Interests";
import Settings from "./Settings";
import { useState } from "react";
import useSystemTheme from "../hooks/useSystemTheme";

const TabForm = () => {
  const [activeTab, setActiveTab] = useState(0);
  const systemTheme = useSystemTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    interests: [],
    theme: systemTheme,
  });

  const [errors, setErrors] = useState({});

  console.log("errors : ", errors);

  console.log("formdata", formData);

  const tabs = [
    {
      id: 1,
      name: "Profile",
      component: Profile,
      validate: () => {
        const error = {};
        if (!formData.name || formData.name.length < 2) {
          error.name = "Name is not valid!";
        }
        if (!formData.age || formData.age < 18) {
          error.age = "Age must be 18 years!";
        }
        if (!formData.email) {
          error.email = "Email is not valid!";
        }
        setErrors(error);

        return error.name || error.age || error.email ? false : true;
      },
    },
    {
      id: 2,
      name: "Interests",
      component: Interests,
      validate: () => {
        const error = {};
        if (!formData.interests || formData.interests.length < 1) {
          error.interests = "Please choose atleast one!";
        }
        setErrors(error);

        return error.interests ? false : true;
      },
    },
    {
      id: 3,
      name: "Settings",
      component: Settings,
      validate: () => {
        return true;
      },
    },
  ];

  const ActiveComponent = tabs[activeTab].component;

  const handleNextClick = () => {
    tabs[activeTab].validate() && setActiveTab((prev) => prev + 1);
  };

  const handlePrevClick = () => {
    setActiveTab((prev) => prev - 1);
  };

  return (
    <>
      <header className="flex gap-5">
        {tabs.map((tab, index) => (
          <div
            onClick={() => tabs[activeTab].validate() && setActiveTab(index)}
            key={tab.id}
            className={`${
              activeTab === index ? "border-b-2 border-blue-500" : ""
            } cursor-pointer`}
          >
            {tab.name}
          </div>
        ))}
      </header>
      <main className="mt-5">
        <div className="border flex">
          <ActiveComponent
            data={formData}
            setFormData={setFormData}
            errors={errors}
          />
        </div>
        <div className="flex justify-between items-center">
          {activeTab > 0 && (
            <div className="flex mt-5">
              <button
                onClick={handlePrevClick}
                className="outline-1 px-2.5 py-1.5 rounded-3xl"
              >
                Prev
              </button>
            </div>
          )}
          {activeTab < tabs.length - 1 && (
            <div className="flex mt-5">
              <button
                onClick={handleNextClick}
                className="outline-1 px-2.5 py-1.5 rounded-3xl"
              >
                Next
              </button>
            </div>
          )}
          {activeTab === tabs.length - 1 && (
            <div className="flex mt-5">
              <button className="outline-1 px-2.5 py-1.5 rounded-3xl">
                Submit
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default TabForm;
