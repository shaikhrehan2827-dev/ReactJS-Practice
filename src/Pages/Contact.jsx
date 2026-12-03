import React from "react";

const Content = () => {
  return (
    <div>
      <div className="container mt-5">
        <div className="row">
          <div className="col-12 col-md-6 ">
            <h2>Get in Touch</h2>
            <p>I'd like to hear from you</p>
            <br />
          </div>
          <div className="col-6 col-md-3 mt-5 ">
            <label className="" htmlFor="">
              First Name
            </label>{" "}
            <br />
            <input type="text" />
          </div>
          <div className="col-6 col-md-3 mt-5 ">
            <label className="" htmlFor="">
              Last Name
            </label>{" "}
            <br />
            <input type="text" />
          </div>
        </div>
         <div className="row">
        <div className="col-6 ">
          <p>If you have any inquiries, please use the contact form</p>
          <p>@www.grras.com</p>
        </div>
        <div className="col-6">
          <label for="exampleFormControlInput1" class="form-label">
            Email address
          </label>
          <input
            type="email"
            class="form-control"
            id="exampleFormControlInput1"
            placeholder=""
          />

          <label for="exampleFormControlTextarea1" class="form-label">
            Message
          </label>
          <textarea
            class="form-control"
            id="exampleFormControlTextarea1"
            rows="3"
          ></textarea>
        </div>
      </div>
      </div>

     
    </div>
  );
};

export default Content;
