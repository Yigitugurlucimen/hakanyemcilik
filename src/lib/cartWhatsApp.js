import { formatPrice, hasPrice, SHOW_PRICES } from "./formatPrice.js";

export const buildCartWhatsAppMessage = (items, subtotal, customer = {}, orderNumber = null) => {
  const lines = ["Merhaba, Hakan Yemcilik üzerinden sipariş vermek istiyorum.", ""];

  if (orderNumber) {
    lines.push(`Sipariş No: ${orderNumber}`, "");
  }

  if (customer.name || customer.phone || customer.address) {
    lines.push("--- Müşteri Bilgileri ---");
    if (customer.name) lines.push(`Ad Soyad: ${customer.name}`);
    if (customer.phone) lines.push(`Telefon: ${customer.phone}`);
    if (customer.address) lines.push(`Adres: ${customer.address}`);
    if (customer.note) lines.push(`Sipariş Notu: ${customer.note}`);
    lines.push("");
  }

  lines.push("--- Ürünler ---");

  items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name}`, `   Adet: ${item.quantity}`);
    if (!SHOW_PRICES) {
      lines.push("");
      return;
    }

    const linePrice = hasPrice(item.price)
      ? formatPrice(item.price * item.quantity)
      : "Fiyat sorulacak";
    lines.push(
      `   ${hasPrice(item.price) ? `Birim: ${formatPrice(item.price)}` : "Birim fiyat: belirtilmedi"}`,
      `   Satır: ${linePrice}`,
      ""
    );
  });

  if (SHOW_PRICES && subtotal != null) {
    lines.push(`Ara toplam (fiyatlı ürünler): ${formatPrice(subtotal)}`, "");
  }

  lines.push("Fiyat, teslimat ve ödeme için bilgi rica ederim. Teşekkürler.");
  return lines.join("\n");
};
