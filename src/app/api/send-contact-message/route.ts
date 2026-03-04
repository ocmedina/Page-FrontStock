import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Verificar que la API key esté configurada
    if (!process.env.RESEND_API_KEY) {
      console.error('❌ RESEND_API_KEY no está configurada en .env.local');
      return NextResponse.json(
        { error: 'Configuración de email no disponible. Por favor contacta al administrador.' },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const body = await request.json();
    const { name, email, subject, message } = body;

    console.log('📧 Intentando enviar email de contacto:', { name, email, subject });

    // Validación básica
    if (!name || !email || !message) {
      console.error('❌ Faltan campos requeridos');
      return NextResponse.json(
        { error: 'Nombre, email y mensaje son requeridos' },
        { status: 400 }
      );
    }

    const subjectLabels: Record<string, string> = {
      sales: 'Ventas',
      support: 'Soporte Técnico',
      demo: 'Demo',
      other: 'Otro',
    };

    const subjectText = subject ? subjectLabels[subject] || 'Consulta General' : 'Consulta General';

    // Enviar email usando Resend
    console.log('📤 Enviando email a:', process.env.CONTACT_EMAIL || 'frontio.web@gmail.com');

    const data = await resend.emails.send({
      from: 'FrontStock <onboarding@resend.dev>', // Cambiar cuando tengas dominio verificado
      to: [process.env.CONTACT_EMAIL || 'frontio.web@gmail.com'],
      subject: `Nuevo Mensaje de Contacto - ${subjectText}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">Nuevo Mensaje de Contacto</h2>
          <p>Se ha recibido un nuevo mensaje desde el formulario de contacto de FrontStock.</p>
          
          <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1F2937;">Información del Contacto:</h3>
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Asunto:</strong> ${subjectText}</p>
            <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires'
      })}</p>
          </div>
          
          <div style="background-color: #FFFFFF; padding: 20px; border-left: 4px solid #4F46E5; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1F2937;">Mensaje:</h3>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          
          <p style="color: #6B7280; font-size: 14px;">
            Este email fue generado automáticamente desde el formulario de contacto en frontstock.com
          </p>
        </div>
      `,
    });

    console.log('✅ Email enviado exitosamente:', data);
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    console.error('❌ Error completo al enviar email:', error);
    console.error('❌ Mensaje de error:', error.message);
    console.error('❌ Stack:', error.stack);

    return NextResponse.json(
      {
        error: 'Error al enviar el mensaje',
        details: error.message,
        hint: 'Verifica que tu API key de Resend esté configurada correctamente en .env.local'
      },
      { status: 500 }
    );
  }
}
