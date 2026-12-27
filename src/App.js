import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import {
  fetchFilters,
  fetchNewAlbums,
  fetchSongs,
  fetchTopAlbums,
} from "./api/api";
import "./App.css";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([{ key: "all", label: "All" }]);
  const [selectedGenreIndex, setSelectedGenreIndex] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      const [topData, newData, songsData, genresResponse] = await Promise.all([
        fetchTopAlbums(),
        fetchNewAlbums(),
        fetchSongs(),
        fetchFilters(),
      ]);
      setTopAlbums(topData);
      setNewAlbums(newData);
      setSongs(songsData);
      const apiGenres = genresResponse?.data ?? [];
      setGenres([{ key: "all", label: "All" }, ...apiGenres]);
    };
    loadData();
  }, []);

  const filteredSongs = useMemo(() => {
    const activeGenre = genres[selectedGenreIndex];
    if (!activeGenre || activeGenre.key === "all") {
      return songs;
    }
    return songs.filter((song) => song?.genre?.key === activeGenre.key);
  }, [songs, genres, selectedGenreIndex]);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Section title="Top Albums" data={topAlbums} type="album" />
      <Section title="New Albums" data={newAlbums} type="album" />
      <Section
        title="Songs"
        data={filteredSongs}
        type="song"
        showToggle={false}
        filters={genres}
        selectedFilterIndex={selectedGenreIndex}
        onFilterChange={setSelectedGenreIndex}
      />
    </div>
  );
}

export default App;