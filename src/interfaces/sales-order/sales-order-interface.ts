export interface PriceDetail {
    SalesOrderID: string;
    SalesOrderPrice: number;
    Location: string;
};

export interface XenditPaymentRequestResponse {
  success: boolean;
  message: string;
  data: PaymentRequestData;
}

export interface PaymentRequestData {
  payment_request_id: string;
  country: string;
  currency: string;
  business_id: string;
  reference_id: string;
  description: string;
  metadata: PaymentRequestMetadata;
  created: string;
  updated: string;
  status: string;
  capture_method: string;
  channel_code: string;
  request_amount: number;
  channel_properties: ChannelProperties;
  type: string;
  actions: PaymentRequestAction[];
}

export interface PaymentRequestMetadata {
  order_id: string;
}

export interface ChannelProperties {
  expires_at: string;
}

export interface PaymentRequestAction {
  type: string;
  descriptor: string;
  value: string;
}