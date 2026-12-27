import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import { fetchNewAlbums, fetchSongs, fetchTopAlbums } from "./api/api";
import "./App.css";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const [topData, newData, songsData] = await Promise.all([
        fetchTopAlbums(),
        fetchNewAlbums(),
        fetchSongs(),
      ]);
      setTopAlbums(topData);
      setNewAlbums(newData);
      setSongs(songsData);
    };
    loadData();
  }, []);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Section title="Top Albums" data={topAlbums} type="album" />
      <Section title="New Albums" data={newAlbums} type="album" />
      <Section title="Songs" data={songs} type="song" showToggle={false} />
    </div>
  );
}

export default App;