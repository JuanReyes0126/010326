/* ============================================================
   CREDENCIALES DEMO — EXCLUSIVAS DEL ENTORNO DE DESARROLLO
   ------------------------------------------------------------
   ⚠️ SEGURIDAD (auditoría C-3):
   En el build de producción (`npm run build`), Vite sustituye
   `import.meta.env.DEV` por `false` y el minificador elimina
   los literales: el bundle desplegable NO contiene ninguna
   credencial (verificable con grep sobre dist/).

   En `npm run dev` el portal sigue siendo evaluable.
   La autenticación real corresponde al backend (/server):
   Argon2id + sesiones HttpOnly — ver docs/SERVER_DESIGN.md.
   ============================================================ */

export interface DemoCredentials {
  memberNo: string;
  password: string;
  mfaCode: string;
}

export const DEMO_CREDENTIALS: DemoCredentials | null = import.meta.env.DEV
  ? {
      memberNo: "0001234",
      password: "Demo2024!",
      mfaCode: "123456",
    }
  : null;
