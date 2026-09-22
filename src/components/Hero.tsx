import React, { useState, useEffect } from 'react';
import { PROFILE_INFO, TYPEWRITER_PHRASES } from '../data/content';
import { ArrowRight, MessageSquare, Cpu, Layout, Smartphone, CheckCircle2, Terminal as TerminalIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { TiltCard } from './TiltCard';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [displayText, setDisplayText] = useState<string>('');
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [telemetryCount, setTelemetryCount] = useState<number>(1420);
  const [activeTabCode, setActiveTabCode] = useState<'web' | 'mobile' | 'iot'>('web');

  // Typewriter effect with smooth timing
  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIndex];
    const typingSpeed = isDeleting ? 30 : 65;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex]);

  // Activity tick simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryCount((prev) => prev + Math.floor(Math.random() * 4) + 1);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative pt-36 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24 flex flex-col justify-center overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="glow-ambient w-[500px] h-[500px] bg-cyan-500/15 top-10 -left-20 animate-float-slow" />
      <div className="glow-ambient w-[600px] h-[600px] bg-blue-600/10 top-1/3 -right-20 animate-float-slow" style={{ animationDelay: '-4s' }} />
      <div className="glow-ambient w-[450px] h-[450px] bg-indigo-600/10 -bottom-20 left-1/3 animate-float-slow" style={{ animationDelay: '-8s' }} />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Main Headline with 100% stabilized fixed-height and zero layout shift */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 w-full"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Especialista em
              </h1>
              {/* Stabilized container with fixed height guarantees zero layout movement */}
              <div className="h-12 sm:h-14 lg:h-16 flex items-center mt-1 overflow-hidden">
                <span className="text-gradient-cyan text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-none whitespace-nowrap">
                  {displayText}
                  <span className="inline-block w-1 sm:w-1.5 h-[0.85em] bg-cyan-400 ml-1.5 align-middle animate-cursor" />
                </span>
              </div>
            </motion.div>

            {/* Description - Client oriented and direct */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-8"
            >
              Criação de sites modernos, plataformas web, aplicativos para celular e automações com equipamentos conectados. Tecnologia sob medida para impulsionar e descomplicar a sua empresa.
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-10"
            >
              <button
                onClick={() => onNavigate('contato')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-base transition-all shadow-xl shadow-emerald-950/40 hover:shadow-emerald-500/30 hover:-translate-y-0.5 cursor-pointer group"
              >
                <span>Falar no WhatsApp</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('servicos')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-base transition-all hover:border-slate-500 cursor-pointer"
              >
                <span>Ver Serviços & Soluções</span>
              </button>
            </motion.div>

            {/* Micro Highlights without emojis */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 w-full">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs text-slate-300 font-medium">Sites & Apps Responsivos</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs text-slate-300 font-medium">Automação & Integração</span>
              </div>
              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs text-slate-300 font-medium">Atendimento Direto</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Tech Architecture Console (Smooth Demo Card) */}
          <div className="lg:col-span-5">
            <TiltCard
              maxTilt={1.2}
              className="glass-panel border-cyan-500/20 p-5 sm:p-6 shadow-2xl shadow-cyan-950/40"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                    datechnologia.core // v3.4
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[11px] font-mono text-emerald-400 uppercase font-semibold">ONLINE</span>
                </div>
              </div>

              {/* Selector Tabs without emojis, using clean Lucide icons */}
              <div className="flex items-center gap-2 my-4 p-1 bg-slate-950/80 rounded-lg border border-slate-800/80 text-xs font-mono">
                <button
                  onClick={() => setActiveTabCode('web')}
                  className={`flex-1 py-1.5 px-2 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTabCode === 'web'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Layout className="w-3.5 h-3.5" />
                  <span>Web & PC</span>
                </button>
                <button
                  onClick={() => setActiveTabCode('mobile')}
                  className={`flex-1 py-1.5 px-2 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTabCode === 'mobile'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
                <button
                  onClick={() => setActiveTabCode('iot')}
                  className={`flex-1 py-1.5 px-2 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTabCode === 'iot'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Automação / IoT</span>
                </button>
              </div>

              {/* Code Sandbox Preview */}
              <div className="bg-slate-950/90 rounded-xl p-4 font-mono text-xs text-slate-300 border border-slate-800/80 leading-relaxed overflow-x-auto min-h-[220px]">
                {activeTabCode === 'web' && (
                  <div className="space-y-1 text-slate-300">
                    <p className="text-slate-500">// Arquitetura de Plataforma Web & Painel Administrativo</p>
                    <p>
                      <span className="text-purple-400">export async function</span> <span className="text-cyan-300">processOrderStream</span>(order) &#123;
                    </p>
                    <p className="pl-4 text-slate-300">
                      <span className="text-purple-400">const</span> status = <span className="text-purple-400">await</span> database.<span className="text-yellow-300">saveOrder</span>(order);
                    </p>
                    <p className="pl-4 text-slate-300">
                      <span className="text-purple-400">const</span> metrics = <span className="text-yellow-300">calculateSalesSummary</span>();
                    </p>
                    <p className="pl-4 text-emerald-400">
                      notifyDashboard(<span className="text-emerald-300">'vendas:atualizar'</span>, metrics);
                    </p>
                    <p className="pl-4 text-slate-400">
                      return &#123; success: <span className="text-cyan-400">true</span>, orderId: status.id &#125;;
                    </p>
                    <p className="text-purple-400">&#125;</p>
                  </div>
                )}

                {activeTabCode === 'mobile' && (
                  <div className="space-y-1 text-slate-300">
                    <p className="text-slate-500">// Aplicativo Mobile com Sincronização e Notificações</p>
                    <p>
                      <span className="text-purple-400">export const</span> <span className="text-yellow-300">useClientSync</span> = () =&gt; &#123;
                    </p>
                    <p className="pl-4 text-slate-300">
                      <span className="text-purple-400">const</span> connection = <span className="text-cyan-300">checkNetworkStatus</span>();
                    </p>
                    <p className="pl-4 text-slate-300">
                      <span className="text-purple-400">if</span> (connection.isOnline) &#123;
                    </p>
                    <p className="pl-8 text-emerald-300">
                      <span className="text-purple-400">await</span> localStore.<span className="text-yellow-300">syncPendingData</span>();
                    </p>
                    <p className="pl-4 text-slate-300">&#125;</p>
                    <p className="pl-4 text-slate-400">return &#123; synced: <span className="text-cyan-400">true</span> &#125;;</p>
                    <p className="text-purple-400">&#125;;</p>
                  </div>
                )}

                {activeTabCode === 'iot' && (
                  <div className="space-y-1 text-slate-300">
                    <p className="text-slate-500">// Automação de Equipamentos & Leitura de Sensores</p>
                    <p>
                      <span className="text-purple-400">#include</span> <span className="text-emerald-300">&lt;WiFi.h&gt;</span>
                    </p>
                    <p>
                      <span className="text-purple-400">#include</span> <span className="text-emerald-300">&lt;PubSubClient.h&gt;</span>
                    </p>
                    <p className="text-cyan-400">void loop() &#123;</p>
                    <p className="pl-4 text-slate-300">
                      SensorData dados = <span className="text-yellow-300">lerSensores</span>();
                    </p>
                    <p className="pl-4 text-slate-300">
                      mqtt.<span className="text-cyan-300">publicar</span>(<span className="text-emerald-300">"equipamento/status"</span>, dados.<span className="text-blue-300">paraJSON</span>());
                    </p>
                    <p className="pl-4 text-emerald-400">
                      // Status: Comunicação ativa e estável
                    </p>
                    <p className="text-cyan-400">&#125;</p>
                  </div>
                )}
              </div>

              {/* Status Bar */}
              <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-center font-mono">
                <div className="p-2 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase">Processamento</div>
                  <div className="text-sm font-bold text-cyan-400">{telemetryCount} ops</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase">Tempo Resposta</div>
                  <div className="text-sm font-bold text-emerald-400">&lt; 20ms</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase">Disponibilidade</div>
                  <div className="text-sm font-bold text-blue-400">99.9%</div>
                </div>
              </div>

            </TiltCard>
          </div>

        </div>
      </div>
    </section>
  );
};

