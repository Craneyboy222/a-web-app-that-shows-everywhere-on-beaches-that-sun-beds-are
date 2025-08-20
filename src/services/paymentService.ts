import Stripe from 'stripe';

export class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2020-08-27' });
  }

  public async processPayment(amount: number, source: string, currency: string = 'usd') {
    try {
      const charge = await this.stripe.charges.create({
        amount,
        currency,
        source,
      });
      return charge;
    } catch (error) {
      throw new Error(`Payment failed: ${error.message}`);
    }
  }
}
