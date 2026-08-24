/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Endpoint del backend para el formulario de contacto */
  readonly VITE_CONTACT_ENDPOINT?: string;
  /** Número oficial de WhatsApp (cuando sea confirmado) */
  readonly VITE_WHATSAPP_NUMBER?: string;
  /** ID de analytics respetuoso con la privacidad (opcional) */
  readonly VITE_ANALYTICS_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
