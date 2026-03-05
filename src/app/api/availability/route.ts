import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const dateParam = searchParams.get("date");
        const storeIdParam = searchParams.get("storeId");

        if (!dateParam || !storeIdParam) {
            return NextResponse.json({ error: "Parâmetros 'date' e 'storeId' são obrigatórios" }, { status: 400 });
        }

        const requestedDate = new Date(dateParam);
        const storeId = parseInt(storeIdParam);

        // Horários padrão de funcionamento (09:00 as 18:00 com 1 hora de intervalo)
        const allSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"];

        // Buscar Optometristas que atendem esta unidade
        const optometristasUnidade = await prisma.optometristaUnidade.findMany({
            where: { unidade_id: storeId },
            include: { optometrista: true }
        });

        const optometristaIds = optometristasUnidade.map(ou => ou.optometrista_id);

        if (optometristaIds.length === 0) {
            return NextResponse.json({ availableTimes: [] });
        }

        // Buscamos os agendamentos DESSES optometristas na data requisitada (em qualquer loja, respeitando o bloqueio concorrente)
        const conflictingAppointments = await prisma.agendamento.findMany({
            where: {
                optometrista_id: { in: optometristaIds },
                data_agendamento: requestedDate,
            }
        });

        // Filtra slots. Pelo menos 1 optometrista precisa estar livre naquele slot.
        // Como simplificação (1 optometrista geral): se ele tem agendamento na hora H, a hora H cai.
        const availableTimes = allSlots.filter(slot => {
            // Verifica se todos os optometristas disponíveis para esta loja estão ocupados no slot
            const isSlotFullyBooked = optometristaIds.every(optId => {
                return conflictingAppointments.some(appt => {
                    // Extraímos o horário do banco HH:mm
                    const apptTime = new Date(appt.horario_agendamento).toISOString().substring(11, 16);
                    return appt.optometrista_id === optId && apptTime === slot;
                });
            });

            // Se não está totalmente lotado, o slot é viável
            return !isSlotFullyBooked;
        });

        return NextResponse.json({ availableTimes });

    } catch (error) {
        console.error("Erro ao buscar disponibilidade:", error);
        return NextResponse.json({ error: "Erro interno" }, { status: 500 });
    }
}
