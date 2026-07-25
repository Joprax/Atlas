import { MapContainer, TileLayer, useMapEvents } from "react-leaflet";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import "leaflet/dist/leaflet.css";
import { supabase } from "../lib/supabase";
import PinMarker from "./PinMarker";
import NoteModal from "./NoteModal";

function ClickHandler({ onMapClick, pinModeActive }) {
  useMapEvents({
    click(e) {
      if (pinModeActive) onMapClick(e.latlng);
    },
  });
  return null;
}

function Map({ currentUser, pins, selectedPin, setSelectedPin, fetchPins }) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [pinModeActive, setPinModeActive] = useState(false);

  useEffect(() => {
    fetchPins();

    const subscription = supabase
      .channel("pins")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "pins" },
        fetchPins,
      )
      .subscribe();

    return () => supabase.removeChannel(subscription);
  }, []);

  return (
    <>
      {/* Pin Mode Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setPinModeActive(!pinModeActive)}
        style={{
          position: "fixed",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1000,
          background: pinModeActive ? "#4a90d9" : "#fffdf5",
          color: pinModeActive ? "white" : "#333",
          border: pinModeActive ? "none" : "1px solid #ddd",
          borderRadius: "50px",
          padding: "12px 24px",
          cursor: "pointer",
          fontFamily: "Georgia, serif",
          fontSize: "0.95rem",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        📌 {pinModeActive ? "Click anywhere to pin!" : "Drop a Pin"}
      </motion.button>

      <MapContainer
        center={[20, 0]}
        zoom={2}
        minZoom={2}
        maxZoom={18}
        maxBounds={[[-90, -180], [90, 180]]}
        maxBoundsViscosity={1.0}
        worldCopyJump={false}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          noWrap={true}
        />
        <ClickHandler
          onMapClick={setSelectedLocation}
          pinModeActive={pinModeActive}
        />
        {pins.map((pin) => (
          <PinMarker key={pin.id} pin={pin} onClick={setSelectedPin} />
        ))}
      </MapContainer>

      {selectedLocation && (
        <NoteModal
          location={selectedLocation}
          currentUser={currentUser}
          onClose={() => {
            setSelectedLocation(null);
            setPinModeActive(false);
          }}
          onSaved={() => {
            fetchPins();
            setSelectedLocation(null);
            setPinModeActive(false);
          }}
        />
      )}

      {selectedPin && (
        <NoteModal
          pin={selectedPin}
          currentUser={currentUser}
          onClose={() => setSelectedPin(null)}
        />
      )}
    </>
  );
}

export default Map;
