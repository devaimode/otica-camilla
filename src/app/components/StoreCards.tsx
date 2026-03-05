import { MapPin, Phone, Clock } from "lucide-react";

export interface Store {
    id: number;
    name: string;
    address: string;
    phone: string;
    phoneWhatsapp: string;
    latitude: number;
    longitude: number;
}

const STORES: Store[] = [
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

export function StoreCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STORES.map((store) => (
                <div key={store.id} className="bg-white rounded-2xl shadow-sm border border-light p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold mb-4">{store.name}</h3>

                    <div className="space-y-3 mb-6 text-sm text-dark/80">
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-brand shrink-0" />
                            <span>{store.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-brand shrink-0" />
                            <span>{store.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-brand shrink-0" />
                            <span>Seg-Sex: 09h - 18h<br />Sábados: 09h - 14h</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 mt-auto">
                        <a
                            href={`https://wa.me/${store.phoneWhatsapp}?text=${encodeURIComponent(`Olá, gostaria de falar com a Unidade ${store.name} da Ótica Camilla`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-4 bg-brand text-dark font-semibold text-sm rounded-xl text-center hover:bg-brand/90 transition-colors"
                        >
                            Falar no WhatsApp
                        </a>
                        <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${store.latitude},${store.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-4 bg-light text-dark font-semibold text-sm rounded-xl text-center hover:bg-light/80 transition-colors"
                        >
                            Como Chegar
                        </a>
                    </div>
                </div>
            ))}
        </div>
    );
}
