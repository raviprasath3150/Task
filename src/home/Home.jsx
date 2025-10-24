import React, { useState } from "react";
import MyButton from "../Components/MyButton";
import MySidePopup from "../Components/MySidePopup";
import { postData } from "../service/api";
import { toast } from "react-toastify";

const formFields = [
  { id: 1, label: "First Name", value: "first_name" },
  { id: 2, label: "Last Name", value: "last_name" },
  { id: 3, label: "Gender", value: "gender" },
  { id: 4, label: "Age", value: "age" },
  { id: 5, label: "Account Name", value: "account_name" },
  { id: 6, label: "City", value: "city" },
  { id: 7, label: "State", value: "state" },
];
function Home() {
  const [show, setShow] = useState(false);
  const [segmentName, setSegmentName] = useState({ error: false, value: "" });
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [currentDropdown, setCurrentDropdown] = useState("");
  const [blueBorder, setBlueBorder] = useState(false);

  const openHandler = (show) => {
    setShow(!show);
    setSegmentName({ error: false, value: "" });
    setSelectedSchemas([]);
    setCurrentDropdown("");
    setBlueBorder(false);
  };

  const addRow = () => {
    if (!currentDropdown) return toast.info("Select schema");
    setSelectedSchemas([...selectedSchemas, currentDropdown]);
    setCurrentDropdown("");
    setBlueBorder(true);
  };

  const deleteRow = (id) => {
    setDropdownData((prev) => {
      return prev.filter((item, index) => index != id);
    });
  };

  const titleChangeHandler = (e) => {
    setSegmentName((prev) => {
      return { ...prev, error: false, value: e.target.value };
    });
  };

  const changeHandler = (e, type, i) => {
    if (type === "main") {
      setCurrentDropdown(e.target.value);
    } else {
      const newSchemas = [...selectedSchemas];
      newSchemas[i] = e.target.value;
      setSelectedSchemas(newSchemas);
    }
  };

  const getAvailableOptions = () => {
    return formFields.filter((item) => !selectedSchemas.includes(item.value));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!segmentName.value) {
      setSegmentName((prev) => {
        return { ...prev, error: true };
      });
    }
    if (selectedSchemas.length === 0) {
      toast.warning("please select schema");
    }
    if (segmentName.value.trim("") && selectedSchemas.length > 0) {
      setSegmentName((prev) => {
        return { ...prev, error: false };
      });

      const schemas = formFields
        .filter((item) => selectedSchemas.includes(item.value))
        .map((item) => ({ [item.value]: item.label }));

      const payload = {
        segment_name: segmentName.value,
        schema: schemas,
      };
      try {
        const response = await postData(payload);
        if (response.status === 200) {
          toast.success("schema created succesfully");
          setSegmentName({ error: false, value: "" });
          setSelectedSchemas([]);
          setCurrentDropdown("");
          setBlueBorder(false);
        } else {
          toast.error("Error");
        }
      } catch (err) {
        console.error(err);
      }
    }
  };
  return (
    <div>
      <div className="p-3">
        <MyButton
          value="Save segment"
          click={() => openHandler(show)}
          show={show}
          properties="save_segment"
        />
      </div>
      <MySidePopup
        close={openHandler}
        show={show}
        addRow={addRow}
        selectedSchemas={selectedSchemas}
        deleteRow={deleteRow}
        changeHandler={changeHandler}
        submitHandler={submitHandler}
        getAvailableOptions={getAvailableOptions}
        currentDropdown={currentDropdown}
        formFields={formFields}
        segmentName={segmentName}
        titleChangeHandler={titleChangeHandler}
        blueBorder={blueBorder}
      />
    </div>
  );
}

export default Home;
