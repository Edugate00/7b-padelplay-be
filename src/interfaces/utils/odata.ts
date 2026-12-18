export interface IQueryParamsOData {
  $filter: string;
  $expand: string;
}

export interface SalesOrderPayload {
  customerName: string;
  phoneNumber: string;
  email: string;
  notes: string;
  isHold: string;
  // salesGroup: string;
  distChan: string;
  waiterId: string;
  tableNumber: string;
  salesOrderItems: SalesOrderItem[];
}

export interface SalesOrderItem {
  itemNumber: string;
  highLevelItem: string;
  materialId: string;
  quantity: string;
}

export interface IAuthorizationCredentials {
  cookie: Array<string>;
  csrf: string;
}

export interface CreateSalesOrderResponse {
  d: {
    customerName: string;
    phoneNumber: string;
    email: string;
    notes: string;
    isHold: string;
    distChan: string;
    waiterId: string;
    tableNumber: string;
    salesDocument: string;
  }
}