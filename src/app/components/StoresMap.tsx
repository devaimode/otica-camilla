"use client";

import { useLoadScript, GoogleMap, Marker } from "@react-google-maps/api";
import { Store } from "./StoreCards";

// Centro de São Paulo aproximado entre as lojas
const center = {
    lat: -23.570000,
    lng: -46.760000
};

export function StoresMap({ stores }: { stores: Store[] }) {
    const { isLoaded } = useLoadScript({
        googleMapsApiKey: "AIzaSyAELLGWHalWz2vyy38eRJyH5OpCe1MHC9Y"
    });

    if (!isLoaded) {
        return (
            <div className="w-full h-[400px] rounded-2xl bg-light animate-pulse flex items-center justify-center">
                <span className="text-dark/50 font-medium">Carregando Mapa...</span>
            </div>
        );
    }

    return (
        <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-sm border border-light">
            <GoogleMap
                mapContainerClassName="w-full h-full"
                center={center}
                zoom={12}
                options={{
                    disableDefaultUI: false,
                    zoomControl: true,
                    styles: [
                        {
                            featureType: "poi.business",
                            stylers: [{ visibility: "off" }]
                        }
                    ]
                }}
            >
                {stores.map((store) => (
                    <Marker
                        key={store.id}
                        position={{ lat: store.latitude, lng: store.longitude }}
                        title={`Ótica Camilla - ${store.name}`}
                    />
                ))}
            </GoogleMap>
        </div>
    );
}
