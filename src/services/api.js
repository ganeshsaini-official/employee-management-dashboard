import axios from "axios";

export const fetchEmployees = async () => {
  try {
    const response = await axios.post("/api/gettabledata.php", {
      username: "test",
      password: "123456",
    });

    const rawData = response?.data?.TABLE_DATA?.data || [];    

    const formattedData = rawData.map((emp, index) => ({
      id: index,
      name: emp[0],
      position: emp[1],
      city: emp[2],
      extension: emp[3],
      joiningDate: emp[4],
      salary: Number(emp[5].replace(/[$,]/g, "")),
      salaryFormatted: emp[5],
    }));

    return formattedData;

  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};