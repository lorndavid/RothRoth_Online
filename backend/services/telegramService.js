const User = require('../models/User');

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendTelegramMessage(message) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

  if (!token || !chatId) {
    return { configured: false };
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: 'HTML'
    })
  });

  return { configured: true, ok: response.ok, status: response.status };
}

exports.notifyPaidOrder = async (order) => {
  const user =
    order.user && typeof order.user === 'object' && order.user.email
      ? order.user
      : await User.findById(order.user).select('name email phone telegram');
  const customer = order.shippingAddress?.fullName || 'Customer';
  const delivery =
    order.shippingAddress?.deliveryMode === 'duc'
      ? `DUC - ${order.shippingAddress?.roomNumber || ''}`.trim()
      : `${order.shippingAddress?.street || ''} ${order.shippingAddress?.city || ''}`.trim();
  const address = [
    order.shippingAddress?.street,
    order.shippingAddress?.city,
    order.shippingAddress?.province,
    order.shippingAddress?.country
  ]
    .filter(Boolean)
    .join(', ');
  const telegramName = user?.telegram?.username ? `@${user.telegram.username}` : user?.telegram?.link || 'Not linked';
  const items = (order.items || [])
    .map((item) => {
      const promotion = item.promotion?.badgeText ? ` (${item.promotion.badgeText})` : '';
      return `- ${escapeHtml(item.name)} x${item.quantity} = $${Number(item.price * item.quantity || 0).toFixed(2)}${promotion}`;
    })
    .join('\n');

  return sendTelegramMessage(
    [
      '<b>Glow & Purity paid order</b>',
      `Order: ${escapeHtml(order.orderNumber)}`,
      `Customer: ${escapeHtml(customer)}`,
      `Phone: ${escapeHtml(order.shippingAddress?.phone || user?.phone || 'Not provided')}`,
      `Telegram: ${escapeHtml(telegramName)}`,
      '',
      '<b>Items</b>',
      items || '- No items',
      '',
      `Total: $${Number(order.total || 0).toFixed(2)}`,
      `Delivery: ${escapeHtml(delivery || 'Not provided')}`,
      `Address: ${escapeHtml(address || 'Not provided')}`,
      `Transaction: ${escapeHtml(order.payment?.transactionId || order.payment?.khqr?.md5 || 'Pending')}`
    ].join('\n')
  );
};
