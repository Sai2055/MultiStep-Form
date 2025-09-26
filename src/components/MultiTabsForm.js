import { useState } from "react";
import About from "./About";
import Home from "./Home";
import Settings from "./Settings";

export default function MultiTabsForm() {
  const [activeTab, setActiveTab] = useState(0);
  const MultiTabs = [
    {
      name: "Home",
      component: <Home />,
    },
    {
      name: "About",
      component: <About />,
    },
    {
      name: "settings",
      component: <Settings />,
    },
  ];
  const handleActiveTab = (indexToView) => {
    setActiveTab(indexToView);
  };
  return (
    <div>
      <div className="text-3xl py-5 ">MultiTabsForm</div>
      <div className="flex items-center justify-center">
        {MultiTabs.map((item, index) => (
          <div
            className={`border border-black px-4 hover:bg-gray-700 hover:text-white cursor-pointer ${
              activeTab === index ? "bg-black text-white" : "bg-white"
            }`}
            onClick={() => handleActiveTab(index)}
          >
            {item.name}
          </div>
        ))}
      </div>
      <div className="border border-black mx-10 p-10">
        {MultiTabs[activeTab].component}
      </div>
      <div>
        {activeTab === 0 && (
          <button
            className="border border-black px-3 hover:bg-gray-700 hover:text-white"
            onClick={() => {
              setActiveTab((prev) => prev + 1);
            }}
          >
            {"Next >>"}
          </button>
        )}
        {activeTab > 0 && activeTab < MultiTabs.length - 1 && (
          <>
            <button
              className="border border-black px-3 hover:bg-gray-700 hover:text-white"
              onClick={() => {
                setActiveTab((prev) => prev + 1);
              }}
            >
              {"Next >>"}
            </button>
            <button
              className="border border-black px-3 hover:bg-gray-700 hover:text-white"
              onClick={() => {
                setActiveTab((prev) => prev - 1);
              }}
            >
              {"<< Prev"}
            </button>
          </>
        )}
        {activeTab === MultiTabs.length - 1 && (
          <button
            className="border border-black px-3 hover:bg-black hover:text-white"
            onClick={() => {
              setActiveTab((prev) => prev - 1);
            }}
          >
            {"<< Prev"}
          </button>
        )}
      </div>
    </div>
  );
}
