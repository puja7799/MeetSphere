let IS_PROD = true;

const server = IS_PROD
  ? "https://meetsphere-oqsd.onrender.com"
  : "http://localhost:8000";

export default server;