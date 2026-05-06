import { MessageSquare } from 'lucide-react';

export function WhatsAppButton() {
  const text = encodeURIComponent('Здравствуйте, BARSO! Хочу узнать о каталоге и рассчитать проект.');

  return (
    <a
      href={`https://wa.me/996509555777?text=${text}`}
      target="_blank"
      rel="noreferrer"
      className="whatsapp"
      aria-label="Написать BARSO в WhatsApp"
    >
      <MessageSquare className="h-5 w-5" />
      WhatsApp
    </a>
  );
}
