import axiosInstance from "./axiosInstance";

//  POST CONTACT MESSAGE || USER AND ADMIN
const ContactMessage = async (data) => {
  try {
    const response = await axiosInstance.post("/contact/message", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default ContactMessage;
;