/* DOCUMENTOS LEGALES — edita aquí los textos.
   Bloques: texto simple = párrafo · {ul:[...]} lista · {ol:[...]} lista numerada · {note:'...'} recuadro · {table:[[encabezados],[fila],...]}
   Puedes usar {email}, {razon}, {domicilio}, {fecha} y {version}: se reemplazan con los datos de config.js */
window.PUC_LEGAL = {

terminos: {
  titulo: 'Términos y condiciones de uso',
  intro: `Estos términos regulan el uso del sitio web de Pick Up Coffee y de los servicios que se ofrecen a través de él: consulta del menú, pedidos para recoger, personalización de bebidas, promociones y contacto. Léelos con calma; al usar el sitio confirmas que los entiendes y los aceptas.`,
  destacados: [
    ['cup', 'Pedidos para recoger', 'Haz tu pedido en línea y recógelo en sucursal con tu ticket y código QR.'],
    ['receipt', 'Precios claros', 'Precios en pesos mexicanos. Lo que ves en pantalla es lo que pagas.'],
    ['shield', 'Tus derechos primero', 'Nada en estos términos limita los derechos que la ley te da como consumidor.']
  ],
  secciones: [
    { t: 'Aceptación de los términos', c: [
      `Al acceder, navegar o utilizar este sitio web (el «Sitio»), o al realizar un pedido a través de él, aceptas estos Términos y condiciones de uso (los «Términos») y nuestro <a href="info.html?p=privacidad">Aviso de privacidad integral</a>. Si no estás de acuerdo con alguna parte, te pedimos que no utilices el Sitio.`,
      `El Sitio es operado por <b>{razon}</b> («Pick Up Coffee», «nosotros»), con domicilio en {domicilio}.`
    ]},
    { t: 'Uso del Sitio', c: [
      `Puedes usar el Sitio para consultar información, conocer nuestras sucursales, leer el blog, armar y enviar pedidos y contactarnos. Para realizar pedidos debes ser mayor de edad o contar con la autorización de tu madre, padre o tutor.`,
      `Te comprometes a usar el Sitio de buena fe y, en particular, a no:`,
      { ul: [
        `proporcionar datos falsos o de terceros sin su autorización;`,
        `intentar acceder sin permiso a sistemas, cuentas o información del Sitio;`,
        `introducir virus, código malicioso o realizar acciones que afecten su funcionamiento;`,
        `copiar, extraer de forma automatizada o reproducir su contenido con fines comerciales sin nuestro consentimiento por escrito.`
      ]}
    ]},
    { t: 'Menú, productos e información', c: [
      `Las fotografías del menú son ilustrativas; la presentación final de tu bebida puede variar ligeramente. La disponibilidad de productos, tamaños y temperaturas depende de cada sucursal y del inventario del día.`,
      { note: `<b>Alérgenos.</b> Nuestras bebidas pueden contener o haber estado en contacto con leche y derivados, soya, gluten, frutos secos y cacahuate (por ejemplo, en jarabes, cremas, toppings o productos como Nutelatte y Mazapán Espresso). Si tienes alguna alergia o restricción alimentaria, avísanos antes de ordenar.` },
      `Las bebidas de la línea Protein y las demás opciones del menú son productos de consumo y no sustituyen una alimentación equilibrada ni una indicación médica. En el Laboratorio, el café tiene un tope del 40 % de la mezcla; si tienes alguna condición de salud, consulta a tu médico sobre el consumo de cafeína.`
    ]},
    { t: 'Pedidos para recoger', c: [
      `El proceso es sencillo:`,
      { ol: [
        `Agregas tus bebidas al carrito y eliges tamaño, temperatura y, si aplica, tus preferencias.`,
        `Capturas tu nombre y un teléfono o número de mesa para avisarte.`,
        `Confirmas el pedido y recibes un <b>ticket con folio y código QR</b>.`,
        `Presentas el ticket en sucursal para recoger tu pedido.`
      ]},
      `El ticket es tu comprobante del pedido: consérvalo hasta recibir tu bebida. Las bebidas se preparan al momento, por lo que te recomendamos recogerlas con oportunidad; Pick Up Coffee no se responsabiliza por la calidad de productos que no sean recogidos en un tiempo razonable.`,
      `Nos reservamos el derecho de rechazar o cancelar un pedido por falta de disponibilidad, errores evidentes en el precio o la descripción, sospecha de uso fraudulento o causas operativas. En ese caso te lo informaremos y, de haberse realizado un cobro, se te reembolsará.`
    ]},
    { t: 'Arma tu bebida (Laboratorio)', c: [
      `El Laboratorio te permite calibrar café, leche, jarabe, tapioca, azúcar, temperatura y hielo para crear una bebida personalizada. El precio se calcula y se muestra en pantalla antes de agregarla al carrito.`,
      `Las bebidas personalizadas se elaboran exclusivamente para ti, por lo que <b>no admiten cancelación una vez que inició su preparación</b>. El nombre que le des a tu creación debe ser respetuoso; podremos omitir o modificar nombres ofensivos, discriminatorios o que infrinjan derechos de terceros.`
    ]},
    { t: 'Precios y formas de pago', c: [
      `Todos los precios están expresados en pesos mexicanos (MXN) e incluyen los impuestos aplicables. Los precios pueden cambiar sin previo aviso, pero el cambio no afectará pedidos ya confirmados.`,
      `El pago se realiza por los medios que se indiquen durante el proceso de compra o que estén disponibles en la sucursal donde recojas tu pedido. Si detectas un cobro que no reconoces, escríbenos a <a href="mailto:{email}">{email}</a> para revisarlo.`
    ]},
    { t: 'Cancelaciones, cambios y reposiciones', c: [
      `Puedes solicitar la cancelación de tu pedido <b>antes de que inicie su preparación</b>, comunicándote directamente con la sucursal o escribiéndonos con tu folio. Una vez preparada la bebida no es posible cancelarla, salvo error de nuestra parte.`,
      `Si tu bebida llega equivocada, incompleta o en condiciones deficientes, repórtalo en el momento de la entrega, con tu ticket a la mano, y la reponemos o corregimos sin costo. Esto es adicional a los derechos que te otorga la Ley Federal de Protección al Consumidor.`
    ]},
    { t: 'Promociones y descuentos', c: [
      `Las promociones publicadas en el Sitio (como 2x1, combos, envío gratis o descuentos porcentuales) están sujetas a vigencia, disponibilidad y a las condiciones que se indiquen en cada una.`,
      { ul: [
        `Salvo que se indique lo contrario, las promociones no son acumulables entre sí ni canjeables por dinero en efectivo.`,
        `Las promociones de la sección <a href="delivery.html#promociones">Delivery y Promociones</a> aplican en la plataforma que se señale en cada una (DiDi Food, Uber Eats o Rappi) y pueden estar sujetas además a las condiciones de esa plataforma.`,
        `Nos reservamos el derecho de modificar o retirar promociones; esto no afectará pedidos ya confirmados bajo la promoción vigente.`
      ]}
    ]},
    { t: 'Delivery con plataformas de terceros', c: [
      `Los pedidos a domicilio se realizan a través de plataformas de terceros (DiDi Food, Uber Eats y Rappi). Al ser redirigido a ellas sales de nuestro Sitio: los precios finales, costos de envío, tiempos de entrega, métodos de pago, soporte y tratamiento de tus datos se rigen por los términos y avisos de privacidad de cada plataforma.`,
      `Pick Up Coffee prepara tus bebidas, pero no controla la operación de reparto, por lo que cualquier aclaración sobre la entrega debe tramitarse con la plataforma correspondiente.`
    ]},
    { t: 'Facturación', c: [
      `Si requieres factura (CFDI), puedes solicitarla desde la sección <a href="info.html?p=facturacion">Facturación</a> con el folio de tu ticket y tus datos fiscales. Te recomendamos solicitarla dentro del mes en que realizaste tu compra, ya que después de ese plazo no es posible emitirla conforme a la normatividad fiscal aplicable.`
    ]},
    { t: 'Propiedad intelectual', c: [
      `La marca «Pick Up Coffee», su logotipo, nombres de productos, fotografías, ilustraciones, textos, diseño del Sitio y demás contenidos son propiedad de {razon} o se utilizan con autorización de sus titulares, y están protegidos por la legislación mexicana y los tratados internacionales en materia de propiedad intelectual.`,
      `No está permitido reproducir, distribuir, modificar ni utilizar estos elementos con fines comerciales sin autorización previa y por escrito. Puedes compartir el contenido del Sitio en redes sociales siempre que se cite la fuente y no se altere su sentido.`
    ]},
    { t: 'Enlaces y servicios de terceros', c: [
      `El Sitio puede contener enlaces a redes sociales (Instagram, Facebook, TikTok, YouTube, Pinterest), plataformas de reparto, mapas y otros sitios que no son operados por nosotros. No somos responsables de su contenido, disponibilidad ni políticas; te recomendamos revisar sus propios términos y avisos de privacidad.`
    ]},
    { t: 'Disponibilidad y limitación de responsabilidad', c: [
      `Hacemos lo posible por mantener el Sitio disponible y libre de errores, pero no garantizamos que funcione de manera ininterrumpida. Podremos suspenderlo temporalmente por mantenimiento o causas ajenas a nuestro control.`,
      `En la máxima medida permitida por la ley, Pick Up Coffee no será responsable por daños indirectos derivados del uso o la imposibilidad de uso del Sitio. Nada de lo aquí previsto excluye ni limita la responsabilidad que no pueda limitarse conforme a la ley ni tus derechos como consumidor.`
    ]},
    { t: 'Protección de datos personales', c: [
      `El tratamiento de tus datos personales se rige por nuestro <a href="info.html?p=privacidad">Aviso de privacidad integral</a>, que forma parte de estos Términos.`
    ]},
    { t: 'Modificaciones a los Términos', c: [
      `Podemos actualizar estos Términos cuando cambien nuestros servicios o la legislación aplicable. La versión vigente siempre estará publicada en esta página con su fecha de última actualización. El uso del Sitio después de una modificación implica su aceptación.`
    ]},
    { t: 'Legislación aplicable y jurisdicción', c: [
      `Estos Términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia relacionada con ellos, las partes se someten a la jurisdicción de los tribunales competentes de la Ciudad de México, sin perjuicio de tu derecho como consumidor de acudir ante la Procuraduría Federal del Consumidor (PROFECO) o ante la autoridad que corresponda.`
    ]}
  ],
  contacto: `¿Tienes dudas sobre estos Términos? Escríbenos y con gusto te ayudamos.`
},

privacidad: {
  titulo: 'Aviso de privacidad integral',
  intro: `En Pick Up Coffee valoramos tu confianza. Este aviso explica quién es responsable de tus datos personales, cuáles recabamos, para qué los usamos, con quién los compartimos y cómo puedes ejercer tus derechos, en cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).`,
  destacados: [
    ['lock', 'Solo lo necesario', 'Pedimos únicamente los datos que hacen falta para atenderte.'],
    ['ban', 'No vendemos tus datos', 'No los vendemos, rentamos ni cedemos con fines comerciales.'],
    ['check', 'Tú decides', 'Puedes darte de baja de promociones o ejercer tus derechos ARCO cuando quieras.']
  ],
  secciones: [
    { t: 'Identidad y domicilio del responsable', c: [
      `<b>{razon}</b>, con nombre comercial <b>Pick Up Coffee</b> (el «Responsable»), con domicilio en {domicilio}, es responsable del tratamiento de los datos personales que nos proporciones a través de este sitio web y en nuestras sucursales.`,
      `Para cualquier asunto relacionado con tus datos personales puedes escribirnos a <a href="mailto:{email}">{email}</a>.`
    ]},
    { t: 'Datos personales que recabamos', c: [
      `Recabamos los siguientes datos, según el servicio que utilices:`,
      { table: [
        ['Cuando…', 'Datos que solicitamos'],
        ['Haces un pedido', 'Nombre, teléfono o número de mesa, nombre de tu creación (si la personalizas), contenido del pedido y folio del ticket.'],
        ['Te suscribes a promociones', 'Correo electrónico.'],
        ['Solicitas factura', 'Folio del ticket, correo electrónico y los datos fiscales necesarios para emitir el CFDI (por ejemplo, RFC, nombre o razón social, régimen fiscal y código postal).'],
        ['Te postulas en la bolsa de trabajo', 'Nombre, correo electrónico, puesto de interés y la información adicional que decidas compartirnos.'],
        ['Ofreces tu espacio para una sucursal', 'Nombre, correo electrónico y dirección del espacio.'],
        ['Nos escribes', 'Los datos que incluyas en tu mensaje y tu medio de contacto.']
      ]},
      `Además, el Sitio guarda en tu propio navegador (almacenamiento local) el contenido de tu carrito para que no lo pierdas al cambiar de página. Esa información permanece en tu dispositivo.`
    ]},
    { t: 'Datos personales sensibles', c: [
      `No solicitamos datos personales sensibles (como estado de salud, origen racial o étnico, creencias religiosas, preferencia sexual u opiniones políticas). Te pedimos no incluirlos en tus mensajes. Si nos indicas una alergia o restricción alimentaria para preparar tu bebida, la usaremos únicamente para ese fin y de forma confidencial.`
    ]},
    { t: 'Finalidades del tratamiento', c: [
      `<b>Finalidades primarias</b> (necesarias para el servicio que solicitas):`,
      { ul: [
        `Registrar, preparar y entregar tu pedido, y generar tu ticket con folio y código QR.`,
        `Identificarte al recoger y avisarte sobre el estado de tu pedido.`,
        `Emitir tu factura cuando la solicites.`,
        `Atender dudas, aclaraciones, comentarios y reposiciones.`,
        `Evaluar candidaturas de empleo y propuestas de espacios, y contactarte al respecto.`,
        `Cumplir obligaciones legales, fiscales y requerimientos de autoridad competente.`
      ]},
      `<b>Finalidades secundarias</b> (no indispensables, pero nos ayudan a ofrecerte una mejor experiencia):`,
      { ul: [
        `Enviarte promociones, lanzamientos y novedades por correo electrónico.`,
        `Realizar encuestas y análisis internos para mejorar nuestro menú y servicio.`
      ]},
      { note: `<b>Si no quieres que usemos tus datos para las finalidades secundarias</b>, puedes decírnoslo en cualquier momento escribiendo a <a href="mailto:{email}">{email}</a> con el asunto «Baja de promociones». Tu negativa no afectará de ninguna manera tus pedidos ni el servicio que recibes.` }
    ]},
    { t: 'Consentimiento', c: [
      `Al proporcionarnos tus datos a través del Sitio o en sucursal, y tras haber tenido a tu disposición este aviso, manifiestas tu consentimiento libre, específico e informado para su tratamiento conforme a lo aquí descrito. Puedes revocarlo en cualquier momento, como se explica más adelante.`
    ]},
    { t: 'Transferencias y encargados', c: [
      `Pick Up Coffee <b>no vende, renta ni cede</b> tus datos personales a terceros con fines comerciales. Solo los comunicaremos en estos casos:`,
      { ul: [
        `A autoridades competentes, cuando exista un requerimiento fundado y motivado.`,
        `A proveedores que nos prestan servicios (por ejemplo, alojamiento del sitio, envío de correos o facturación), quienes actúan por cuenta nuestra, solo para los fines que les indicamos y bajo obligación de confidencialidad.`
      ]},
      `<b>Plataformas de delivery.</b> Si decides ordenar con DiDi Food, Uber Eats o Rappi, esas plataformas recabarán y tratarán tus datos como responsables independientes, conforme a sus propios avisos de privacidad. Pick Up Coffee no controla ese tratamiento.`
    ]},
    { t: 'Medidas de seguridad', c: [
      `Aplicamos medidas de seguridad administrativas, técnicas y físicas razonables para proteger tus datos contra daño, pérdida, alteración, destrucción o acceso y uso no autorizados: acceso restringido a la información, confidencialidad del personal y resguardo de la información. Ningún sistema es infalible; si ocurriera una vulneración de seguridad que afecte de forma significativa tus derechos, te lo informaremos.`
    ]},
    { t: 'Conservación de tus datos', c: [
      `Conservamos tus datos únicamente durante el tiempo necesario para cumplir las finalidades descritas y las obligaciones legales aplicables (por ejemplo, las fiscales y mercantiles). Los datos de promociones se conservan hasta que solicites tu baja. Cuando dejen de ser necesarios, los bloquearemos y suprimiremos de forma segura.`
    ]},
    { t: 'Tus derechos ARCO, revocación y limitación', c: [
      `Tienes derecho a:`,
      { ul: [
        `<b>Acceso:</b> conocer qué datos tuyos tenemos y cómo los usamos.`,
        `<b>Rectificación:</b> pedir que corrijamos datos inexactos o incompletos.`,
        `<b>Cancelación:</b> solicitar que eliminemos tus datos cuando consideres que no se requieren para las finalidades señaladas.`,
        `<b>Oposición:</b> oponerte al uso de tus datos para fines específicos.`,
        `<b>Revocar tu consentimiento</b> y <b>limitar el uso o divulgación</b> de tus datos.`
      ]},
      `<b>¿Cómo ejercerlos?</b> Envía tu solicitud a <a href="mailto:{email}">{email}</a> con el asunto «Derechos ARCO», incluyendo:`,
      { ol: [
        `tu nombre completo y un medio para comunicarte la respuesta;`,
        `una copia de una identificación oficial vigente (o el documento que acredite la representación, si actúas en nombre de otra persona);`,
        `la descripción clara y precisa de los datos y del derecho que quieres ejercer;`,
        `cualquier documento que facilite localizar tus datos o, en caso de rectificación, que acredite el cambio solicitado.`
      ]},
      `Te responderemos en un plazo máximo de 20 días hábiles contados a partir de que recibamos tu solicitud completa, y si resulta procedente, la haremos efectiva dentro de los plazos que marca la ley.`
    ]},
    { t: 'Almacenamiento local y recursos de terceros', c: [
      `Este Sitio <b>no utiliza cookies publicitarias ni de rastreo</b>. Usa el almacenamiento local de tu navegador para recordar tu carrito, y puedes borrarlo en cualquier momento desde la configuración de tu navegador.`,
      `Para funcionar, el Sitio carga algunos recursos de terceros, como tipografías de Google Fonts o imágenes alojadas en otros servidores, y al presionar «Ver ubicación» se abre Google Maps. Esos servicios pueden recibir datos técnicos como tu dirección IP; se rigen por sus propias políticas de privacidad.`
    ]},
    { t: 'Menores de edad', c: [
      `El Sitio no está dirigido a menores de 18 años. Si eres menor, te pedimos que realices tus pedidos con el acompañamiento de tu madre, padre o tutor. Si identificamos que recabamos datos de un menor sin la autorización correspondiente, los eliminaremos.`
    ]},
    { t: 'Cambios a este aviso', c: [
      `Este aviso puede actualizarse por cambios legales, en nuestras prácticas o en nuestros servicios. Publicaremos la versión vigente en esta misma página, con su fecha de última actualización, y cuando el cambio sea relevante te lo haremos saber por los medios disponibles.`
    ]},
    { t: 'Autoridad competente', c: [
      `Si consideras que tu derecho a la protección de datos personales ha sido vulnerado, puedes presentar tu queja o denuncia ante la <b>Secretaría Anticorrupción y Buen Gobierno</b>, autoridad en materia de protección de datos personales en posesión de los particulares. Más información en <a href="https://www.gob.mx/buengobierno" target="_blank" rel="noopener noreferrer">www.gob.mx/buengobierno</a>.`
    ]}
  ],
  contacto: `¿Quieres ejercer tus derechos o tienes preguntas sobre tus datos? Nuestro equipo te atenderá con gusto.`
}
};
