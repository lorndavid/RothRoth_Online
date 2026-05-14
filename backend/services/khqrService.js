const { BakongKHQR, IndividualInfo, MerchantInfo, khqrData } = require('bakong-khqr');
const ApiError = require('../utils/ApiError');

const FIELD_LIMITS = {
  accountId: 32,
  merchantName: 25,
  merchantCity: 15,
  merchantId: 32,
  acquiringBank: 32,
  billNumber: 25,
  mobileNumber: 25,
  storeLabel: 25,
  terminalLabel: 25,
  purposeOfTransaction: 25,
  additionalData: 99
};

function cleanText(value) {
  return String(value || '').trim();
}

function cleanMerchantCity(value) {
  return cleanText(value || 'PHNOMPENH').toUpperCase().replace(/\s+/g, '');
}

function cleanPhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (!digits) return undefined;
  return digits.startsWith('0') ? `855${digits.slice(1)}` : digits;
}

function configuredCurrency() {
  const currency = cleanText(process.env.BAKONG_KHQR_CURRENCY || 'USD').toUpperCase();
  if (!['USD', 'KHR'].includes(currency)) {
    throw new ApiError('BAKONG_KHQR_CURRENCY must be USD or KHR.', 500);
  }
  return currency;
}

function normalizeAmount(amount, currency) {
  const numericAmount = Number(amount || 0);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new ApiError('KHQR amount must be greater than 0.', 400);
  }

  const normalized = currency === 'KHR' ? Math.round(numericAmount) : Number(numericAmount.toFixed(2));
  if (String(normalized).length > 13) {
    throw new ApiError('KHQR amount is too large for Bakong.', 400);
  }
  return normalized;
}

function assertMaxLength(label, value, maxLength) {
  if (cleanText(value).length > maxLength) {
    throw new ApiError(`${label} is too long for Bakong KHQR.`, 500);
  }
}

function validateAccountId(accountId) {
  if (!accountId) {
    throw new ApiError('Missing Bakong KHQR configuration: BAKONG_ACCOUNT_USERNAME.', 500);
  }
  assertMaxLength('Bakong account username', accountId, FIELD_LIMITS.accountId);

  if (accountId.split('@').length !== 2) {
    throw new ApiError('Bakong account username must use the name@bank format.', 500);
  }
}

function khqrSettings() {
  const accountId = cleanText(process.env.BAKONG_ACCOUNT_USERNAME || process.env.BAKONG_KHQR_ACCOUNT_ID);
  const merchantName =
    cleanText(process.env.BAKONG_ACCOUNT_NAME || process.env.BAKONG_KHQR_MERCHANT_NAME) || 'GlowPurity';
  const merchantCity = cleanMerchantCity(process.env.BAKONG_KHQR_MERCHANT_CITY);
  const merchantId = cleanText(process.env.BAKONG_KHQR_MERCHANT_ID);
  const acquiringBank = cleanText(process.env.BAKONG_KHQR_ACQUIRING_BANK);
  const merchantType =
    process.env.BAKONG_KHQR_MERCHANT_TYPE === 'merchant' &&
    !process.env.BAKONG_ACCOUNT_USERNAME &&
    merchantId &&
    acquiringBank &&
    acquiringBank !== 'DemoBank'
      ? 'merchant'
      : 'individual';

  validateAccountId(accountId);
  assertMaxLength('Bakong account name', merchantName, FIELD_LIMITS.merchantName);
  assertMaxLength('Bakong merchant city', merchantCity, FIELD_LIMITS.merchantCity);

  if (merchantType === 'merchant') {
    if (!merchantId || !acquiringBank) {
      throw new ApiError('Missing Bakong merchant KHQR configuration.', 500);
    }
    assertMaxLength('Bakong merchant ID', merchantId, FIELD_LIMITS.merchantId);
    assertMaxLength('Bakong acquiring bank', acquiringBank, FIELD_LIMITS.acquiringBank);
  }

  return {
    accountId,
    merchantName,
    merchantCity,
    merchantId,
    acquiringBank,
    merchantType,
    currency: configuredCurrency()
  };
}

function addOptionalField(optionalData, fieldState, key, value, maxLength) {
  const normalized = cleanText(value);
  if (!normalized || normalized.length > maxLength) return;

  const nextLength = fieldState.additionalLength + 4 + normalized.length;
  if (nextLength > FIELD_LIMITS.additionalData) return;

  optionalData[key] = normalized;
  fieldState.additionalLength = nextLength;
}

function khqrOptionalData(order, settings, expiresAt) {
  const currency = settings.currency === 'USD' ? khqrData.currency.usd : khqrData.currency.khr;
  const optionalData = {
    currency,
    amount: normalizeAmount(order.total, settings.currency),
    expirationTimestamp: expiresAt.getTime(),
    merchantCategoryCode: '5999'
  };
  const fieldState = { additionalLength: 0 };

  addOptionalField(optionalData, fieldState, 'billNumber', order.orderNumber, FIELD_LIMITS.billNumber);
  addOptionalField(
    optionalData,
    fieldState,
    'mobileNumber',
    cleanPhone(process.env.BAKONG_PHONE_NUMBER),
    FIELD_LIMITS.mobileNumber
  );
  addOptionalField(optionalData, fieldState, 'storeLabel', settings.merchantName, FIELD_LIMITS.storeLabel);
  addOptionalField(optionalData, fieldState, 'terminalLabel', 'ONLINE', FIELD_LIMITS.terminalLabel);
  addOptionalField(
    optionalData,
    fieldState,
    'purposeOfTransaction',
    `Order ${order.orderNumber}`,
    FIELD_LIMITS.purposeOfTransaction
  );

  return optionalData;
}

function generateKhqrForOrder(order) {
  const settings = khqrSettings();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
  const optionalData = khqrOptionalData(order, settings, expiresAt);
  const khqr = new BakongKHQR();
  const response =
    settings.merchantType === 'merchant'
      ? khqr.generateMerchant(
          new MerchantInfo(
            settings.accountId,
            settings.merchantName,
            settings.merchantCity,
            settings.merchantId,
            settings.acquiringBank,
            optionalData
          )
        )
      : khqr.generateIndividual(
          new IndividualInfo(settings.accountId, settings.merchantName, settings.merchantCity, optionalData)
        );

  if (!response?.data?.qr || !response?.data?.md5) {
    throw new ApiError(response?.status?.message || 'Unable to generate KHQR payload.', 500);
  }

  if (!BakongKHQR.verify(response.data.qr)?.isValid) {
    throw new ApiError('Generated KHQR payload is invalid. Check the Bakong account username, currency, and amount.', 500);
  }

  return {
    qr: response.data.qr,
    md5: response.data.md5,
    expiresAt
  };
}

module.exports = { generateKhqrForOrder };
