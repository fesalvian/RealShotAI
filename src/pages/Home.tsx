import { useState } from "react";
import { MotionDiv } from "../../components/MotionDiv";
import { FiUploadCloud, FiImage, FiArrowRight } from "react-icons/fi";

// melhores nomes pras imagens
import friends1 from "../assets/img/3amigos.jpg";
import selfie1 from "../assets/img/amigosSelfie.jpg";
import coupleFunny from "../assets/img/casalCareta.jpg";
import coupleCute from "../assets/img/casalFofo.jpg";
import wedding from "../assets/img/noivos.jpg";

export default function Home() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
  }

  return (
    <div className="bg-black text-white overflow-hidden">

      {/* HEADER */}
      <header className="w-full flex items-center justify-center py-6 border-b border-white/10 bg-black/40 backdrop-blur-md fixed top-0 z-40">
        <MotionDiv>
          <h1 className="text-3xl font-extrabold tracking-tight">
            RealShot <span className="text-pinkmist">AI</span>
          </h1>
        </MotionDiv>
      </header>

      {/* HERO */}
      <section className="min-h-screen w-full flex flex-col justify-center px-6 relative pt-24">

        {/* imagens laterais */}
        <img
          src={friends1}
          className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-80 rounded-xl opacity-70 hover:opacity-100 transition"
        />

        <img
          src={coupleCute}
          className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-80 rounded-xl opacity-70 hover:opacity-100 transition"
        />

        <div className="max-w-2xl mx-auto text-center">

          <MotionDiv>
            <h2 className="text-6xl font-extrabold mb-6 leading-tight">
              Transforme sua IA  
              <span className="text-pinkmist"> em Realismo</span>
            </h2>
          </MotionDiv>

          <MotionDiv delay={0.2}>
            <p className="text-gray-300 text-lg max-w-xl mx-auto mb-12">
              Sua imagem gerada por IA ganha textura, nitidez e naturalidade —
              como se fosse uma foto real.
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
      <section className="py-24 bg-black text-center">
        <MotionDiv>
          <h2 className="text-4xl font-bold mb-10">Antes e Depois</h2>
        </MotionDiv>

        <MotionDiv delay={0.2}>
          <div className="flex items-center justify-center gap-8 flex-col md:flex-row">

            <div>
              <p className="mb-3 text-gray-400 text-sm">Antes</p>
              <img
                src={coupleFunny}
                className="w-72 h-72 object-cover rounded-xl opacity-80 hover:opacity-100 transition"
              />
            </div>

            <div>
              <p className="mb-3 text-gray-400 text-sm">Depois</p>
              <img
                src={coupleCute}
                className="w-72 h-72 object-cover rounded-xl border-2 border-pinkmist"
              />
            </div>

          </div>
        </MotionDiv>
      </section>

            {/* COMO FUNCIONA */}
      <section className="px-6 py-24 bg-black text-center">
        <MotionDiv>
          <h2 className="text-4xl font-bold mb-6">Como funciona?</h2>
        </MotionDiv>

        <MotionDiv delay={0.15}>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-16">
            O RealShot pega sua imagem feita com inteligência artificial e aplica 
            filtros avançados de fotorealismo, textura e iluminação — tudo de forma automática.
          </p>
        </MotionDiv>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12">

          <MotionDiv delay={0.2}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                <FiUploadCloud size={28} className="text-pinkmist" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Envie sua imagem</h3>
              <p className="text-gray-400 text-sm max-w-xs">
                Qualquer foto gerada por IA é aceita. PNG, JPG, WEBP.
              </p>
            </div>
          </MotionDiv>

          <MotionDiv delay={0.35}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                <FiImage size={28} className="text-bubblegum" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. RealShot Engine</h3>
              <p className="text-gray-400 text-sm max-w-xs">
                Nosso modelo melhora detalhes, pele, texturas e iluminação.
              </p>
            </div>
          </MotionDiv>

          <MotionDiv delay={0.5}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                <FiArrowRight size={28} className="text-lightcyan" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Baixe o realismo</h3>
              <p className="text-gray-400 text-sm max-w-xs">
                Receba a versão final com aparência totalmente natural.
              </p>
            </div>
          </MotionDiv>

        </div>
      </section>


     {/* FAQ */}
<section className="px-6 py-24 bg-gradient-to-b from-bubblegum to-pinkmist/40 text-black">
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
        <details className="bg-white/60 backdrop-blur-sm p-5 rounded-xl cursor-pointer shadow-sm hover:shadow-md transition">
          <summary className="text-lg font-semibold">{item.q}</summary>
          <p className="text-gray-700 mt-2">{item.a}</p>
        </details>
      </MotionDiv>
    ))}

  </div>
</section>


            {/* FOOTER */}
      <footer className="w-full border-t border-white/10 bg-black/90 py-12 mt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

          <MotionDiv>
            <h3 className="text-2xl font-bold tracking-tight">
              RealShot <span className="text-pinkmist">AI</span>
            </h3>
          </MotionDiv>

          <MotionDiv delay={0.15}>
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} RealShot AI — Todos os direitos reservados.
            </p>
          </MotionDiv>

          <MotionDiv delay={0.3}>
            <div className="flex gap-6 text-gray-400 text-sm">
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
