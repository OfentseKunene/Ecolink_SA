import { Resend } from 'resend';

const resend = new Resend('re_DGScxKfm_BG8ZV522G83dyHfMCnv7SwJi');

export async function sendOrderEmail({
  to,
  companyName,
  userDetails,
  orderDetails,
}: {
  to: string;
  companyName: string;
  userDetails: { name: string; email: string };
  orderDetails: { items: string[]; total: number };
}) {
  const htmlContent = `
    <div style="font-family: Arial; padding: 20px;">
    <h1 style="color: forestgreen;">${companyName}</h1>
      <h2>Thank you for your order, ${userDetails.name}!</h2>
      <p>Here are your order details:</p>
      <ul>
        ${orderDetails.items.map(item => `<li>${item}</li>`).join('')}
      </ul>
      <p><strong>Total:</strong> $${orderDetails.total}</p>
      <p>We'll be in touch soon!</p>
    </div>
  `;

  try {
    
    await resend.emails.send({
      from: `${companyName} <ecolinksa.orders@gmail.com>`,
      to,
      subject: companyName,
      html: htmlContent,
    });
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Email failed:', error);
  }
}
