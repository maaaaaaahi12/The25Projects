export function Loader({ text = "Loading delicious recipes..." }) {
  console.log(text);
  return (
    <div
      style={{
        height: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          border: "6px solid #fde68a",
          borderTop: "6px solid #f97316",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "white",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <span
          style={{
            fontSize: "35px",
          }}
        >
          🍔
        </span>
      </div>

      <p
        style={{
          marginTop: "25px",
          fontSize: "20px",
          color: "#fff",
          fontWeight: "500",
          letterSpacing: "0.5px",
        }}
      >
        {text}
      </p>

      <style>
        {`
          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }

            100% {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}
