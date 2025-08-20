import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-2 bg-gray-200"
        aria-expanded={isOpen}
      >
        {title}
      </button>
      {isOpen && <div className="p-2">{content}</div>}
    </div>
  );
};

export default Accordion;