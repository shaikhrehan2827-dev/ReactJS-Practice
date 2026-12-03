import React from "react";

const Footer = () => {
  return (
    <div>
      <div className="container-fluid  mt-5 fixed-bottom bg-dark text-white text-center py-3">
        <div className="row justify-content-center m-2  ">
          <div className="col-12 col-md-4">
            <a href="">Conditions of Use & Sale</a>
          </div>
          <div className="col-12 col-md-4">
            <a href="">Privacy Notice</a>
          </div>
          <div className="col-12 col-md-4">
            <a href="">Interest-Based Ads</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
