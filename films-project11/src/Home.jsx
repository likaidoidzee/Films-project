import { useEffect, useState } from "react";
import "./Home.css";
import data from "./data.json";

function Home() {
  const trendingMovies = data.slice(0, 3);
  const recommendedSource = data.slice(3);

  const [list, setList] = useState(recommendedSource);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (!input.trim()) {
      setList(recommendedSource);
      return;
    }

    const filtered = recommendedSource.filter((item) =>
      item.title.toLowerCase().includes(input.toLowerCase())
    );

    setList(filtered);
  }, [input]);

  return (
    <div className="App">
      <nav className="navBar">
        <h1 className="logo">
          <img src="/Path.png" alt="movie-icon" />
          Movie
        </h1>

        <div className="search-box">
          <img src="/search.png" alt="search" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search for movies or TV series"
          />
        </div>
      </nav>

      <section>
        <h2>Trending</h2>
        <div className="trending-grid">
          {trendingMovies.map((item) => (
            <div
              key={item.id}
              className="trending-card"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="overlay">
                <div className="meta">
                  <span>{item.year}</span>
                  <span>• {item.type}</span>
                  <span>• {item.rating}</span>
                </div>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Recommended for you</h2>
        <div className="recommended-grid">
          {list.length > 0 ? (
            list.map((item) => (
              <div className="recommended-card" key={item.id}>
                <div
                  className="recommended-image"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="recommended-info">
                  <div className="meta">
                    <span>{item.year}</span>
                    <span>• {item.type}</span>
                    <span>• {item.rating}</span>
                  </div>
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No results found</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;

