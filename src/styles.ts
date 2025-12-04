// styles.ts
export const styles = {
  outer: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e8dbff, #f4ecff)",
    padding: 40,
    textAlign: "center" as const,
  },

  homeContainer: {
    marginTop: 120,
    textAlign: "center" as const,
  },

  homeTitle: {
    fontSize: 48,
    color: "#4a148c",
    fontWeight: 800,
  },

  homeSubtitle: {
    fontSize: 20,
    color: "#6a1b9a",
    marginBottom: 40,
  },

  homeMenuButton: {
    width: "300px",
    margin: "12px auto",
    background: "#7e57c2",
    color: "white",
    padding: "14px 30px",
    borderRadius: 12,
    border: "none",
    fontSize: 22,
    cursor: "pointer",
    fontWeight: 600,
    display: "block",
  },

  reviewMenu: {
    marginTop: 120,
    textAlign: "center" as const,
  },

  menuButton: {
    display: "block",
    width: "300px",
    margin: "12px auto",
    background: "#4CAF50",
    color: "white",
    padding: "12px 25px",
    borderRadius: 10,
    border: "none",
    fontSize: 20,
    cursor: "pointer",
    fontWeight: 600,
  },

  reviewWrapper: {
    textAlign: "center" as const,
    marginTop: 60,
  },

  cardReview: {
    background: "white",
    maxWidth: 600,
    margin: "20px auto",
    padding: 25,
    borderRadius: 12,
    textAlign: "left" as const,
    whiteSpace: "pre-wrap" as const,
  },

  cardTitle: {
    fontSize: 24,
    marginBottom: 10,
  },

  cardText: {
    fontSize: 18,
    lineHeight: 1.6,
  },

  slideNavRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
    maxWidth: 600,
    marginLeft: "auto",
    marginRight: "auto",
  },

  navButton: {
    background: "#6a1b9a",
    color: "white",
    padding: "10px 20px",
    borderRadius: 8,
    fontSize: 18,
    border: "none",
    cursor: "pointer",
  },

  exitButton: {
    background: "#9575cd",
    color: "white",
    padding: "10px 20px",
    borderRadius: 8,
    fontSize: 18,
    border: "none",
    cursor: "pointer",
  },

  title: {
    fontSize: 34,
    marginBottom: 20,
    color: "#4a148c",
  },

  statsBox: {
    background: "#ffffffaa",
    padding: "10px 20px",
    borderRadius: 12,
    display: "inline-flex",
    gap: 20,
    marginBottom: 20,
  },

  card: {
    width: 420,
    margin: "0 auto",
    background: "white",
    padding: 25,
    borderRadius: 14,
  },

  input: {
    padding: 12,
    width: "80%",
    borderRadius: 8,
    border: "1px solid #ccc",
    marginTop: 20,
    fontSize: 16,
  },

  buttonRow: {
    marginTop: 20,
    display: "flex",
    justifyContent: "center",
    gap: 10,
    flexWrap: "wrap" as const,
  },

  hintButton: {
    background: "#ffa726",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },

  checkButton: {
    background: "#1e88e5",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },

  clearButton: {
    background: "#757575",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },

  answerButton: {
    background: "#43a047",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },

  traceButton: {
    background: "#6a1b9a",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },

  nextButton: {
    marginTop: 25,
    background: "#7e57c2",
    color: "white",
    padding: "12px 30px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
  },

  result: {
    fontSize: 20,
    fontWeight: 600,
    marginTop: 15,
  },

  infoBox: {
    background: "#fff3cd",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
  },

  infoBoxGreen: {
    background: "#e8f5e9",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
  },

  traceBox: {
    background: "#f3e5f5",
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
    textAlign: "left" as const,
  },
};
