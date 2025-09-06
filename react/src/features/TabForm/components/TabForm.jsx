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
      <main className="mt-5 border flex">
        <ActiveComponent data={formData} setFormData={setFormData} />
      </main>
    </>
  );
};

export default TabForm;
