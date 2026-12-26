import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { name, email, whatsapp, description } = await request.json();

    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'webdesignes.services@gmail.com',
      subject: `Neue Anfrage von ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Neue Kontaktanfrage</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>E-Mail:</strong> ${email}</p>
          <p><strong>WhatsApp:</strong> ${whatsapp || 'Nicht angegeben'}</p>
          <p><strong>Beschreibung:</strong></p>
          <p>${description ? description.replace(/\n/g, '<br>') : ''}</p>
        </div>
      `,
    });

    if (error) {
      console.error(error);
      return Response.json({ error: error.message }, { status: 400 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'Interner Fehler' }, { status: 500 });
  }
}