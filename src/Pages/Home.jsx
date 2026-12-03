import React from "react";

const Home = () => {
  return (
    <div>

     

      <h2 className="m-5">Welcome to Home page</h2>

      <div className="container">
        <div className="row">
          <div className="col-12 ">
            <h2 className="text-primary border border-1 border-black p-4 mb-0">
              Wikipedia's contents: Geography and places
            </h2>
          </div>
        </div>
        <div className="row g-0 bg-primary">
          <div className="col-12 col-md-8  ">
            <p className="text-white p-3 mb-0">
              Geography (Greek Geo (γη) or Gaea (γαία), meaning "Earth", and
              graphein (γράφειν) meaning "to describe" or "to write") is the
              study of the earth and its features, inhabitants, and phenomena. A
              literal translation would be "to describe or write about the
              Earth". The first person to use the word "geography" was
              Eratosthenes (275-195 B.C.). Four historical traditions in
              geographical research are the spatial analysis of natural and
              human phenomena (geography as a study of distribution), area
              studies (places and regions),
               study of man-land relationship, and
              research in earth sciences. Nonetheless, modern geography is an
              all-encompassing discipline that foremost seeks to understand the
              world and all of its human and natural complexities — not merely
              where objects are, but how they have changed and come to be. As
              "the bridge between the human and physical sciences," geography is
              divided into two main branches — human geography and physical
              geography. <br />
            </p>
           
          </div>
          <div className="col-12 col-md-4 p-3">
            <img className="img-fluid" height={100}  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Physical_world.jpg/330px-Physical_world.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
