import React, { useState } from "react";
import "./index.css";

export default function App() {
  const [video, setVideo] = useState(null);
  const [seat, setSeat] = useState(null);

  const [form, setForm] = useState({
    from: "",
    to: "",
    date: ""
  });

  const destinations = [
    {
      name: "Goa",
      price: "₹4,999",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      video: "https://www.youtube.com/embed/1La4QzGeaaQ"
    },
    {
      name: "Dubai",
      price: "₹18,999",
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      video: "https://www.youtube.com/embed/Scxs7L0vhZ4"
    },
    {
      name: "Paris",
      price: "₹29,999",
      img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      video: "https://www.youtube.com/embed/kJQP7kiw5Fk"
    }
  ];

  const flights = [
    { name: "SkyAir Express", time: "2h 10m", price: "₹4,500" },
    { name: "Indigo Max", time: "2h 45m", price: "₹5,900" }
  ];

  return (
    <div className="app home">

      {/* NAVBAR */}
      <div className="navbar content">
        <div className="logo">
          SKY<span>BOOK</span>
        </div>

        <div className="navlinks">
          <a href="#dest">Destinations</a>
          <a href="#flights">Flights</a>
          <a href="#offers">Offers</a>
          <a href="#gallery">Gallery</a>
        </div>

        <button className="loginBtn">Login</button>
      </div>

      {/* HERO */}
      <div className="content hero">
        <div className="heroLeft">
          <h1>
            Explore The World<br />
            With Comfort & Style ✈
          </h1>

          <p>
            Book flights, explore destinations, watch travel guides,
            and experience smooth booking in one place.
          </p>

          <div className="heroButtons">
            <button className="primaryBtn">Book Now</button>
            <button className="secondaryBtn">Explore</button>
          </div>
        </div>

        <div className="heroRight">
          <img src="https://images.unsplash.com/photo-1529070538774-1843cb3265df" />
        </div>
      </div>

      {/* SEARCH */}
      <div className="content">
        <div className="searchBox">

          <input
            placeholder="From City"
            onChange={(e) => setForm({ ...form, from: e.target.value })}
          />

          <input
            placeholder="To City"
            onChange={(e) => setForm({ ...form, to: e.target.value })}
          />

          <input
            type="date"
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <button className="primaryBtn">
            Search Flights
          </button>

        </div>
      </div>

      {/* DESTINATIONS */}
      <div id="dest" className="section content">

        <h2>🌍 Popular Destinations</h2>

        <div className="destinationGrid">

          {destinations.map((d, i) => (
            <div className="destinationCard" key={i}>
              <img src={d.img} />
              <h3>{d.name}</h3>
              <p>{d.price}</p>

              <button onClick={() => setVideo(d.video)}>
                Watch 🎥
              </button>
            </div>
          ))}

        </div>
      </div>

      {/* VIDEO MODAL */}
      {video && (
        <div className="videoModal" onClick={() => setVideo(null)}>
          <div className="videoBox" onClick={(e) => e.stopPropagation()}>
            <iframe src={video} title="video" allowFullScreen />
            <button onClick={() => setVideo(null)}>Close</button>
          </div>
        </div>
      )}

      {/* FLIGHTS */}
      <div id="flights" className="section content">

        <h2>✈ Flight Deals</h2>

        <div className="flightList">

          {flights.map((f, i) => (
            <div className="flightCard" key={i}>
              <h3>{f.name}</h3>
              <p>{f.time}</p>
              <p>{f.price}</p>

              <button className="primaryBtn">Select Flight</button>
            </div>
          ))}

        </div>
      </div>

      {/* SEATS */}
      <div className="section content">

        <h2>🪑 Choose Seat</h2>

        <div className="seatGrid">

          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className={`seat ${seat === i + 1 ? "selected" : ""}`}
              onClick={() => setSeat(i + 1)}
            >
              {i + 1}
            </div>
          ))}

        </div>

      </div>

      {/* PAYMENT */}
      <div className="section content">

        <h2>💳 Payment</h2>

        <p>From: {form.from}</p>
        <p>To: {form.to}</p>
        <p>Date: {form.date}</p>
        <p>Seat: {seat}</p>

        <button className="primaryBtn">
          Pay & Book ✈
        </button>

      </div>

    </div>
  );
}