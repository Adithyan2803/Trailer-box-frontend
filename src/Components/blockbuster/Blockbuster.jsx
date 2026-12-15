import React from "react";
import MovieGridPage from "../MovieGrid/MovieGridPage";

const Blockbuster = () => {
  return (
    <MovieGridPage
      badge="Box Office Hits"
      title="Blockbuster Trailers"
      subtitle="Big-screen spectacles, crowd-pleasers, and action-packed movie trailers curated for your watch session."
      listEndpoint="https://netflix-clone-backend-vas2.onrender.com/api/buster/bbmovies"
      detailEndpointPrefix="https://netflix-clone-backend-vas2.onrender.com/api/buster/bbmovies"
      listDataKey="blkbstrmovies"
      detailRoute="/bbpage"
      accent="amber"
    />
  );
};

export default Blockbuster;
