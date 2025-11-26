import { NextRequest, NextResponse } from 'next/server';

const demoResponses: { [key: string]: string } = {
  'default': 'Soy Infomercado AI, tu asistente de negocios. Puedo ayudarte con temas legales, comerciales, marketing y finanzas para tu emprendimiento en Perú. ¿Qué necesitas saber?',
  
  'ruc': 'Para obtener tu RUC necesitas:\n\n1. Ir a www.sunat.gob.pe\n2. Buscar "Registro de RUC"\n3. Llenar el formulario con tus datos personales\n4. Elegir tu régimen tributario (RUS, RER o Régimen General)\n\nEl trámite es gratuito y lo obtienes el mismo día. ¿Necesitas ayuda con algún paso específico?',
  
  'empresa': 'Para constituir una empresa en Perú:\n\n1. Búsqueda y reserva de nombre (SUNARP) - S/ 20\n2. Elaborar minuta con abogado - S/ 300-500\n3. Escritura pública en notaría - S/ 200-300\n4. Inscripción en registros públicos - S/ 30\n\nTotal aproximado: S/ 550-850\nTiempo: 15-30 días\n\n¿Qué tipo de empresa quieres formar? (EIRL, SAC, SRL)',
  
  'marketing': 'Para marketing digital en Perú te recomiendo:\n\n1. **Facebook/Instagram Ads**: Alcance masivo, S/ 300-500/mes inicial\n2. **Google Ads**: Para búsquedas específicas\n3. **TikTok**: Si tu público es joven (18-35)\n4. **Email Marketing**: Mailchimp tiene plan gratuito\n\n¿En qué rubro está tu negocio? Así te doy estrategias más específicas.',
  
  'tributario': 'Perú tiene 3 regímenes tributarios principales:\n\n**1. RUS (Nuevo RUS)**\n- Para ventas hasta S/ 96,000/año\n- Pago fijo mensual según categoría\n- Solo efectivo, no aceptas tarjetas\n\n**2. RER (Régimen Especial)**\n- Ventas hasta S/ 525,000/año\n- 1.5% de ingresos mensuales\n- Puedes emitir facturas\n\n**3. Régimen General**\n- Sin límite de ingresos\n- Impuesto a la Renta 29.5%\n- Más obligaciones contables\n\n¿Cuál se ajusta más a tu negocio?'
};

function getResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('ruc')) return demoResponses['ruc'];
  if (lowerMessage.includes('empresa') || lowerMessage.includes('constituir')) return demoResponses['empresa'];
  if (lowerMessage.includes('marketing') || lowerMessage.includes('publicidad')) return demoResponses['marketing'];
  if (lowerMessage.includes('tributario') || lowerMessage.includes('impuesto') || lowerMessage.includes('regimen')) return demoResponses['tributario'];
  
  return demoResponses['default'];
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Mensaje requerido' },
        { status: 400 }
      );
    }

    await new Promise(resolve => setTimeout(resolve, 1000));

    const response = getResponse(message);

    return NextResponse.json({ 
      message: response,
      demo: true
    });

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Error al procesar mensaje' },
      { status: 500 }
    );
  }
}
