import React from "react";
import Form from "react-bootstrap/Form";

function MyInput(props) {
  const { titleChangeHandler,segmentName } = props;
  console.log(segmentName);
  
  return (
    <>
      <Form.Label htmlFor="namesegment">
        Enter the Name of the Segment
      </Form.Label>
      <Form.Control
        onChange={titleChangeHandler}
        value={segmentName.value}
        type="segment"
        id="namesegment"
        placeholder="Name of the segment"
        aria-describedby="namesegment"
      />
      {segmentName.error&&<span className="text-danger">Segment Required</span>}
    </>
  );
}

export default MyInput;
