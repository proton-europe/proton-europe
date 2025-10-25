/* @jsxRuntime classic */
import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from './components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Badge } from './components/ui/badge'

function MagneticBackground(){
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {[...Array(18)].map((_,i)=> (
        <motion.div
          key={i}
          initial={{ opacity: 0.08, scale: 0.9 }}
          animate={{ x: [0, (i%2?1:-1)*30, (i%3? -1:1)*60, 0], y: [0, (i%2? -1:1)*20, (i%3?1:-1)*40, 0], rotate: [0, (i%2?6:-6), 0], opacity: [0.06, 0.1, 0.08] }}
          transition={{ duration: 24 + i, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-40 h-40 rounded-full blur-3xl"
          style={{ left: `${(i*13)%100}%`, top: `${(i*7)%100}%`, background: "radial-gradient(closest-side, rgba(255,255,255,0.08), rgba(255,0,0,0.08), transparent)" }}
        />
      ))}
      <svg className="absolute -right-24 -top-24 w-[60rem] h-[60rem] opacity-10" viewBox="0 0 600 600" fill="none">
        {[...Array(9)].map((_,i)=> (
          <motion.path key={i} d={`M 0 ${100+i*40} Q 150 ${120+i*40} 300 ${100+i*40} T 600 ${100+i*40}`} stroke="#ffffff" strokeWidth={i===0?1.5:1} initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 0] }} transition={{ duration: 12 + i*0.8, repeat: Infinity, ease: "easeInOut" }}/>
        ))}
      </svg>
      <motion.div className="absolute inset-0" initial={{ opacity: 0.12 }} animate={{ opacity: [0.12, 0.18, 0.12] }} transition={{ duration: 10, repeat: Infinity }} style={{ background: "radial-gradient(ellipse at 60% 30%, rgba(255,255,255,0.12), transparent 55%)" }} />
    </div>
  );
}

function MagneticButton({ children, className, ...props }){
  return (
    <motion.div whileHover={{ scale: 1.08, rotate: 1 }} whileTap={{ scale: 0.95 }}>
      <Button className={`transition-transform duration-300 ${className}`} {...props}>{children}</Button>
    </motion.div>
  );
}

export default function ProtonLanding(){
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const whatsappUrl = "https://wa.me/34627925103?text=Hola%20PROTON%20Europe%2C%20quiero%20agendar%20una%20demo%20y%20comparar%20mi%20sistema%20vs%20LN2";

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-700 text-neutral-50 relative">
      <MagneticBackground />

      <header className="sticky top-0 z-50 backdrop-blur bg-red-900/80 border-b border-red-700">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-red-900 grid place-content-center font-bold text-xl">P</div>
            <div className="leading-none">
              <p className="font-semibold text-white">PROTON Europe</p>
              <p className="text-xs text-red-200">WE MAKE FUTURE FRESH</p>
            </div>
          </motion.div>
          <MagneticButton className="bg-white text-red-800 hover:bg-red-50 rounded-2xl" onClick={()=> document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}>Agenda una demo</MagneticButton>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <motion.div style={{ y }} className="max-w-7xl mx-auto px-4 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white drop-shadow-lg">
              La congelación que no enfría:<br/> <span className="text-yellow-300">ordena el agua.</span>
            </h1>
            <p className="mt-6 text-lg text-red-100 max-w-lg">PROTON alinea las moléculas de agua (H₂O) antes de congelar. Textura, color y sabor de ‘día 1’ — sin químicos, sin trucos.</p>
            <div className="mt-10 flex gap-4 flex-wrap">
              <MagneticButton className="bg-yellow-300 text-red-900 hover:bg-yellow-200 rounded-2xl">Ver demo en Barcelona</MagneticButton>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MagneticButton className="bg-green-600 hover:bg-green-700 rounded-2xl">WhatsApp inmediato</MagneticButton>
              </a>
            </div>
          </div>
          <motion.div style={{ y }} className="relative">
            <div className="aspect-[4/3] bg-white/10 border border-red-200/30 rounded-3xl p-6 backdrop-blur-md shadow-2xl">
              <div className="grid grid-cols-3 gap-3 h-full">
                {["PF-3","PF-15","PF-30","PF-60","PF-150","REBORN","TU-300","TU-500","BF-100"].map((m,i)=>(
                  <motion.div key={i} whileHover={{ scale:1.1, rotate:1 }} className="rounded-2xl bg-red-950/40 border border-red-500/30 grid place-content-center text-xs md:text-sm font-semibold text-white shadow-inner">{m}</motion.div>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute -bottom-6 -right-6">
              <Badge className="bg-black/80 text-yellow-300 border border-yellow-400/20">Alineador de moléculas de agua (H₂O) con aire frío −35 °C</Badge>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Placeholder de Casos y Prominence para completar luego */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <Card className="rounded-3xl border-red-200 bg-red-50/10">
          <CardHeader>
            <CardTitle className="text-white">Casos de éxito (próximamente)</CardTitle>
          </CardHeader>
          <CardContent className="text-red-100">Aquí añadiremos Bluefin Balear, Font Gastronòmic, Bimbo Iberia, etc., con KPIs y ROI.</CardContent>
        </Card>
      </section>

      <section id="contacto" className="bg-red-950 border-t border-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="text-4xl font-bold mb-4">Hablemos de tu proyecto</h2>
            <p className="text-red-200 mb-6">Agenda una demo o pide tu comparativa real. En México, recuerda: PROTON es proveedor tecnológico de Bimbo y Sigma.</p>
            <div className="flex flex-col gap-2 text-sm text-red-100">
              <div className="flex items-center gap-2">📞 +34 627 925 103</div>
              <div className="flex items-center gap-2">✉️ info@protoneurope.com</div>
              <div className="flex items-center gap-2">📍 Barcelona • Düsseldorf • CDMX</div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MagneticButton className="bg-green-600 hover:bg-green-700 rounded-2xl">WhatsApp inmediato</MagneticButton>
              </a>
              <a href="mailto:info@protoneurope.com?subject=Quiero%20una%20demo%20PROTON&body=Producto:%20[]%0AVolumen:%20[]%0ASistema%20actual:%20[]%0AObjetivos:%20[]">
                <MagneticButton className="border border-white text-white rounded-2xl bg-transparent">Enviar email</MagneticButton>
              </a>
            </div>
            <form className="bg-red-900/40 border border-red-700/50 rounded-3xl p-6 grid gap-3 shadow-inner">
              <input className="px-4 py-3 rounded-2xl bg-red-950 border border-red-800 outline-none text-white placeholder-red-300" placeholder="Nombre y empresa"/>
              <input className="px-4 py-3 rounded-2xl bg-red-950 border border-red-800 outline-none text-white placeholder-red-300" placeholder="Email"/>
              <input className="px-4 py-3 rounded-2xl bg-red-950 border border-red-800 outline-none text-white placeholder-red-300" placeholder="Teléfono"/>
              <textarea className="px-4 py-3 rounded-2xl bg-red-950 border border-red-800 outline-none text-white placeholder-red-300 min-h-28" placeholder="Cuéntanos tu caso (producto, volumen, sistema actual, objetivos)"></textarea>
              <MagneticButton className="bg-yellow-300 text-red-900 hover:bg-yellow-200 rounded-2xl">Quiero mi comparación</MagneticButton>
            </form>
          </div>
        </div>
        <div className="border-t border-red-800 text-center py-6 text-sm text-red-300">
          © {new Date().getFullYear()} PROTON Europe S.L. • Diseño magnético con pasión japonesa.
        </div>
      </section>
    </div>
  );
}
