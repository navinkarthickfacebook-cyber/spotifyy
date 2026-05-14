import React, { useEffect, useRef, useState } from "react";
import sidbarplayer from "../SpotifyLogo/WhatsApp Image 2026-05-08 at 19.57.50 (1).jpeg";
import spotifyy from "../SpotifyLogo/ChatGPT Image May 14, 2026, 04_00_34 AM.png";

function Spotify() {
  const [musicsongs, setmusicsongs] = useState([]);
  const [currentsongs, setcurrentsongs] = useState(null);
  const [currenttime,setcurrenttime]=useState(0)
  const [duration,setduration]=useState(0)

  const audioref = useRef(null);

  const playsongs = (song) => {
    setcurrentsongs(song);

    if (audioref.current) {
      audioref.current.src = song.ssssss;
      audioref.current.play();
    }
  };
 
  const handletimeupdate=()=>{
    setcurrenttime(audioref.current.currenttime)
  }

  const handleloaddata=()=>{
    setduration(audioref.current.duration)
  }

   const handleRangeChange = (e) => {
    audioref.current.currentTime = e.target.value;
    setcurrenttime(e.target.value);
  };


  useEffect(() => {
    fetch("http://localhost:3000/spotify")
      .then((ress) => ress.json())
      .then((data) => setmusicsongs(data))
      .catch((err) => console.log(err));
  }, []);
  return (
    <div className="app-section">
      <div className="sidebar">
        <div className="logo-icon">
          <i className="fa-brands fa-spotify spotify-icon"></i>
          <h1>Navin Spotify</h1>
        </div>

        <div className="menu">
          <div className="menu-item">
            <span className="material-icons">home</span>
            <span className="menu-name">Home</span>
          </div>
          <div className="menu-item">
            <span className="material-icons">search</span>
            <span className="menu-name">Search</span>
          </div>
          <div className="menu-item">
            <span className="material-icons">favorite</span>
            <span className="menu-name">Favorite</span>
          </div>
          <div className="menu-item">
            <span className="material-icons">library_music</span>
            <span className="menu-name">Library</span>
          </div>
        </div>

        <div className="main-conent">
          <h1>Play List</h1>
          <div className="music-director">
            <p>A.R. Rahman</p>
            <p>Harris Jayaraj</p>
            <p>Yuvan Shankar</p>
            <p>G.V. Prakash</p>
            <p>Ilaiyaraaja</p>
          </div>
        </div>
        <div className="sub-song-plyer">
          <img src={currentsongs ? currentsongs.image : sidbarplayer} alt="" />
          <h5>{currentsongs ? currentsongs.Name : "Select Song"}</h5>
          <div className="music-controls">
          </div>
          <audio ref={audioref} onTimeUpdate={handletimeupdate} onLoadedData={handleloaddata}/>
        </div>
      </div>
      <div className="per-next-icon">
        <i className="fa-solid fa-chevron-left arrow-icon"></i>
        <i className="fa-solid fa-chevron-right arrow-icon"></i>
      </div>
      <div className="search">
        <input type="text" placeholder="Search songs..." />
      </div>
      <div className="profile">
        <img src={sidbarplayer} alt="" />
      </div>
      <div className="imagecontainerbar">
        <img src={spotifyy} alt="" />
        <h1>Go Permium</h1>
        <p>Unlock ad-free music offline listensing and unlimited skips</p>
        <button>Explore Perminum</button>
      </div>

      <div className="imagecontainer">
        {musicsongs.map((item) => (
          <div className="image-map-method" key={item.id}>
            <img src={item.image} alt="" onClick={() => playsongs(item)} />
            <p>{item.Name}</p>
          </div>
        ))}
      </div>
      <div className="playersimbol">
        <input type="range" min="0" max={duration} value={currenttime} onChange={handleRangeChange}/>
        <i className="fa-solid fa-backward-step control-icon"></i>
        <i className="fa-solid fa-circle-play play-icon"></i>
        <i className="fa-solid fa-forward-step control-icon"></i>
      </div>
    </div>
  );
}

export default Spotify;
