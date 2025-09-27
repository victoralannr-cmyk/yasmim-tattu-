'use server';

import { z } from 'zod';

const appointmentSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  email: z.string().email({ message: 'Por favor, insira um email válido.' }),
  whatsapp: z.string().min(10, { message: 'Por favor, insira um número de WhatsApp válido.' }),
  style: z.string().min(1, { message: 'Por favor, selecione um estilo.' }),
  size: z.string().min(1, { message: 'Por favor, selecione um tamanho.' }),
  date: z.date({ required_error: 'Por favor, selecione uma data desejada.' }),
  description: z.string().optional(),
});

export type AppointmentState = {
  message: string;
  success: boolean;
};

export async function submitAppointment(
  prevState: AppointmentState,
  formData: FormData
): Promise<AppointmentState> {
  
  const rawFormData = {
    name: formData.get('name'),
    email: formData.get('email'),
    whatsapp: formData.get('whatsapp'),
    style: formData.get('style'),
    size: formData.get('size'),
    date: formData.get('date') ? new Date(formData.get('date') as string) : undefined,
    description: formData.get('description'),
  };

  const validatedFields = appointmentSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    console.error(validatedFields.error.flatten().fieldErrors);
    return {
      message: 'Por favor, corrija os erros no formulário.',
      success: false,
    };
  }
  
  // Here you would typically save the data to Firestore and send an email.
  // We'll simulate a success response.
  console.log('Agendamento recebido:', validatedFields.data);

  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    message: 'Agendamento solicitado com sucesso! Entraremos em contato em breve.',
    success: true,
  };
}
