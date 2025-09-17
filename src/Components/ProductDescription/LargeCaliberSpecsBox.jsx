import React from "react";
import "../../assets/css/LargeCaliberspecsBox.css";

const LargeCaliberSpecsBox = ({ groupedSpecs }) => {
  const entries = Object.entries(groupedSpecs || {});

  if (entries.length === 0) {
    return (
      <div className="large-container w-100 h-100">
        <div className="no-large">
          <p>No variants available</p>
        </div>
      </div>
    );
  }

  const [headerLabel, headerValues] = entries[0];
  const restEntries = entries.slice(1);

  return (
   <div className="large-container w-100 h-100">
  <div className="large-grid">
    <div className="spec-label header-label">{headerLabel}</div>
    <div className="spec-value header-value">
  {headerValues && headerValues.length > 0 ? (
    headerValues.map((val, i) => <span key={i}>{val}</span>)
  ) : (
    " "
  )}
</div>

{restEntries.map(([label, values], idx) => (
  <React.Fragment key={idx}>
    <div className="spec-label">{label || " "}</div>
    <div className="spec-value">
      {values && values.length > 0
        ? values.map((val, i) => <span key={i}>{val}</span>)
        : " "}
    </div>
  </React.Fragment>
))}

        
  </div>
</div>
  );
};

export default LargeCaliberSpecsBox;