import React from "react";
import MyStar from "../MyStar/MyStar";

export default function Contact() {
  return (
    <>
     <title> Contact </title>

      <div className="vh-100">
        <div className="container">
          <h2 className="text-uppercase fs-1 fw-bold text-center pt-5">
            conatct section
          </h2>
          <MyStar bgPrimaryEmphasis={"bg-dark"} />

          <div className="mb-3 w-50 mx-auto py-5 ">
            <div className="">
              <input
                type="text"
                placeholder="userName"
                name="userName"
                className="form-control "
                id="basic-url"
                aria-describedby="basic-addon3 basic-addon4"
              />



  <input
                type="text"
                placeholder="userAge"
                name="userAge"
                className="form-control my-4"
                id="basic-url"
                aria-describedby="basic-addon3 basic-addon4"
              />



                <input
                type="number"
                placeholder="userEmail"
                name="userEmail "
                className="form-control my-4"
                id="basic-url"
                aria-describedby="basic-addon3 basic-addon4"
              />




                <input
                type="text"
                placeholder="userPassword"
                name="userPassword"
                className="form-control my-4"
                id="basic-url"
                aria-describedby="basic-addon3 basic-addon4"
              />

      <button className="btn btn-success"> send Message </button>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
