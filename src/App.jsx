import { useState, useEffect } from "react";
import Map from "./components/Map";
import AuthModal from "./components/AuthModal";
import Sidebar from "./components/Sidebar";
import { getCurrentUser, getUserProfile, logoutUser } from "./lib/auth";
import { supabase } from "./lib/supabase";
import { motion } from 'motion/react'
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [pins, setPins] = useState([]);
  const [selectedPin, setSelectedPin] = useState(null);
  const [loading, setLoading] = useState(true);

  async function initUser() {
    const currentUser = await getCurrentUser();
    if (currentUser) {
      const prof = await getUserProfile(currentUser.id);
      setUser(currentUser);
      setProfile(prof);
    } else {
      setShowAuth(true);
    }
    setLoading(false);
  }

  async function fetchPins() {
    const { data } = await supabase.from("pins").select("*");
    if (data) setPins(data);
  }

  async function handleAuthSuccess() {
    const currentUser = await getCurrentUser();
    const prof = await getUserProfile(currentUser.id);
    setUser(currentUser);
    setProfile({ ...prof, id: currentUser.id });
    setShowAuth(false);
    fetchPins();
  }

  async function handleLogout() {
    await logoutUser();
    setUser(null);
    setProfile(null);
    setShowAuth(true);
  }

  useEffect(() => {
    const loadUser = async () => {
      await initUser();
    };
    loadUser();
  }, []);

  if (loading)
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Georgia, serif",
          fontSize: "1.2rem",
          color: "#888",
        }}
      >
        Loading Atlas...
      </div>
    );

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      {showAuth && <AuthModal onSuccess={handleAuthSuccess} />}

      {user && (
        <>
          <Sidebar
            pins={pins}
            currentUser={{ ...user, username: profile?.username }}
            onPinDeleted={fetchPins}
            onPinClick={setSelectedPin}
          />

          {/* Logout Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              if (window.confirm(`Log out of ${profile?.username}?`)) {
                handleLogout();
              }
            }}
            style={{
              position: "fixed",
              top: "16px",
              right: "16px",
              zIndex: 1000,
              background: "#fffdf5",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "10px 16px",
              cursor: "pointer",
              fontFamily: "Georgia, serif",
              fontSize: "0.95rem",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            👤 {profile?.username} · Log out
          </motion.button>

          <Map
            currentUser={{ ...user, username: profile?.username }}
            pins={pins}
            setPins={setPins}
            selectedPin={selectedPin}
            setSelectedPin={setSelectedPin}
            fetchPins={fetchPins}
          />
        </>
      )}
    </div>
  );
}

export default App;
