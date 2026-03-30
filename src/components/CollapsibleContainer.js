import React, { useState } from 'react';
import'./CollapsibleContainer.css';

const CollapsibleContainer = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="collapsible-wrapper">
      
      <div 
        className="collapsible-header" 
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between'}}
      >
        <h3>{title}</h3>
        <span>{isOpen ? '▲' : '▼'}</span> 
      </div>

      
      {isOpen && (
        <div className="collapsible-content">
          {children}
        </div>
      )}
    </div>
  );
};

export default CollapsibleContainer;