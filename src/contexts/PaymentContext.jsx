import React, { createContext, useContext } from 'react';
import { useWalletClient } from "wagmi";
import { useCallback } from "react";
import axios from "axios";
import { withPaymentInterceptor, decodeXPaymentResponse } from "x402-axios";

const PaymentContext = createContext();

export const usePaymentContext = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePaymentContext must be used within a PaymentProvider');
  }
  return context;
};

export function usePayment() {
  const { data: walletClient, isError, isLoading } = useWalletClient();

  const createSession = useCallback(async (amount = "$0.001") => {
    if (!walletClient || !walletClient.account) throw new Error("please connect your wallet");
    if (isError) throw new Error("wallet not connected");
    if (isLoading) throw new Error("wallet is loading");
    
    const baseClient = axios.create({
        baseURL: "https://payments.vistara.dev",
        headers: {
            "Content-Type": "application/json",
        },
    });
    
    const apiClient = withPaymentInterceptor(baseClient, walletClient);
    const response = await apiClient.post("/api/payment", { amount });
    const paymentResponse = response.config.headers["X-PAYMENT"];
    
    if (!paymentResponse) throw new Error("payment response is absent");
    const decoded = decodeXPaymentResponse(paymentResponse);
    console.log(`decoded payment response: ${JSON.stringify(decoded)}`);
    
    return decoded;
  }, [walletClient, isError, isLoading]);

  return { createSession };
}

export const PaymentProvider = ({ children }) => {
  const payment = usePayment();

  const purchasePlaybook = async () => {
    try {
      await payment.createSession("$2.00");
      return true;
    } catch (error) {
      console.error('Payment failed:', error);
      throw error;
    }
  };

  const purchaseAlert = async () => {
    try {
      await payment.createSession("$0.50");
      return true;
    } catch (error) {
      console.error('Payment failed:', error);
      throw error;
    }
  };

  const upgradeToPro = async () => {
    try {
      await payment.createSession("$15.00");
      return true;
    } catch (error) {
      console.error('Payment failed:', error);
      throw error;
    }
  };

  const value = {
    purchasePlaybook,
    purchaseAlert,
    upgradeToPro
  };

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  );
};