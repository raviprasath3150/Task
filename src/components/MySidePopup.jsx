import React, { useState } from "react";
import { Offcanvas } from "react-bootstrap";
import MyInput from "./MyInput";
import MyDropdown from "./MyDropdown";
import MyButton from "./MyButton";
import { IoIosArrowBack } from "react-icons/io";
import { GoDotFill } from "react-icons/go";

function MySidePopup(props) {
  const {
    show,
    close,
    addRow,
    deleteRow,
    changeHandler,
    submitHandler,
    selectedSchemas,
    getAvailableOptions,
    currentDropdown,
    formFields,
    segmentName,
    titleChangeHandler,
    blueBorder,
  } = props;

  return (
    <div>
      <Offcanvas show={show} onHide={() => close(show)} placement="end">
        <Offcanvas.Header className="p-0">
          <Offcanvas.Title className="saving_segment">
            <IoIosArrowBack fontSize={30} onClick={() => close(show)} className="cursor-pointer"/>
            Saving Segment
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="pb-3">
            <MyInput
              titleChangeHandler={titleChangeHandler}
              segmentName={segmentName}
            />
          </div>
          <div className="pb-3">
            <p className="mb-0">
              To save your segment,you need to add the schemas to build the
              query
            </p>
          </div>
          <div className="pb-3 d-flex gap-3 justify-content-end">
            <div>
              <GoDotFill color="#5DDB78" fontSize={18} /> -User Traits
            </div>
            <div>
              <GoDotFill color="#D24572" fontSize={18} /> -Group Traits
            </div>
          </div>
          <div className={`${blueBorder ? "border-blue" : ""}`}>
            {selectedSchemas.map((scheme, index) => {
              return (
                <div
                  key={index}
                  className="d-flex gap-2 pb-3 align-items-center"
                >
                  {index % 2 != 0 ? (
                    <GoDotFill color="#D24572" fontSize={18} />
                  ) : (
                    <GoDotFill color="#5DDB78" fontSize={18} />
                  )}

                  <div>
                    <MyDropdown
                      data={getAvailableOptions().concat(
                        formFields.find((item) => item.value === scheme)
                      )}
                      currentDropdown={scheme}
                      changeHandler={(e) => changeHandler(e, "dropdown", index)}
                      show={false}
                    />
                  </div>
                  {/* <MyButton click={() => deleteRow(index)} value="-" /> */}
                </div>
              );
            })}
          </div>

          <div className="py-3 d-flex align-items-center gap-2">
            <GoDotFill color="#E2E4E6" fontSize={18} />
            <MyDropdown
              data={getAvailableOptions()}
              changeHandler={(e) => changeHandler(e, "main")}
              currentDropdown={currentDropdown}
              show={true}
            />
          </div>

          <div>
            <p onClick={addRow} className="add-row">
              +&nbsp;Add new schema
            </p>
          </div>
        </Offcanvas.Body>
        <div className="p-3 d-flex gap-3 footer">
          <MyButton
            value="Save the Segment"
            color="white"
            bgColor="#41B494"
            type="submit"
            click={(e) => submitHandler(e)}
          />
          <MyButton
            value="Exit"
            color="red"
            bgColor="none"
            click={() => close(show)}
          />
        </div>
      </Offcanvas>
    </div>
  );
}

export default MySidePopup;
