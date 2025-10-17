import nodemailer from 'nodemailer'

const emailConfig = {
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
}

const transporter = nodemailer.createTransport(emailConfig)

export interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'UniCart <noreply@unicart.com>',
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    }

    const result = await transporter.sendMail(mailOptions)
    console.log('Email sent successfully:', result.messageId)
    return true
  } catch (error) {
    console.error('Error sending email:', error)
    return false
  }
}

// Email templates
export function getWelcomeEmailTemplate(name: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to UniCart</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to UniCart!</h1>
          <p>Your account has been created successfully</p>
        </div>
        <div class="content">
          <h2>Hello ${name}!</h2>
          <p>Welcome to UniCart, your one-stop destination for all your shopping needs. We're excited to have you on board!</p>
          <p>With your new account, you can:</p>
          <ul>
            <li>Browse thousands of products</li>
            <li>Create wishlists</li>
            <li>Track your orders</li>
            <li>Write reviews</li>
            <li>Enjoy exclusive member benefits</li>
          </ul>
          <p>Ready to start shopping?</p>
          <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/products" class="button">Start Shopping</a>
          <p>If you have any questions, feel free to contact our support team.</p>
          <p>Happy shopping!</p>
          <p><strong>The UniCart Team</strong></p>
        </div>
        <div class="footer">
          <p>This email was sent from UniCart. If you didn't create an account, please ignore this email.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export function getOrderConfirmationTemplate(orderData: {
  orderNumber: string
  customerName: string
  totalAmount: number
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
  shippingAddress: any
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .order-details { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
        .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
        .total { font-weight: bold; font-size: 18px; padding: 15px 0; border-top: 2px solid #667eea; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase</p>
        </div>
        <div class="content">
          <h2>Hello ${orderData.customerName}!</h2>
          <p>Your order has been confirmed and is being processed. Here are your order details:</p>
          
          <div class="order-details">
            <h3>Order #${orderData.orderNumber}</h3>
            <p><strong>Order Date:</strong> ${new Date().toLocaleDateString()}</p>
            
            <h4>Items Ordered:</h4>
            ${orderData.items.map(item => `
              <div class="item">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            `).join('')}
            
            <div class="total">
              <span>Total: $${orderData.totalAmount.toFixed(2)}</span>
            </div>
          </div>
          
          <h4>Shipping Address:</h4>
          <p>
            ${orderData.shippingAddress.firstName} ${orderData.shippingAddress.lastName}<br>
            ${orderData.shippingAddress.address}<br>
            ${orderData.shippingAddress.city}, ${orderData.shippingAddress.state} ${orderData.shippingAddress.zipCode}<br>
            ${orderData.shippingAddress.country}
          </p>
          
          <p>You will receive a shipping confirmation email once your order is dispatched.</p>
          <p>If you have any questions about your order, please contact our support team.</p>
          
          <p>Thank you for choosing UniCart!</p>
          <p><strong>The UniCart Team</strong></p>
        </div>
        <div class="footer">
          <p>This email was sent from UniCart regarding your recent order.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export function getPasswordResetTemplate(name: string, resetLink: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Password Reset</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Password Reset Request</h1>
        </div>
        <div class="content">
          <h2>Hello ${name}!</h2>
          <p>We received a request to reset your password for your UniCart account.</p>
          <p>Click the button below to reset your password:</p>
          <a href="${resetLink}" class="button">Reset Password</a>
          <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
          <p><a href="${resetLink}">${resetLink}</a></p>
          <p><strong>This link will expire in 1 hour for security reasons.</strong></p>
          <p>If you didn't request a password reset, please ignore this email. Your password will remain unchanged.</p>
          <p>If you have any questions, contact our support team.</p>
          <p><strong>The UniCart Team</strong></p>
        </div>
        <div class="footer">
          <p>This email was sent from UniCart. If you didn't request a password reset, please ignore this email.</p>
        </div>
      </div>
    </body>
    </html>
  `
}
