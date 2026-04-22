import { useState } from "react";

export const useHttp = () => {
  const [requestData, setRequestData] = useState({
    data: null,
    error: null,
    isLoading: false,
  });

  const makeApiCall = async (url, method, options) => {
    setRequestData({ ...requestData, isLoading: true });

    try {
      const response = await fetch(url, { method, ...options });

      const data = await response.json();

      setRequestData({ data, error: null, isLoading: false });
    } catch (error) {
      setRequestData({
        data: null,
        error: error.message || "something went wrong",
        isLoading: false,
      });
    }
  };

  return [makeApiCall, requestData];
};
