import axiosInstance from "../utils/axiosInstance";

export const processPayment = (data) => {
  return axiosInstance.post("payments/process/", data);
};

export const getMyPayments = () => {
  return axiosInstance.get("payments/my/");
};

export const getPaymentDetail = (txnId) => {
  return axiosInstance.get(`payments/detail/${txnId}/`);
};

export const getAllPayments = () => {
  return axiosInstance.get("payments/all/");
};