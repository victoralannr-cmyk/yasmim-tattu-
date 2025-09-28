import AppointmentForm from '@/components/agendamento/appointment-form';

export const metadata = {
  title: 'Agendamento - Yasmim Tattu',
  description: 'Agende sua sessão de tatuagem. Preencha o formulário e vamos começar a criar sua próxima obra de arte.',
};

export default function AgendamentoPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">Agende Sua Sessão</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Preencha o formulário abaixo com os detalhes da sua ideia. Entraremos em contato em breve para conversar sobre o projeto e agendar a data perfeita.
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <AppointmentForm />
      </div>
    </div>
  );
}
