import React from "react";

const NewspaperText = () => {
  return (
    <div style={styles.outer}>
      <div style={styles.paper}>
        <h1 style={styles.title}>THE DAILY NEWS</h1>
        <h3 style={styles.subtitle}>Breaking World Report</h3>

        <div style={styles.text}>
          <p className="lead">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <p>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
            in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur.
          </p>

          <p>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa
            qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
      </div>

      {/* стили для первой буквы */}
      <style>
        {`
          .lead::first-letter {
            float: left;
            font-size: 48px;
            line-height: 1;
            padding-right: 8px;
            font-weight: bold;
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  outer: {
    width: "640px",
    margin: "20px auto",
    border: "4px double black",   // 🔥 двойная рамка
    padding: "10px",
    background: "#eae6dc"
  },
  paper: {
    padding: "20px",
    fontFamily: "Times New Roman, serif",
    background: "#fdfbf6"
  },
  title: {
    textAlign: "center",
    margin: 0,
    letterSpacing: "4px"
  },
  subtitle: {
    textAlign: "center",
    margin: "5px 0 15px",
    fontWeight: "normal",
    fontStyle: "italic"
  },
  text: {
    columnCount: 2,              // 📰 колонки
    columnGap: "25px",
    textAlign: "justify",
    fontSize: "14px",
    lineHeight: "1.6"
  }
};

export default NewspaperText;
