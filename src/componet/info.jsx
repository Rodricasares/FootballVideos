
import { useState, useEffect } from "react";
import axios from "axios";
import "../info.css";
import { Card } from "./card";

export function Info() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // API endpoints
  const video = `https://www.scorebat.com/video-api/v3/feed/?token=MjA2MzVfMTY3Mzg2Njk1OF8yNzRhY2IyOWI3ZGNjZWY5YmNjMTIwOWI1NzAyNDgxMTlmNDk2MjQ3`;

  useEffect(() => {
    axios
      .get(video)
      .then((res) => {
        setData(res.data.response || []);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  // Filtrar por competición
  const filteredData = data.filter((item) =>
    item.competition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="Highlights">
   <h1 className="title1">
  Football<span>Hub</span>
</h1>
      <h2 className="title2">Highlights</h2>

      {/* SELECTOR DE COMPETICIÓN */}
      <select onChange={(e) => setSearch(e.target.value)}>
        <option value="">Todas las competiciones</option>
        <option value="spain">La Liga</option>
        <option value="england">Premier League</option>
        <option value="italy">Serie A</option>
        <option value="germany">Bundesliga</option>
        <option value="france">Ligue 1</option>
      </select>

      <div className="container">
        {loading ? (
          <p>Cargando vídeos...</p>
        ) : filteredData.length > 0 ? (
          filteredData.map((value, index) => (
            <Card
              key={index}
              competitionUrl={value.competitionUrl}
              matchviewUrl={value.matchviewUrl}
              thumbnail={value.thumbnail}
              competition={value.competition}
              title={value.title}
            />
          ))
        ) : (
          <p>No hay resultados</p>
        )}
      </div>
    </div>
  );
}

