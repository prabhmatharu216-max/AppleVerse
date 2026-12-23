
const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

const currency = (amount) =>
  Number(amount || 0).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR'
  });

const emailLayout = (title, subtitle, content) => `
<!DOCTYPE html>
<html>
<body style="margin:0;background:#f5f5f7;font-family:Arial,sans-serif;">

  <div style="max-width:600px;margin:30px auto;background:#ffffff;border-radius:20px;overflow:hidden;">

    <div style="background:#1d1d1f;color:white;padding:35px;text-align:center;">
      <h1 style="margin:0;font-size:30px;">AppleVerse</h1>
      <p style="color:#cccccc;font-size:13px;">
        Your world of Apple.
      </p>
    </div>

    <div style="padding:30px;">
      <h2 style="color:#1d1d1f;margin-top:0;">
        ${escapeHtml(title)}
      </h2>

      <p style="color:#86868b;line-height:1.7;">
        ${escapeHtml(subtitle)}
      </p>

      ${content}
    </div>

    <div style="background:#f5f5f7;padding:25px;text-align:center;color:#86868b;font-size:12px;line-height:1.7;">
      Thank you for choosing AppleVerse.<br>
      Your destination for Apple products.<br><br>
      This is an automated notification.<br>
      &copy; ${new Date().getFullYear()} AppleVerse.
    </div>

  </div>
</body>
</html>
`;

export const welcomeTemplate = (user) =>
  emailLayout(
    `Welcome, ${user.name}!`,
    'Your AppleVerse journey starts here.',
    `
      <p style="line-height:1.8;color:#333;">
        Your account has been created successfully.
        Discover premium Apple products and enjoy
        a personalized shopping experience.
      </p>

      <div style="background:#f5f5f7;padding:20px;border-radius:12px;">
        <h3 style="margin-top:0;">Explore AppleVerse</h3>

        <p>✓ Discover Apple products</p>
        <p>✓ Compare your favourite devices</p>
        <p>✓ Get AI-powered recommendations</p>
        <p>✓ Manage and track your orders</p>
      </div>

      <p style="color:#86868b;">
        We're excited to have you with us!
      </p>
    `
  );

export const orderConfirmationTemplate = (order) => {
  const rows = (order.orderItems || []).map(item => `
    <tr>
      <td style="padding:12px;border-bottom:1px solid #eee;">
        ${escapeHtml(item.name)}
      </td>

      <td style="padding:12px;border-bottom:1px solid #eee;">
        ${escapeHtml(item.quantity)}
      </td>

      <td style="padding:12px;border-bottom:1px solid #eee;text-align:right;">
        ${currency(item.price * item.quantity)}
      </td>
    </tr>
  `).join('');

  return emailLayout(
    'Order Received!',
    `Hi ${order.user?.name || 'Customer'}, we have received your order.`,
    `
      <div style="background:#f5f5f7;padding:18px;border-radius:12px;">
        <strong>Order ID:</strong>
        ${escapeHtml(order.id || order._id || '')}
        <br><br>

        <strong>Order Status:</strong>
        ${escapeHtml(order.orderStatus)}
        <br><br>

        <strong>Payment Method:</strong>
        ${escapeHtml(order.paymentMethod)}
        <br><br>

        <strong>Payment Status:</strong>
        ${escapeHtml(order.paymentStatus)}
      </div>

      <h3>Order Summary</h3>

      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr style="background:#1d1d1f;color:white;">
          <th style="padding:12px;text-align:left;">Product</th>
          <th style="padding:12px;">Qty</th>
          <th style="padding:12px;text-align:right;">Amount</th>
        </tr>

        ${rows}
      </table>

      <div style="padding:20px;background:#f5f5f7;border-radius:12px;margin-top:20px;">
        <p>Subtotal: ${currency(order.itemsPrice)}</p>
        <p>Shipping: ${currency(order.shippingPrice)}</p>
        <p>Tax: ${currency(order.taxPrice)}</p>

        <h2 style="color:#0071e3;">
          Total: ${currency(order.totalPrice)}
        </h2>
      </div>

      <p style="color:#86868b;line-height:1.7;">
        We'll notify you when your order status changes.
      </p>
    `
  );
};

export const orderStatusTemplate = (order) => {
  const status = order.orderStatus;

  const statusDetails = {
    Pending: {
      title: 'Order Pending',
      message: 'Your order is awaiting processing.',
      color: '#f59e0b'
    },
    Processing: {
      title: 'Order Processing',
      message: 'We are preparing your order.',
      color: '#0071e3'
    },
    Shipped: {
      title: 'Your Order Has Shipped!',
      message: 'Your AppleVerse order is on its way.',
      color: '#0071e3'
    },
    Delivered: {
      title: 'Order Delivered!',
      message: 'Your order has been marked as delivered. Enjoy your new Apple products!',
      color: '#16a34a'
    },
    Cancelled: {
      title: 'Order Cancelled',
      message: 'Your order has been cancelled. Contact support if you need assistance.',
      color: '#dc2626'
    }
  };

  const details = statusDetails[status] || {
    title: 'Order Updated',
    message: 'Your order status has changed.',
    color: '#0071e3'
  };

  return emailLayout(
    details.title,
    `Hi ${order.user?.name || 'Customer'}, here is an update on your order.`,
    `
      <div style="background:#f5f5f7;padding:20px;border-radius:12px;">

        <p>
          <strong>Order ID:</strong>
          ${escapeHtml(order.id || order._id || '')}
        </p>

        <p>
          <strong>Total Amount:</strong>
          ${currency(order.totalPrice)}
        </p>

        <div style="background:${details.color};color:white;padding:14px;border-radius:10px;text-align:center;">
          ${escapeHtml(status)}
        </div>

      </div>

      <p style="line-height:1.8;color:#333;">
        ${escapeHtml(details.message)}
      </p>
    `
  );
};
