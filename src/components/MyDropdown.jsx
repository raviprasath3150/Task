import React from "react";
import Form from "react-bootstrap/Form";
import { Dropdown } from "react-bootstrap";

function MyDropdown(props) {
  const { data, changeHandler, currentDropdown ,show} = props;

  return (
    <select value={currentDropdown} onChange={changeHandler} className="custom-dropdown">
      {show && <option value="">Add schema to segment</option>}
      {data.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default MyDropdown;
