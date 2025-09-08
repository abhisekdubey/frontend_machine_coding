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

  console.log("formdata", formData);

  const tabs = [
    {
      id: 1,
      name: "Profile",
      component: Profile,
    },
    {
      id: 2,
      name: "Interests",
      component: Interests,
    },
    {
      id: 3,
      name: "Settings",
      component: Settings,
    },
  ];

  const ActiveComponent = tabs[activeTab].component;

  return (
    <>
      <header className="flex gap-5">
        {tabs.map((tab, index) => (
          <div
            onClick={() => setActiveTab(index)}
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
          <ActiveComponent data={formData} setFormData={setFormData} />
        </div>
        <div className="flex justify-between items-center">
          {activeTab > 0 && (
            <div className="flex mt-5">
              <button
                onClick={() => setActiveTab(activeTab - 1)}
                className="outline-1 px-2.5 py-1.5 rounded-3xl"
              >
                Prev
              </button>
            </div>
          )}
          {activeTab < tabs.length - 1 && (
            <div className="flex mt-5">
              <button
                onClick={() => setActiveTab(activeTab + 1)}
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
