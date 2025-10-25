# PROTON Europe Landing (Rojo PROTON + Efectos)

## Ver local (Mac/PC)
1. Instala Node 18+ desde https://nodejs.org
2. En la carpeta del proyecto:
   ```bash
   npm install
   npm run dev
   ```
3. Abre http://localhost:5173

## Ver en iPhone usando tu Mac/PC como servidor local
En el Mac/PC, ejecuta:
```bash
npm run dev -- --host
```
Copia la URL "Network" (ej: http://192.168.1.105:5173) y ábrela en Safari del iPhone.

## Subir a Vercel (recomendado para iPhone)
1. Ve a https://vercel.com y crea sesión con tu email.
2. Clic **Add New → Project → Import… → Upload**.
3. **Arrastra y suelta** la carpeta `proton-landing` (no el ZIP).
4. Deja los valores por defecto (Vercel detecta Vite).
5. Espera el deploy y copia la URL (ej: https://proton-europe.vercel.app).
6. Abre esa URL en el iPhone.
