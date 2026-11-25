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