import Stripe from "stripe";

export const createPaymentIntent = async (req, res) => {
  try {
        console.log("BODY:", req.body);
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const { price } = req.body;
    
    console.log("PRICE:", price);
    console.log("AMOUNT:", Math.round(Number(price) * 100));

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(price * 100),
      currency: "usd",
      payment_method_types: ["card"],
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Payment Intent Failed",
    });
  }
};