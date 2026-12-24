/** Inline sprite defining the WhatsApp glyph once; reference it with <WhatsAppIcon />. */
export function WhatsAppSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="wa" viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.3 0-.4.1-.6l.4-.4.2-.4v-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3a2.9 2.9 0 0 0-.9 2.1c0 1.300.9 2.5 1 2.700.1.2 1.8 2.8 4.4 3.9 1.600.7 2.200.8 3 .6.5-.1 1.5-.6 1.7-1.2s.2-1.100.1-1.2-.3-.2-.5-.3Z" />
      </symbol>
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg className="wa-i" aria-hidden="true">
      <use href="#wa" />
    </svg>
  );
}
