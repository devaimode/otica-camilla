"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Store } from "./StoreCards";
import axios from "axios";

interface BookingFormData {
    name: string;
    email: string;
    phone: string;
    storeId: string;
    date: string;
    time: string;
}

export function BookingForm({ stores }: { stores: Store[] }) {
    const { register, handleSubmit, formState: { errors }, watch } = useForm<BookingFormData>();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [availableTimes, setAvailableTimes] = useState<string[]>([]);
    const [errorMsg, setErrorMsg] = useState("");

    const selectedDate = watch("date");
    const selectedStore = watch("storeId");

    useEffect(() => {
        if (selectedDate && selectedStore) {
            axios.get(`/api/availability?date=${selectedDate}&storeId=${selectedStore}`)
                .then(res => setAvailableTimes(res.data.availableTimes || []))
                .catch(err => console.error(err));
        } else {
            setAvailableTimes([]);
        }
    }, [selectedDate, selectedStore]);

    const onSubmit = async (data: BookingFormData) => {
        setLoading(true);
        setErrorMsg("");
        try {
            await axios.post("/api/schedule", data);
            setSuccess(true);
        } catch (error: any) {
            setErrorMsg(error.response?.data?.error || "Erro no agendamento");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-light text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Agendamento Solicitado!</h3>
                <p className="text-dark/70 mb-6">Recebemos seu pedido. Você receberá um e-mail de confirmação em breve com os detalhes.</p>
                <button onClick={() => setSuccess(false)} className="px-6 py-2 bg-light text-dark font-semibold rounded-xl hover:bg-light/80 transition-colors">Agendar Novamente</button>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-light relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-bl-full -z-0"></div>

            <h3 className="text-2xl font-bold mb-6 relative z-10">Agende sua Consulta</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">

                {errorMsg && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold mb-4 border border-red-200">
                        {errorMsg}
                    </div>
                )}

                {/* Dados Pessoais */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-semibold mb-2">Nome Completo</label>
                        <input
                            {...register("name", { required: true })}
                            className="w-full px-4 py-3 rounded-xl border border-light bg-light/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                            placeholder="Digite seu nome"
                        />
                        {errors.name && <span className="text-red-500 text-xs mt-1">Nome é obrigatório</span>}
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">Telefone (WhatsApp)</label>
                        <input
                            {...register("phone", { required: true })}
                            className="w-full px-4 py-3 rounded-xl border border-light bg-light/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                            placeholder="(11) 90000-0000"
                        />
                        {errors.phone && <span className="text-red-500 text-xs mt-1">Telefone é obrigatório</span>}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-2">E-mail</label>
                    <input
                        type="email"
                        {...register("email", { required: true })}
                        className="w-full px-4 py-3 rounded-xl border border-light bg-light/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                        placeholder="seu@email.com"
                    />
                    {errors.email && <span className="text-red-500 text-xs mt-1">E-mail é obrigatório</span>}
                </div>

                {/* Escolha da Loja */}
                <div>
                    <label className="block text-sm font-semibold mb-2">Unidade Desejada</label>
                    <select
                        {...register("storeId", { required: true })}
                        className="w-full px-4 py-3 rounded-xl border border-light bg-light/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand transition-all appearance-none"
                    >
                        <option value="">Selecione uma loja...</option>
                        {stores.map(store => (
                            <option key={store.id} value={store.id}>{store.name} - {store.address.split('(')[0]}</option>
                        ))}
                    </select>
                    {errors.storeId && <span className="text-red-500 text-xs mt-1">Selecione uma unidade</span>}
                </div>

                {/* Data e Hora */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-semibold mb-2">Data da Consulta</label>
                        <input
                            type="date"
                            {...register("date", { required: true })}
                            className="w-full px-4 py-3 rounded-xl border border-light bg-light/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand transition-all"
                            min={new Date().toISOString().split('T')[0]}
                        />
                        {errors.date && <span className="text-red-500 text-xs mt-1">Escolha uma data</span>}
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">Horário</label>
                        <select
                            {...register("time", { required: true })}
                            className="w-full px-4 py-3 rounded-xl border border-light bg-light/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand transition-all disabled:opacity-50"
                            disabled={!selectedDate}
                        >
                            <option value="">{selectedDate ? "Selecione um horário" : "Escolha a data primeiro"}</option>
                            {availableTimes.map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                        {errors.time && <span className="text-red-500 text-xs mt-1">Escolha um horário</span>}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-4 py-4 px-6 bg-dark text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 hover:bg-dark/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed group relative overflow-hidden"
                >
                    <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-brand rounded-full group-hover:w-full group-hover:h-56 opacity-10"></span>
                    {loading ? "Processando..." : "Confirmar Agendamento"}
                </button>
            </form>
        </div>
    );
}
