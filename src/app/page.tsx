import { StoreCards } from "./components/StoreCards";
import { StoresMap } from "./components/StoresMap";
import { BookingForm } from "./components/BookingForm";

// Vamos reaproveitar os dados para passar ao formulário inicialmente (depois virão do Prisma)
const STORES = [
  {
    id: 1,
    name: "Jd. Dracena",
    address: "R. Bertoldo Di Giovane, 168 (Jd. Dracena)",
    phone: "(11) 99342-5344",
    phoneWhatsapp: "5511993425344",
    latitude: -23.585296,
    longitude: -46.772551
  },
  {
    id: 2,
    name: "Jd. Peri Peri",
    address: "R. Plínio Salgado, 15 (Jd. Peri Peri)",
    phone: "(11) 96161-0112",
    phoneWhatsapp: "5511961610112",
    latitude: -23.582498,
    longitude: -46.729738
  },
  {
    id: 3,
    name: "Osasco",
    address: "Av. Ayrton Senna, 360 (Osasco)",
    phone: "(11) 4384-1051",
    phoneWhatsapp: "551143841051",
    latitude: -23.557434,
    longitude: -46.790518
  },
  {
    id: 4,
    name: "Jd. Esmeralda",
    address: "Av. Eng. Heitor A. E. Garcia, 6380 (Jd. Esmeralda)",
    phone: "(11) 3781-2424",
    phoneWhatsapp: "551137812424",
    latitude: -23.578619,
    longitude: -46.762143
  }
];

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 md:pt-32 md:pb-40 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-dark/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Sua visão em <span className="text-transparent bg-clip-text bg-gradient-to-r from-dark to-dark/60 border-b-8 border-brand">boas mãos.</span>
          </h2>
          <p className="text-lg md:text-xl text-dark/70 max-w-2xl mx-auto mb-10">
            Agende sua consulta com nossos especialistas. Atendimento rápido, equipamentos de ponta e 4 unidades estruturadas para te atender da melhor forma.
          </p>
          <a
            href="#agendamento"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand text-dark font-bold text-lg hover:bg-brand/90 hover:scale-105 transition-all shadow-lg shadow-brand/20"
          >
            Agendar Consulta
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </a>
        </div>
      </section>

      {/* Booking Section */}
      <section id="agendamento" className="scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">

            {/* Contexto Formulário */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold">Agendamento Fácil e Rápido</h2>
              <p className="text-dark/70 text-lg">
                Escolha a unidade mais próxima de você, selecione o melhor horário na agenda do optometrista e receba a confirmação em instantes.
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                    <span className="font-bold text-dark">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Escolha a Unidade</h4>
                    <p className="text-dark/70 text-sm">4 Lojas em São Paulo e Osasco.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                    <span className="font-bold text-dark">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Selecione o Horário</h4>
                    <p className="text-dark/70 text-sm">Agenda em tempo real e integrada.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Componente Book Form */}
            <div className="lg:col-span-3">
              <BookingForm stores={STORES} />
            </div>

          </div>
        </div>
      </section>

      {/* Stores Section (Cards + Maps) */}
      <section id="unidades" className="bg-light/50 py-20 scroll-mt-20 border-y border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossas Unidades</h2>
            <p className="text-dark/70 text-lg">Estamos sempre perto de você. Encontre a Ótica Camilla mais próxima e venha nos fazer uma visita.</p>
          </div>

          <StoreCards />

          <div className="mt-12 bg-white p-4 rounded-3xl shadow-sm border border-light">
            <StoresMap stores={STORES} />
          </div>
        </div>
      </section>

      {/* LGPD Banner / Footer Addon */}
      <div className="fixed bottom-0 left-0 right-0 bg-dark text-white p-4 text-sm z-50 text-center flex flex-col md:flex-row items-center justify-center gap-4">
        <p>Utilizamos cookies para oferecer a melhor experiência. Ao continuar, você concorda com nossa <a href="#" className="underline text-brand">Política de Privacidade</a>.</p>
        <button className="px-5 py-2 bg-brand text-dark font-bold rounded hover:bg-white transition-colors">Aceitar</button>
      </div>

    </div>
  );
}
