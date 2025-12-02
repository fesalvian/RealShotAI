import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MotionDiv } from "../../components/MotionDiv";
import { FiUploadCloud, FiImage, FiArrowRight, FiCheck } from "react-icons/fi";

// melhores nomes pras imagens
import friends1 from "../assets/img/3amigos.jpg";
import selfie1 from "../assets/img/amigosSelfie.jpg";
import coupleFunny from "../assets/img/casalCareta.jpg";
import coupleCute from "../assets/img/casalFofo.jpg";
import wedding from "../assets/img/noivos.jpg";

// Componente de polaroid com parallax
type ParallaxPolaroidProps = {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  rotate?: number;
};

const ParallaxPolaroid: React.FC<ParallaxPolaroidProps> = ({
  src,
  alt,
  className = "",
  speed = 40,
  rotate = 0,          // <— rotação custom
}) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -speed]);

  return (
    <motion.div
      style={{ y }}
      className={`pointer-events-none select-none absolute ${className}`}
    >
      <div
        className={`
          bg-white rounded-xl shadow-2xl p-2
          transform
          rotate-[${rotate}deg]
        `}
      >
        <img
          src={src}
          alt={alt}
          className="
            w-28 h-28
            sm:w-32 sm:h-32
            md:w-40 md:h-40
            lg:w-48 lg:h-48
            object-cover rounded-md
          "
        />
      </div>
    </motion.div>
  );
};


export default function Home() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
  }

  return (
    <div className="bg-gradient-to-b from-black via-raspberry to-black text-white overflow-hidden">

      {/* HEADER */}
      <header className="w-full flex items-center justify-center py-6 border-b border-white/10 bg-black/40 backdrop-blur-md fixed top-0 z-40">
        <MotionDiv>
          <h1 className="text-3xl font-extrabold tracking-tight">
            RealShot <span className="text-pinkmist">AI</span>
          </h1>
        </MotionDiv>
      </header>

      {/* HERO */}
      <section className="min-h-screen w-full flex flex-col justify-center px-6 relative pt-24 bg-gradient-to-b from-black via-slate-900 to-black">

        {/* Polaroids laterais com parallax */}

{/* MOBILE — pequenas e sutis */}
<ParallaxPolaroid
  src={friends1}
  alt="Amigos sorrindo"
  speed={10}
  rotate={-6}
  className="block sm:hidden left-[10%] top-[65%] opacity-60 scale-75"
/>

<ParallaxPolaroid
  src={selfie1}
  alt="Selfie divertida"
  speed={15}
  rotate={8}
  className="block sm:hidden right-[10%] top-[35%] opacity-60 scale-75"
/>

{/* DESKTOP — maiores e espalhadas */}
<ParallaxPolaroid
  src={friends1}
  alt="Amigos sorrindo"
  speed={20}
  rotate={-12}
  className="hidden lg:block left-[6%] top-[22%]"
/>

<ParallaxPolaroid
  src={selfie1}
  alt="Selfie divertida"
  speed={35}
  rotate={14}
  className="hidden md:block left-[12%] bottom-[15%]"
/>

<ParallaxPolaroid
  src={coupleCute}
  alt="Casal sorrindo"
  speed={28}
  rotate={-4}
  className="hidden lg:block right-[9%] top-[18%]"
/>

<ParallaxPolaroid
  src={wedding}
  alt="Casal de noivos"
  speed={40}
  rotate={9}
  className="hidden md:block right-[6%] bottom-[12%]"
/>

<ParallaxPolaroid
  src={coupleFunny}
  alt="Casal fazendo careta"
  speed={30}
  rotate={22}
  className="hidden xl:block left-1/2 -translate-x-[150%] bottom-[8%]"
/>

        <div className="max-w-2xl mx-auto text-center relative z-10">

          <MotionDiv>
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Transforme sua IA
              <span className="text-pinkmist"> em Realismo</span>
            </h2>
          </MotionDiv>

          <MotionDiv delay={0.2}>
            <p className="text-gray-300 text-lg max-w-xl mx-auto mb-12">
              Sua imagem gerada por IA ganha textura, nitidez e naturalidade —
              com cara de foto tirada na vida real, não de prompt.
            </p>
          </MotionDiv>

          <MotionDiv delay={0.3}>
            <label className="cursor-pointer px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10 backdrop-blur-lg transition flex items-center gap-3 justify-center mx-auto">
              <FiUploadCloud size={26} />
              <span>Enviar imagem</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
            </label>
          </MotionDiv>

          {imagePreview && (
            <MotionDiv delay={0.4}>
              <img
                src={imagePreview}
                className="mt-10 rounded-2xl shadow-xl mx-auto max-w-lg"
              />
            </MotionDiv>
          )}

        </div>
      </section>

      {/* ANTES E DEPOIS */}
      <section className="py-24 bg-lightcyan/10 backdrop-blur-md text-center border-y border-white/10">
        <MotionDiv>
          <h2 className="text-4xl font-bold mb-10">Antes e Depois</h2>
        </MotionDiv>

        <MotionDiv delay={0.2}>
          <div className="flex items-center justify-center gap-8 flex-col md:flex-row">

            <div>
              <p className="mb-3 text-lightcyan text-sm">Antes</p>
              <img
                src={coupleFunny}
                className="w-72 h-72 object-cover rounded-xl opacity-80 hover:opacity-100 transition border border-white/20"
              />
            </div>

            <div>
              <p className="mb-3 text-lightcyan text-sm">Depois</p>
              <img
                src={coupleCute}
                className="w-72 h-72 object-cover rounded-xl border-2 border-pinkmist shadow-xl"
              />
            </div>

          </div>
        </MotionDiv>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-6 py-24 bg-white text-black text-center">

        <MotionDiv>
          <h2 className="text-4xl font-bold mb-6">Como funciona?</h2>
        </MotionDiv>

        <MotionDiv delay={0.15}>
          <p className="text-slate-700 max-w-2xl mx-auto text-lg mb-16">
            O RealShot pega sua imagem feita com inteligência artificial e aplica 
            filtros avançados de fotorealismo, textura e iluminação — tudo de forma automática.
          </p>
        </MotionDiv>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12">

          <MotionDiv delay={0.2}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-raspberry/30 flex items-center justify-center mb-4">
                <FiUploadCloud size={28} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Envie sua imagem</h3>
              <p className="text-slate-700 text-sm max-w-xs">
                Qualquer foto gerada por IA é aceita. PNG, JPG, WEBP.
              </p>
            </div>
          </MotionDiv>

          <MotionDiv delay={0.35}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-bubblegum/40 flex items-center justify-center mb-4">
                <FiImage size={28} className="text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. RealShot Engine</h3>
              <p className="text-slate-700 text-sm max-w-xs">
                Nosso modelo melhora detalhes, pele, texturas e iluminação.
              </p>
            </div>
          </MotionDiv>

          <MotionDiv delay={0.5}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-pinkmist/50 flex items-center justify-center mb-4">
                <FiArrowRight size={28} className="text-berry" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Baixe o realismo</h3>
              <p className="text-slate-700 text-sm max-w-xs">
                Receba a versão final com aparência totalmente natural.
              </p>
            </div>
          </MotionDiv>

        </div>
      </section>

      {/* PRICING - PLANOS POR CRÉDITOS */}
      <section className="px-6 py-24 bg-gradient-to-b from-raspberry via-bubblegum to-pinkmist text-black">

        <MotionDiv>
          <h2 className="text-4xl font-bold mb-4 text-center">Planos por créditos</h2>
        </MotionDiv>

        <MotionDiv delay={0.1}>
          <p className="text-center text-black/70 mb-12 max-w-2xl mx-auto">
            Pague só pelo que usar. Cada crédito processa 1 imagem em alta qualidade.
          </p>
        </MotionDiv>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">

          {/* Starter */}
          <MotionDiv delay={0.15}>
            <div className="bg-white/70 rounded-2xl p-6 shadow-lg flex flex-col h-full">
              <h3 className="text-xl font-bold mb-2">Starter</h3>
              <p className="text-sm text-gray-700 mb-4">Pra testar o RealShot e postar umas fotos chave.</p>
              <p className="text-3xl font-extrabold mb-2">R$ 19</p>
              <p className="text-sm text-gray-700 mb-4">50 créditos</p>
              <ul className="space-y-2 text-sm text-gray-800 mb-6">
                <li className="flex items-center gap-2"><FiCheck /> Até 50 imagens/mês</li>
                <li className="flex items-center gap-2"><FiCheck /> Qualidade padrão</li>
                <li className="flex items-center gap-2"><FiCheck /> Sem marca d&apos;água</li>
              </ul>
              <button className="mt-auto w-full py-2 rounded-lg bg-black text-white font-semibold hover:bg-slate-800 transition">
                Começar com Starter
              </button>
            </div>
          </MotionDiv>

          {/* Creator (destaque) */}
          <MotionDiv delay={0.25}>
            <div className="bg-black text-white rounded-2xl p-6 shadow-2xl border-2 border-lightcyan flex flex-col h-full scale-[1.03]">
              <h3 className="text-xl font-bold mb-2">Creator</h3>
              <p className="text-sm text-gray-300 mb-4">Ideal pra criadores de conteúdo e social media.</p>
              <p className="text-3xl font-extrabold mb-2">R$ 49</p>
              <p className="text-sm text-gray-300 mb-4">200 créditos</p>
              <ul className="space-y-2 text-sm text-gray-200 mb-6">
                <li className="flex items-center gap-2"><FiCheck /> Até 200 imagens/mês</li>
                <li className="flex items-center gap-2"><FiCheck /> Prioridade na fila</li>
                <li className="flex items-center gap-2"><FiCheck /> Suporte rápido</li>
              </ul>
              <button className="mt-auto w-full py-2 rounded-lg bg-lightcyan text-black font-semibold hover:bg-white transition">
                Escolher Creator
              </button>
            </div>
          </MotionDiv>

          {/* Pro Studio */}
          <MotionDiv delay={0.35}>
            <div className="bg-white/70 rounded-2xl p-6 shadow-lg flex flex-col h-full">
              <h3 className="text-xl font-bold mb-2">Pro Studio</h3>
              <p className="text-sm text-gray-700 mb-4">Pra agências, estúdios e operação pesada.</p>
              <p className="text-3xl font-extrabold mb-2">R$ 129</p>
              <p className="text-sm text-gray-700 mb-4">600 créditos</p>
              <ul className="space-y-2 text-sm text-gray-800 mb-6">
                <li className="flex items-center gap-2"><FiCheck /> Até 600 imagens/mês</li>
                <li className="flex items-center gap-2"><FiCheck /> Suporte prioritário</li>
                <li className="flex items-center gap-2"><FiCheck /> API liberada</li>
              </ul>
              <button className="mt-auto w-full py-2 rounded-lg bg-black text-white font-semibold hover:bg-slate-800 transition">
                Assinar Pro Studio
              </button>
            </div>
          </MotionDiv>

        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 bg-slate-100 text-black">

        <MotionDiv>
          <h2 className="text-4xl font-bold mb-10 text-center">FAQ — Perguntas Frequentes</h2>
        </MotionDiv>

        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              q: "O que exatamente o RealShot faz?",
              a: "Ele pega sua imagem feita por IA e transforma em uma foto extremamente realista usando nosso modelo próprio de textura, iluminação e pele."
            },
            {
              q: "A imagem enviada é armazenada?",
              a: "Não. Sua imagem é processada temporariamente e depois removida automaticamente."
            },
            {
              q: "Funciona com qualquer modelo de IA?",
              a: "Sim. Midjourney, Stable Diffusion, DALL·E, Flux, Firefly, todos funcionam perfeitamente."
            },
            {
              q: "Quanto tempo leva para melhorar a foto?",
              a: "De 3 a 8 segundos, dependendo da resolução original."
            },
            {
              q: "Posso usar para fotos comerciais?",
              a: "Pode sim. O RealShot não mantém direitos sobre a sua imagem melhorada."
            }
          ].map((item, idx) => (
            <MotionDiv key={idx} delay={idx * 0.1}>
              <details className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition backdrop-blur-sm cursor-pointer">
                <summary className="text-lg font-semibold">{item.q}</summary>
                <p className="text-gray-700 mt-2">{item.a}</p>
              </details>
            </MotionDiv>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-black text-lightcyan py-12 mt-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

          <MotionDiv>
            <h3 className="text-2xl font-bold tracking-tight">
              RealShot <span className="text-lightcyan">AI</span>
            </h3>
          </MotionDiv>

          <MotionDiv delay={0.15}>
            <p className="text-lightcyan/80 text-sm">
              © {new Date().getFullYear()} RealShot AI — Transformando IA em Realismo.
            </p>
          </MotionDiv>

          <MotionDiv delay={0.3}>
            <div className="flex gap-6 text-lightcyan/80 text-sm">
              <a href="#" className="hover:text-white transition">Termos</a>
              <a href="#" className="hover:text-white transition">Privacidade</a>
              <a href="#" className="hover:text-white transition">Contato</a>
            </div>
          </MotionDiv>

        </div>
      </footer>

    </div>
  );
}
