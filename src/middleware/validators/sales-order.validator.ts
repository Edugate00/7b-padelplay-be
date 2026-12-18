import z from "zod";
import { RequestHandler } from "express";

export const PaymentRequestSchema = z.object({
  bookingID: z.preprocess(
    (v) => (typeof v === "string" ? v : ""),
    z.string().trim().min(1, { message: "bookingID is required" }),
  )
});

export const XenditSimulatePaymentSchema = z.object({
  paymentRequestId: z.preprocess(
    (v) => (typeof v === "string" ? v : ""),
    z.string().trim().min(1, { message: "paymentMethodId is required" }),
  ),
  amount: z.number().min(0),
  distChan: z.string().trim().min(1, { message: "distChan is required" }),
});

export const CreateSalesOrderSchema = z.object({
  customerName: z.string().trim().min(1, { message: "customerName is required" }),
  phoneNumber: z.string().trim().min(1, { message: "phoneNumber is required" }),
  email: z.string().trim().email({ message: "email is invalid" }),
  notes: z.string().optional().default(""),
  isHold: z.string().optional().default(""),
  // salesGroup: z.enum(["DIN", "TAW"]),
  tableNumber: z.string().trim().min(1, { message: "tableNumber is required" }),
  salesOrderItems: z
    .array(
      z.object({
        itemNumber: z.string().trim().min(1, { message: "itemNumber is required" }),
        highLevelItem: z.string().trim().min(1, { message: "highLevelItem is required" }),
        materialId: z.string().trim().min(1, { message: "materialId is required" }),
        quantity: z
          .string()
          .trim()
          .regex(/^\d+$/, { message: "quantity must be a whole number" }),
      }),
    )
    .min(1, { message: "salesOrderItems must not be empty" }),
});

export const CreateSalesOrderMW: RequestHandler = (req, res, next) => {
  const parsed = CreateSalesOrderSchema.safeParse(req.body);
  if (!parsed.success) {
    const { fieldErrors, formErrors } = parsed.error.flatten();
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: {
        ...fieldErrors,
        _form: formErrors,
      },
    });
  }
  res.locals.createSalesOrder = parsed.data;
  return next();
};

export const PaymentRequestMW: RequestHandler = (req, res, next) => {
  const parsed = PaymentRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    const { fieldErrors, formErrors } = parsed.error.flatten();
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: {
        ...fieldErrors,
        _form: formErrors,
      },
    });
  }
  res.locals.order = parsed.data; 
  return next();
};

export const XenditSimulatePaymentMW: RequestHandler = (req, res, next) => {
  const parsed = XenditSimulatePaymentSchema.safeParse(req.body);
  if (!parsed.success) {
    const { fieldErrors, formErrors } = parsed.error.flatten();
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: {
        ...fieldErrors,
        _form: formErrors,
      },
    });
  }
  res.locals = parsed.data; // { bookingID }
  return next();
};