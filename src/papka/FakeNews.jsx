import React from "react";

const FakeNews = () => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.fake}>FAKE</div>
      <div style={styles.news}>NEWS</div>
    </div>
  );
};

const styles = {
  wrapper: {
    position: "relative",
    width: "900px",
    height: "450px",
    margin: "40px auto",
    background: "radial-gradient(circle at top, #3b4db7, #1c1f4a)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial Black, Impact, sans-serif",
  },

  fake: {
    position: "absolute",
    top: "120px",
    left: "200px",
    background: "#2f46b3",
    color: "#fff",
    padding: "30px 70px",
    fontSize: "90px",
    fontWeight: "900",
    letterSpacing: "4px",
  },

  news: {
    position: "absolute",
    top: "200px",          // 👈 ниже
    left: "300px",         // 👈 правее
    background: "#d62828",
    color: "#fff",
    padding: "30px 70px",
    fontSize: "90px",
    fontWeight: "900",
    letterSpacing: "4px",
  },
};

export default FakeNews;
