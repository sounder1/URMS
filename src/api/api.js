import axios from "axios";

const API_BASE_URL =
  "https://dev341395.service-now.com/api/1843863/rake_management_api/";

// ⚠️ For demo only – move to env later
const USERNAME = "admin";
const PASSWORD = "+Z9IVo4/pbwB";

const authHeader = {
  auth: {
    username: USERNAME,
    password: PASSWORD,
  },
};

export const getRakes = async () => {
  const res = await axios.get(`${API_BASE_URL}/rakeget`, authHeader);
  return res.data.result || [];
};

export const getWagons = async () => {
  const res = await axios.get(`${API_BASE_URL}/wagonget`, authHeader);
  return res.data.result || [];
};
