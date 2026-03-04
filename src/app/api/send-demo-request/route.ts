import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Verificar que la API key esté configurada
    if (!process.env.RESEND_API_KEY) {
      console.error('❌ RESEND_API_KEY no está configurada en .env.local');
      return NextResponse.json(
        { error: 'Configuración de email no disponible' },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const body = await request.json();
    const { name, email, company, phone } = body;

    console.log('📧 Intentando enviar solicitud de demo:', { name, email, company, phone });

    // Validación básica
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Nombre y email son requeridos' },
        { status: 400 }
      );
    }

    console.log('📤 Enviando email a:', process.env.CONTACT_EMAIL || 'frontio.web@gmail.com');

    // Enviar email usando Resend
    const data = await resend.emails.send({
      from: 'FrontStock <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL || 'frontio.web@gmail.com'],
      subject: 'Nueva Solicitud de Demo - FrontStock',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">Nueva Solicitud de Demo</h2>
          <p>Se ha recibido una nueva solicitud de demo desde el sitio web de FrontStock.</p>
          
          <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1F2937;">Información del Contacto:</h3>
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${company ? `<p><strong>Empresa:</strong> ${company}</p>` : ''}
            ${phone ? `<p><strong>Teléfono:</strong> ${phone}</p>` : ''}
            <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires'
      })}</p>
          </div>
          
          <p style="color: #6B7280; font-size: 14px;">
            Este email fue generado automáticamente desde el formulario de solicitud de demo en frontstock.com
          </p>
        </div>
      `,
    });

    console.log('✅ Email de demo enviado exitosamente:', data);
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    console.error('❌ Error completo al enviar email de demo:', error);
    console.error('❌ Mensaje de error:', error.message);

    return NextResponse.json(
      {
        error: 'Error al enviar el email',
        details: error.message
      },
      { status: 500 }
    );
  }
}
