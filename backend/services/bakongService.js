function parseBakongResult(result) {
  const responseCode = result?.responseCode;
  const message = result?.responseMessage || '';
  const data = result?.data || null;
  const errorCode = result?.errorCode;

  if (responseCode === 0 && data) {
    return { state: 'paid', responseCode, message, data };
  }
  if (responseCode === 1 && /not found/i.test(message)) {
    return { state: 'not_found', responseCode, message, data };
  }
  if (responseCode === 1 && /unauthorized|token|code invalid/i.test(message)) {
    return { state: 'unauthorized', responseCode, errorCode, message, data };
  }
  if (responseCode === 1) {
    return { state: 'api_error', responseCode, errorCode, message, data };
  }

  return { state: 'unknown', responseCode, errorCode, message, data };
}

exports.checkTransactionByMd5 = async (md5) => {
  const baseUrl = process.env.BAKONG_PROD_BASE_API_URL || process.env.BAKONG_API_BASE_URL;
  const accessToken = process.env.BAKONG_ACCESS_TOKEN || process.env.BAKONG_API_TOKEN;

  if (!baseUrl || !accessToken) {
    return {
      configured: false,
      state: 'not_configured',
      message: 'Bakong API credentials are not configured.'
    };
  }

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/v1/check_transaction_by_md5`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ md5 })
    });

    const text = await response.text();
    let payload;
    try {
      payload = text ? JSON.parse(text) : {};
    } catch {
      payload = { responseMessage: text || response.statusText };
    }

    const parsed = parseBakongResult(payload);
    return {
      configured: true,
      httpStatus: response.status,
      ...parsed,
      raw: payload
    };
  } catch (error) {
    return {
      configured: true,
      state: 'api_error',
      message: error.message || 'Unable to reach Bakong payment verification.',
      raw: { message: error.message }
    };
  }
};
