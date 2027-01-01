
import { NextResponse } from "next/server";
import { Resend } from "resend";


const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [
  ".stl",
  ".obj",
  ".3mf",
  ".step",
  ".stp",
  ".png",
  ".jpg",
  ".jpeg",
];

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.QUOTE_TO_EMAIL;
    const sender = process.env.QUOTE_FROM_EMAIL;

    if (!apiKey || !recipient || !sender) {
      return NextResponse.json(
        { error: "El servidor no está configurado." },
        { status: 500 }
      );
    }

    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const projectType = String(
      formData.get("projectType") || ""
    ).trim();
    const description = String(
      formData.get("description") || ""
    ).trim();
    const measurements = String(
      formData.get("measurements") || ""
    ).trim();
    const quantity = String(
      formData.get("quantity") || "1"
    ).trim();

    if (
      !name ||
      name.length > 120 ||
      !email ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !projectType ||
      projectType.length > 100 ||
      !description ||
      description.length > 5000 ||
      measurements.length > 100 ||
      !/^[1-9]\d{0,3}$/.test(quantity)
    ) {
      return NextResponse.json(
        { error: "Revisa los datos del formulario." },
        { status: 400 }
      );
    }

    const attachment = formData.get("file");
    const attachments: {
      filename: string;
      content: Buffer;
    }[] = [];

    if (attachment instanceof File && attachment.size > 0) {
      const extension = attachment.name
        .slice(attachment.name.lastIndexOf("."))
        .toLowerCase();

      if (!ALLOWED_EXTENSIONS.includes(extension)) {
        return NextResponse.json(
          { error: "Formato de archivo no permitido." },
          { status: 400 }
        );
      }

      if (attachment.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: "El archivo supera el límite de 10 MB." },
          { status: 400 }
        );
      }

      attachments.push({
        filename: attachment.name.replace(
          /[^a-zA-Z0-9._-]/g,
          "_"
        ),
        content: Buffer.from(
          await attachment.arrayBuffer()
        ),
      });
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: email,
      subject: `Nueva solicitud de presupuesto: ${projectType}`,
      text: `
NUEVA SOLICITUD - IMPRESIÓN A PRIMERA VISTA

CLIENTE
Nombre: ${name}
Correo: ${email}

PROYECTO
Tipo: ${projectType}
Medidas: ${measurements || "No especificadas"}
Unidades: ${quantity}

DESCRIPCIÓN
${description}

${attachments.length ? "El cliente ha adjuntado un archivo." : "Sin archivos adjuntos."}
      `,
      attachments,
    });

    if (error) {
      console.error("Error enviando presupuesto:", error);

      return NextResponse.json(
        { error: "No se pudo enviar la solicitud." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Solicitud enviada correctamente.",
    });
  } catch (error) {
    console.error("Error en API de presupuestos:", error);

    return NextResponse.json(
      { error: "Ha ocurrido un error al procesar la solicitud." },
      { status: 500 }
    );
  }
}
