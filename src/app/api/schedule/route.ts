import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, phone, storeId, date, time } = body;

        if (!name || !email || !phone || !storeId || !date || !time) {
            return NextResponse.json({ error: "Dados incompletos" }, { status: 400 });
        }

        const requestedDate = new Date(date);
        // Combina data e hora para formatar o Db Time
        const dbTime = new Date(`${date}T${time}:00.000Z`);

        // 1. Encontrar Optometrista livre para a loja e horário selecionado
        const optometristasUnidade = await prisma.optometristaUnidade.findMany({
            where: { unidade_id: parseInt(storeId) },
            include: { optometrista: true }
        });

        if (optometristasUnidade.length === 0) {
            return NextResponse.json({ error: "Nenhum optometrista atende essa unidade." }, { status: 400 });
        }

        let allocatedOptometristaId = null;

        for (const ou of optometristasUnidade) {
            // Checa se ele está ocupado (em qualquer loja) nesta data/hora
            const conflict = await prisma.agendamento.findFirst({
                where: {
                    optometrista_id: ou.optometrista_id,
                    data_agendamento: requestedDate,
                    horario_agendamento: dbTime
                }
            });

            if (!conflict) {
                allocatedOptometristaId = ou.optometrista_id;
                break; // Achou um disponível, para de procurar
            }
        }

        if (!allocatedOptometristaId) {
            return NextResponse.json({ error: "Horário indisponível. Por favor, selecione outro horário." }, { status: 409 });
        }

        // 2. Inserir Agendamento no Banco de Dados
        const agendamento = await prisma.agendamento.create({
            data: {
                cliente_nome: name,
                cliente_email: email,
                cliente_telefone: phone,
                unidade_id: parseInt(storeId),
                optometrista_id: allocatedOptometristaId,
                data_agendamento: requestedDate,
                horario_agendamento: dbTime,
            },
            include: {
                unidade: true
            }
        });

        // 3. Enviar Notificação via SMTP (Hostinger)
        if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: 465,
                secure: true, // SSL
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });

            const mailOptions = {
                from: `"Ótica Camilla" <${process.env.SMTP_USER}>`,
                to: "agendamento@oticacamilla.com",
                cc: email, // Copia o cliente
                subject: `Novo Agendamento: ${name} na Unidade ${agendamento.unidade.nome}`,
                html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #F8C300;">Agendamento Confirmado!</h2>
            <p>Olá <strong>${name}</strong>,</p>
            <p>Seu agendamento foi recebido e confirmado com sucesso.</p>
            <hr />
            <h3>Detalhes:</h3>
            <ul>
              <li><strong>Unidade Escolhida:</strong> ${agendamento.unidade.nome}</li>
              <li><strong>Endereço:</strong> ${agendamento.unidade.endereco}</li>
              <li><strong>Data:</strong> ${date.split('-').reverse().join('/')}</li>
              <li><strong>Horário:</strong> ${time}</li>
              <li><strong>Telefone do Cliente:</strong> ${phone}</li>
            </ul>
            <p>Qualquer dúvida, entre em contato via WhatsApp com a unidade através do nosso site!</p>
          </div>
        `
            };

            await transporter.sendMail(mailOptions);
        }

        return NextResponse.json({ success: true, id: agendamento.id });

    } catch (error: any) {
        console.error("Erro no agendamento:", error);
        if (error.code === 'P2002') {
            return NextResponse.json({ error: "Horário recém-ocupado. Tente novamente." }, { status: 409 });
        }
        return NextResponse.json({ error: "Erro interno de Servidor" }, { status: 500 });
    }
}
