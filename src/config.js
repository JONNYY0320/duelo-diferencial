// Configuración de servicios externos.
// supaUrl / supaKey: proyecto de Supabase (salas en línea). La clave publicable es pública por diseño.
// geminiKey: se deja vacía en el repositorio. Ponla en src/config.local.js (no se sube a GitHub).
// geminiModels: se prueban en orden; si uno se satura o llega a su límite, se usa el siguiente.
window.DUELO_CONFIG = {supaUrl: 'https://wqmpmhtvzsmdlwsnfrfp.supabase.co', supaKey: 'sb_publishable_2oDzhHFqpzwVwhSjLhCfKg_lyNyWEg9', geminiKey: '', geminiModels: ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest', 'gemini-3-flash-preview']};
