import React, { useState } from 'react';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full">
      <div className="flex border-b border-pgk-gold/30 mb-8">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`
              px-6 py-3 font-semibold transition-all duration-200 border-b-2
              ${activeTab === index
                ? 'text-pgk-gold border-pgk-gold bg-pgk-gold/5'
                : 'text-pgk-blue border-transparent hover:text-pgk-gold hover:border-pgk-gold/50'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="min-h-[600px]">
        {tabs[activeTab]?.content}
      </div>
    </div>
  );
};

export default Tabs;
