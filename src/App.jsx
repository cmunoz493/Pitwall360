import React, { useState } from 'react';
import { Flag, Users, MapPin, Newspaper, Calendar, Clock, ExternalLink, Trophy, Gauge, CircleDot } from 'lucide-react';

const F1RED = '#E10600';
const F1GOLD = '#D4AF37';

const CALENDARIO = [
  { id: 1, gp: 'Gran Premio de Baréin', circuito: 'Circuito Internacional de Baréin', pais: '🇧🇭 Baréin', fecha: '08 Mar', estado: 'finalizado' },
  { id: 2, gp: 'Gran Premio de Arabia Saudita', circuito: 'Circuito Urbano de Jeddah', pais: '🇸🇦 Arabia Saudita', fecha: '15 Mar', estado: 'finalizado' },
  { id: 3, gp: 'Gran Premio de Australia', circuito: 'Albert Park', pais: '🇦🇺 Australia', fecha: '29 Mar', estado: 'finalizado' },
  { id: 4, gp: 'Gran Premio de Japón', circuito: 'Suzuka Circuit', pais: '🇯🇵 Japón', fecha: '12 Abr', estado: 'finalizado' },
  { id: 5, gp: 'Gran Premio de Miami', circuito: 'Miami International Autodrome', pais: '🇺🇸 EE. UU.', fecha: '03 May', estado: 'finalizado' },
  { id: 6, gp: 'Gran Premio de Mónaco', circuito: 'Circuito de Mónaco', pais: '🇲🇨 Mónaco', fecha: '24 May', estado: 'finalizado' },
  { id: 7, gp: 'Gran Premio de España', circuito: 'Circuit de Barcelona-Catalunya', pais: '🇪🇸 España', fecha: '07 Jun', estado: 'finalizado' },
  { id: 8, gp: 'Gran Premio de Gran Bretaña', circuito: 'Silverstone', pais: '🇬🇧 Reino Unido', fecha: '19 Jul', estado: 'finalizado' },
  { id: 9, gp: 'Gran Premio de los Países Bajos', circuito: 'Zandvoort', pais: '🇳🇱 Países Bajos', fecha: '23 Ago', estado: 'proxima' },
  { id: 10, gp: 'Gran Premio de Italia', circuito: 'Monza', pais: '🇮🇹 Italia', fecha: '06 Sep', estado: 'pendiente' },
  { id: 11, gp: 'Gran Premio de Singapur', circuito: 'Marina Bay', pais: '🇸🇬 Singapur', fecha: '04 Oct', estado: 'pendiente' },
  { id: 12, gp: 'Gran Premio de Abu Dabi', circuito: 'Yas Marina', pais: '🇦🇪 Emiratos Árabes Unidos', fecha: '06 Dic', estado: 'pendiente' },
];

const ESCUDERIAS = [
  { id: 'redbull', nombre: 'Red Bull Racing', color: '#1E41FF', pilotos: [{ nombre: 'Max Verstappen', numero: 1, pais: '🇳🇱' }, { nombre: 'Yuki Tsunoda', numero: 22, pais: '🇯🇵' }] },
  { id: 'ferrari', nombre: 'Scuderia Ferrari', color: '#E10600', pilotos: [{ nombre: 'Charles Leclerc', numero: 16, pais: '🇲🇨' }, { nombre: 'Lewis Hamilton', numero: 44, pais: '🇬🇧' }] },
  { id: 'mercedes', nombre: 'Mercedes-AMG Petronas', color: '#00D2BE', pilotos: [{ nombre: 'George Russell', numero: 63, pais: '🇬🇧' }, { nombre: 'Kimi Antonelli', numero: 12, pais: '🇮🇹' }] },
  { id: 'mclaren', nombre: 'McLaren F1 Team', color: '#FF8000', pilotos: [{ nombre: 'Lando Norris', numero: 4, pais: '🇬🇧' }, { nombre: 'Oscar Piastri', numero: 81, pais: '🇦🇺' }] },
  { id: 'astonmartin', nombre: 'Aston Martin', color: '#00594F', pilotos: [{ nombre: 'Fernando Alonso', numero: 14, pais: '🇪🇸' }, { nombre: 'Lance Stroll', numero: 18, pais: '🇨🇦' }] },
];

const CIRCUITOS = [
  { id: 1, nombre: 'Circuito de Mónaco', pais: '🇲🇨 Mónaco', longitud: '3.337 km', vueltas: 78, recordVuelta: '1:12.909', pilotoRecord: 'Lewis Hamilton (2021)' },
  { id: 2, nombre: 'Silverstone Circuit', pais: '🇬🇧 Reino Unido', longitud: '5.891 km', vueltas: 52, recordVuelta: '1:27.097', pilotoRecord: 'Max Verstappen (2020)' },
  { id: 3, nombre: 'Circuit de Spa-Francorchamps', pais: '🇧🇪 Bélgica', longitud: '7.004 km', vueltas: 44, recordVuelta: '1:46.286', pilotoRecord: 'Valtteri Bottas (2018)' },
  { id: 4, nombre: 'Autodromo Nazionale Monza', pais: '🇮🇹 Italia', longitud: '5.793 km', vueltas: 53, recordVuelta: '1:21.046', pilotoRecord: 'Rubens Barrichello (2004)' },
  { id: 5, nombre: 'Suzuka Circuit', pais: '🇯🇵 Japón', longitud: '5.807 km', vueltas: 53, recordVuelta: '1:30.983', pilotoRecord: 'Lewis Hamilton (2019)' },
];

const NOTICIAS = [
  { id: 1, titular: 'Últimas noticias y análisis de la Fórmula 1', medio: 'SoyMotor', url: 'https://www.soymotor.com/formula-1', color: F1RED },
  { id: 2, titular: 'Cobertura completa de la temporada de F1', medio: 'Mundo Deportivo', url: 'https://www.mundodeportivo.com/formula1/', color: F1GOLD },
  { id: 3, titular: 'Noticias, resultados y parrilla en tiempo real', medio: 'Motorsport.com', url: 'https://www.motorsport.com/f1/', color: '#1E41FF' },
];

function Header() {
  return (
    <header className="sticky top-0 z-20 bg-black/95 backdrop-blur border-b border-neutral-800">
      <div className="flex items-center gap-2 px-4 py-3">
        <Flag style={{ color: F1RED }} size={26} strokeWidth={2.5} />
        <h1 className="text-lg font-extrabold tracking-tight text-white">
          PitWall{' '}
          <span style={{ backgroundImage: `linear-gradient(90deg, ${F1RED}, ${F1GOLD})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            360
          </span>
        </h1>
      </div>
    </header>
  );
}

function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button onClick={onClick} className="flex flex-1 flex-col items-center gap-1 py-2.5 transition-colors" style={{ color: active ? F1RED : '#6B7280' }}>
      <Icon size={20} strokeWidth={active ? 2.5 : 2} />
      <span className="text-[10px] font-semibold">{label}</span>
      {active && <span className="mt-0.5 h-0.5 w-6 rounded-full" style={{ backgroundColor: F1RED }} />}
    </button>
  );
}

function BottomNav({ tab, setTab }) {
  const tabs = [
    { id: 'calendario', label: 'Calendario', icon: Calendar },
    { id: 'equipos', label: 'Equipos', icon: Users },
    { id: 'circuitos', label: 'Circuitos', icon: MapPin },
    { id: 'noticias', label: 'Noticias', icon: Newspaper },
  ];
  return (
    <nav className="sticky bottom-0 left-0 right-0 z-20 flex border-t border-neutral-800 bg-neutral-900/95 backdrop-blur">
      {tabs.map((t) => (
        <TabButton key={t.id} active={tab === t.id} onClick={() => setTab(t.id)} icon={t.icon} label={t.label} />
      ))}
    </nav>
  );
}

function EstadoBadge({ estado }) {
  const map = {
    finalizado: { text: 'Finalizado', style: { backgroundColor: '#1B1B1B', color: '#9CA3AF', borderColor: '#2A2A2A' } },
    proxima: { text: 'Próxima', style: { backgroundColor: `${F1RED}22`, color: F1RED, borderColor: `${F1RED}66` } },
    pendiente: { text: 'Pendiente', style: { backgroundColor: `${F1GOLD}1A`, color: F1GOLD, borderColor: `${F1GOLD}4D` } },
  };
  const s = map[estado] || map.pendiente;
  return (
    <span className="shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold" style={s.style}>
      {s.text}
    </span>
  );
}

function CalendarioTab() {
  return (
    <div className="space-y-2.5 p-4">
      {CALENDARIO.map((race) => (
        <div key={race.id} className="flex items-center gap-3 rounded-xl border p-3" style={race.estado === 'proxima' ? { borderColor: `${F1RED}66`, backgroundColor: `${F1RED}0D` } : { borderColor: '#2A2A2A', backgroundColor: '#1B1B1B' }}>
          <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-black" style={{ color: F1GOLD }}>
            <span className="text-[10px] font-bold leading-none">Ronda</span>
            <span className="text-sm font-extrabold leading-none">{race.id}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">{race.gp}</p>
            <p className="truncate text-xs text-neutral-400">{race.circuito}</p>
            <p className="mt-0.5 text-xs text-neutral-500">{race.pais}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="flex items-center gap-1 text-xs font-semibold text-neutral-300">
              <Clock size={12} /> {race.fecha}
            </span>
            <EstadoBadge estado={race.estado} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Casco({ color }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2" style={{ borderColor: color, backgroundColor: `${color}22` }}>
      <CircleDot size={18} style={{ color }} strokeWidth={2.5} />
    </div>
  );
}

function EquiposTab() {
  return (
    <div className="space-y-4 p-4">
      {ESCUDERIAS.map((team) => (
        <div key={team.id} className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
          <div className="flex items-center justify-between px-4 py-2.5" style={{ backgroundColor: `${team.color}1A`, borderBottom: `2px solid ${team.color}` }}>
            <span className="text-sm font-extrabold text-white">{team.nombre}</span>
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: team.color }} />
          </div>
          <div className="divide-y divide-neutral-800">
            {team.pilotos.map((p) => (
              <div key={p.numero} className="flex items-center gap-3 px-4 py-3">
                <Casco color={team.color} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {p.pais} {p.nombre}
                  </p>
                  <p className="text-xs text-neutral-500">Piloto titular</p>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold" style={{ backgroundColor: `${team.color}22`, color: team.color }}>
                  {p.numero}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function CircuitosTab() {
  return (
    <div className="space-y-3 p-4">
      {CIRCUITOS.map((c) => (
        <div key={c.id} className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-white">{c.nombre}</p>
              <p className="text-xs text-neutral-500">{c.pais}</p>
            </div>
            <MapPin className="shrink-0" style={{ color: F1RED }} size={18} />
          </div>
          <div className="mb-3 grid grid-cols-2 gap-2 text-xs text-neutral-400">
            <span className="flex items-center gap-1">
              <Gauge size={13} style={{ color: F1GOLD }} /> {c.longitud}
            </span>
            <span className="flex items-center gap-1">
              <Flag size={13} style={{ color: F1GOLD }} /> {c.vueltas} vueltas
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border px-3 py-2" style={{ borderColor: `${F1GOLD}40`, backgroundColor: `${F1GOLD}0D` }}>
            <Trophy size={16} className="shrink-0" style={{ color: F1GOLD }} />
            <div className="min-w-0">
              <p className="text-xs font-bold" style={{ color: F1GOLD }}>Vuelta rápida: {c.recordVuelta}</p>
              <p className="truncate text-[11px] text-neutral-400">{c.pilotoRecord}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function NoticiasTab() {
  return (
    <div className="space-y-3 p-4">
      <p className="mb-1 text-xs text-neutral-500">Enlaces directos a la cobertura de F1 en medios oficiales:</p>
      {NOTICIAS.map((n) => (
        <a key={n.id} href={n.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-900 p-4 transition-colors hover:bg-neutral-800">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${n.color}22` }}>
            <Newspaper size={20} style={{ color: n.color }} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-white">{n.medio}</p>
            <p className="truncate text-xs text-neutral-400">{n.titular}</p>
          </div>
          <ExternalLink size={16} className="shrink-0 text-neutral-500" />
        </a>
      ))}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState('calendario');
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-black font-sans text-white shadow-2xl">
      <Header />
      <main className="flex-1 overflow-y-auto pb-6">
        {tab === 'calendario' && <CalendarioTab />}
        {tab === 'equipos' && <EquiposTab />}
        {tab === 'circuitos' && <CircuitosTab />}
        {tab === 'noticias' && <NoticiasTab />}
      </main>
      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}
