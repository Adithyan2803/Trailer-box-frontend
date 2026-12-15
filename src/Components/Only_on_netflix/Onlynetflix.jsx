import React from "react";
import MovieGridPage from "../MovieGrid/MovieGridPage";

const Onlynetflix = () => {
  return (
    <MovieGridPage
      badge="Handpicked Cinema"
      title="Exclusive Picks"
      subtitle="Standout previews, unforgettable performances, and curated movie trailers selected for cinema fans."
      listEndpoint="https://netflix-clone-backend-vas2.onrender.com/api/flix/onlyonnetflix"
      detailEndpointPrefix="https://netflix-clone-backend-vas2.onrender.com/api/flix/onlyonnetflix"
      listDataKey="onlyonflix"
      detailRoute="/onlyflixpage"
      accent="cyan"
    />
  );
};

export default Onlynetflix;
