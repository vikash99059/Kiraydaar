import { kiryedarApi } from '../api/kiryedarApi';

export function cleanPhoneDigits(phone) {
  if (!phone) return '';
  const digits = String(phone).replace(/[^0-9]/g, '');
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  return digits;
}

export function buildTelHref(mobile) {
  const digits = cleanPhoneDigits(mobile);
  return digits ? `tel:${digits}` : '#';
}

export function buildWhatsAppHref(whatsappNumber, locality) {
  const digits = cleanPhoneDigits(whatsappNumber);
  if (!digits) return '#';
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;
  const loc = locality || 'Aurangabad';
  const message = `Hello, I found your room on Kiraydaar. I am interested in your room located in ${loc}, Aurangabad. Is the room currently available? Please share more details about the rent and facilities. Thank you.`;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export function handleCallOwnerClick(room) {
  if (room?.id) {
    kiryedarApi.recordContactEvent(room.id, 'CALL_CLICK');
  }
}

export function handleWhatsAppOwnerClick(room) {
  if (room?.id) {
    kiryedarApi.recordContactEvent(room.id, 'WHATSAPP_CLICK');
  }
}
