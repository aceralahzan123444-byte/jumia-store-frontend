import axiosInstance from "./axiosInstance";

// CREATE A CHECKOUT ||  ONLY USER
const CreateCheckout = async (orderData) => {
  try {
    const response = await axiosInstance.post("/payment/create-checkout", {
      orderData,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

const verifyPaymobRedirect = async (queryParams) => {
  try {
    const response = await axiosInstance.get(
      `/payment/paymob-webhook?${queryParams}`,
    );
    return response.data;
  } catch (error) {
    console.log("Payment verification error:", error);
  }
};
const paymentService = { CreateCheckout, verifyPaymobRedirect };
export default paymentService;
