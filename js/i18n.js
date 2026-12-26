/**
 * PALMISOFT - Internationalization (i18n)
 * Supports: Spanish (es) and English (en)
 * Persists choice in localStorage; auto-detects browser language on first visit.
 */

// ============= TRANSLATIONS =============
const translations = {
    es: {
        nav: {
            home: 'Inicio',
            services: 'Servicios',
            web: 'Páginas web',
            android: 'Apps Android',
            custom: 'Software a la medida',
            chatbots: 'ChatBots',
            technologies: 'Tecnologías',
            apps: 'Aplicaciones',
            contact: 'Contacto'
        },
        hero: {
            announce: {
                tag: 'Nuevo',
                text: 'Prueba miPOS, nuestro software POS, gratis durante 15 días'
            },
            title: 'Software a la medida que impulsa tu negocio',
            subtitle: 'Transformamos ideas en soluciones tecnológicas innovadoras. Automatización, desarrollo web y aplicaciones empresariales en Palmira, Colombia.',
            cta: {
                quote: 'Solicitar cotización',
                services: 'Conocer servicios'
            },
            stat: {
                projects: 'Proyectos completados',
                clients: 'Clientes satisfechos',
                quality: 'Código de calidad'
            }
        },
        about: {
            title: 'Sobre PalmiSoft',
            p1: 'Somos una empresa de desarrollo de software ubicada en Palmira, Colombia, especializada en crear soluciones tecnológicas personalizadas que se adaptan a las necesidades específicas de cada negocio.',
            p2: 'Con experiencia en múltiples lenguajes de programación y tecnologías modernas, ayudamos a empresas a automatizar procesos, desarrollar aplicaciones robustas y optimizar sus operaciones mediante la tecnología.',
            f1: 'Soluciones personalizadas',
            f2: 'Tecnologías modernas',
            f3: 'Soporte continuo',
            f4: 'Entrega oportuna'
        },
        services: {
            title: 'Nuestros Servicios',
            desc: 'Ofrecemos soluciones tecnológicas integrales para impulsar el crecimiento de tu empresa',
            s1: {
                title: 'Desarrollo de Software a la Medida',
                desc: 'Creamos aplicaciones personalizadas que se adaptan perfectamente a los procesos y necesidades específicas de tu negocio.',
                f1: 'Análisis de requerimientos',
                f2: 'Arquitectura escalable',
                f3: 'Desarrollo ágil',
                f4: 'Mantenimiento continuo',
                cta: 'Ver más'
            },
            s2: {
                title: 'Automatización y RPA',
                desc: 'Automatizamos procesos repetitivos para aumentar la eficiencia, reducir errores y liberar tiempo valioso de tu equipo.',
                f1: 'Análisis de procesos',
                f2: 'Bots inteligentes',
                f3: 'Integración de sistemas',
                f4: 'Monitoreo y optimización'
            },
            s3: {
                title: 'Gestión de Bases de Datos',
                desc: 'Diseño, implementación y optimización de bases de datos robustas para garantizar la integridad y disponibilidad de tu información.',
                f1: 'Oracle Database',
                f2: 'PostgreSQL',
                f3: 'MySQL',
                f4: 'Optimización de queries'
            },
            s4: {
                title: 'Desarrollo de Apps Android',
                desc: 'Apps para celulares, tabletas y Android TV: diseño, desarrollo, conexión con tus sistemas y publicación en Google Play.',
                f1: 'Diseño de pantallas',
                f2: 'Conexión con tus sistemas',
                f3: 'Notificaciones y ubicación',
                f4: 'Publicación en Google Play',
                cta: 'Ver más'
            },
            s5: {
                title: 'Creación de ChatBots',
                desc: 'Mejoramos la atención al cliente con chatbots inteligentes que automatizan respuestas, reducen tiempos de espera y operan 24/7.',
                f1: 'Atención al cliente 24/7',
                f2: 'Respuestas automatizadas',
                f3: 'Reducción de costos operativos',
                f4: 'Integración con tus sistemas',
                cta: 'Ver más'
            },
            s6: {
                title: 'Páginas Web con Pago Mensual',
                desc: 'Diseñamos, publicamos y mantenemos la página de tu negocio desde $99.900 al mes.',
                f1: 'Diseño con tu marca',
                f2: 'Alojamiento y certificado SSL',
                f3: 'Contacto por WhatsApp',
                f4: 'Mantenimiento y soporte',
                cta: 'Ver más'
            }
        },
        tech: {
            title: 'Tecnologías que Dominamos',
            desc: 'Trabajamos con las tecnologías más modernas y confiables del mercado',
            cat1: 'Lenguajes de Programación',
            cat2: 'Frameworks y Librerías',
            cat3: 'Bases de Datos',
            cat4: 'Herramientas y DevOps'
        },
        cta: {
            title: '¿Listo para transformar tu negocio?',
            desc: 'Conversemos sobre tu proyecto y descubre cómo podemos ayudarte a alcanzar tus objetivos',
            quote: 'Solicitar cotización',
            call: 'Llamar ahora'
        },
        footer: {
            desc: 'Soluciones tecnológicas innovadoras que impulsan el crecimiento de tu negocio.',
            services: 'Servicios',
            company: 'Empresa',
            contact: 'Contacto',
            links: {
                web: 'Páginas Web',
                s1: 'Desarrollo de Software',
                s2: 'Automatización y RPA',
                s3: 'Bases de Datos',
                s4: 'Apps Android',
                s5: 'ChatBots',
                pos: 'Software POS miPOS',
                screens: 'Pantallas publicitarias miPantalla',
                about: 'Sobre Nosotros',
                tech: 'Tecnologías',
                apps: 'Aplicaciones',
                blog: 'Blog',
                contact: 'Contacto',
                privacy: 'Política de Privacidad'
            },
            rights: '© 2026 PalmiSoft - Todos los derechos reservados.',
            legal: {
                privacy: 'Política de Privacidad',
                data: 'Tratamiento de Datos'
            }
        },
        whatsapp: {
            tooltip: '¡Chatea con nosotros!',
            aria: 'Contactar por WhatsApp'
        },
        // Contact page
        contact: {
            page: {
                title: 'Contáctanos',
                subtitle: 'Estamos listos para ayudarte con tu proyecto'
            },
            info: {
                title: 'Información de Contacto',
                desc: '¿Tienes un proyecto en mente? Conversemos sobre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos.'
            },
            location: 'Ubicación',
            phone: 'Teléfono',
            email: 'Email',
            hours: {
                title: 'Horario de Atención',
                text: 'Lunes - Viernes: 8:00 AM - 6:00 PM<br>Sábados: 9:00 AM - 1:00 PM'
            },
            follow: 'Síguenos',
            form: {
                title: 'Envíanos un Mensaje',
                desc: 'Completa el formulario y nos pondremos en contacto contigo lo antes posible.'
            }
        },
        form: {
            nombre: { label: 'Nombre completo', placeholder: 'Ej: Juan Pérez' },
            email: { label: 'Correo electrónico', placeholder: 'Ej: tu@email.com' },
            telefono: { label: 'Teléfono', placeholder: 'Ej: +57 314 874 5722' },
            empresa: { label: 'Empresa / Organización', placeholder: 'Nombre de tu empresa (opcional)' },
            asunto: {
                label: 'Asunto',
                default: 'Selecciona un asunto',
                opt1: 'Solicitud de cotización',
                opt2: 'Desarrollo de software',
                opt3: 'Automatización / RPA',
                opt4: 'Soporte técnico',
                opt5: 'Consulta general',
                opt6: 'Otro',
                opt7: 'Información sobre aplicaciones',
                opt8: 'Páginas web',
                opt9: 'Apps Android',
                opt10: 'ChatBots'
            },
            interest: {
                label: 'Aplicación de interés:',
                message: 'Hola, me interesa la aplicación {app}{plan}. Me gustaría recibir más información.'
            },
            serviceInterest: {
                label: 'Servicio de interés:',
                message: 'Hola, me interesa el servicio de {servicio}{plan}. Me gustaría recibir más información.',
                web: 'páginas web',
                android: 'apps Android',
                medida: 'aplicaciones a la medida',
                chatbots: 'chatbots'
            },
            mensaje: { label: 'Mensaje', placeholder: 'Cuéntanos sobre tu proyecto o necesidad...' },
            privacy: {
                text: 'He leído y acepto la <a href="privacidad.html" target="_blank">Política de Privacidad y Tratamiento de Datos</a> <span class="required">*</span>'
            },
            captcha: {
                label: 'Verificación de seguridad',
                placeholder: 'Tu respuesta',
                question: '¿Cuánto es',
                refreshTitle: 'Nueva pregunta',
                refreshAria: 'Generar nueva pregunta'
            },
            submit: 'Enviar mensaje',
            sending: 'Enviando...'
        },
        success: {
            title: '¡Mensaje enviado con éxito!',
            text: 'Gracias por contactarnos. Hemos recibido tu mensaje y nos pondremos en contacto contigo lo antes posible.',
            another: 'Enviar otro mensaje'
        },
        map: {
            title: 'Nuestra Ubicación'
        },
        errors: {
            nombre: {
                submit: 'Por favor ingresa tu nombre completo (mínimo 3 caracteres)',
                validate: 'Mínimo 3 caracteres'
            },
            email: {
                submit: 'Por favor ingresa un correo electrónico válido',
                validate: 'Correo electrónico inválido'
            },
            telefono: {
                submit: 'Por favor ingresa un número de teléfono válido',
                validate: 'Número de teléfono inválido'
            },
            asunto: {
                submit: 'Por favor selecciona un asunto',
                validate: 'Selecciona un asunto'
            },
            mensaje: {
                submit: 'Por favor ingresa un mensaje (mínimo 10 caracteres)',
                validate: 'Mínimo 10 caracteres'
            },
            privacidad: {
                submit: 'Debes aceptar la política de privacidad para continuar',
                validate: 'Debes aceptar la política'
            },
            captcha: {
                empty: 'Por favor responde la pregunta de verificación',
                wrong: 'Respuesta incorrecta. Intenta de nuevo'
            },
            sendFail: 'Hubo un error al enviar el mensaje. Por favor inténtalo de nuevo o contáctanos directamente por <strong>WhatsApp</strong>.'
        },
        // Privacy page
        privacy: {
            title: 'Política de Privacidad y Tratamiento de Datos Personales',
            subtitle: 'Última actualización: Enero 2026',
            disclaimer: '',
            s1: {
                title: 'IDENTIFICACIÓN DEL RESPONSABLE DEL TRATAMIENTO',
                body: `<ul class="info-list">
                            <li><strong>Razón social:</strong> PalmiSoft</li>
                            <li><strong>Domicilio:</strong> Palmira, Valle del Cauca – Colombia</li>
                            <li><strong>Dirección:</strong> Palmira, Valle del Cauca</li>
                            <li><strong>Correo electrónico:</strong> <a href="mailto:contacto@palmisoft.com.co">contacto@palmisoft.com.co</a></li>
                        </ul>
                        <p>En adelante, <strong>PALMISOFT</strong>, actuando como Responsable del Tratamiento de Datos Personales.</p>`
            },
            s2: {
                title: 'MARCO LEGAL',
                body: `<p>La presente Política de Privacidad y Tratamiento de Datos Personales se rige por:</p>
                        <ul>
                            <li>Artículo 15 de la Constitución Política de Colombia</li>
                            <li>Ley 1581 de 2012</li>
                            <li>Decreto 1377 de 2013</li>
                            <li>Decreto 1074 de 2015</li>
                            <li>Demás normas que las modifiquen, adicionen o sustituyan</li>
                        </ul>`
            },
            s3: {
                title: 'DEFINICIONES',
                body: `<dl class="definition-list">
                            <dt>Dato Personal:</dt>
                            <dd>Cualquier información vinculada o que pueda asociarse a una persona natural determinada o determinable.</dd>
                            <dt>Titular:</dt>
                            <dd>Persona natural a quien se refieren los datos personales.</dd>
                            <dt>Tratamiento:</dt>
                            <dd>Cualquier operación sobre datos personales, como la recolección, almacenamiento, uso, circulación o supresión.</dd>
                            <dt>Responsable del Tratamiento:</dt>
                            <dd>Persona natural o jurídica que decide sobre la base de datos y el tratamiento de los datos.</dd>
                        </dl>`
            },
            s4: {
                title: 'DATOS PERSONALES OBJETO DE TRATAMIENTO',
                body: `<p>PALMISOFT recolecta y trata únicamente datos personales no sensibles, tales como:</p>
                        <ul>
                            <li>Nombres y apellidos</li>
                            <li>Tipo y número de documento de identificación</li>
                            <li>Dirección física</li>
                            <li>Número de teléfono</li>
                            <li>Correo electrónico</li>
                            <li>Información suministrada a través de formularios de contacto, solicitudes de servicio o comunicaciones digitales</li>
                        </ul>
                        <p class="highlight-text">
                            <i class="fas fa-info-circle"></i>
                            PALMISOFT no recolecta datos sensibles ni datos de menores de edad.
                        </p>`
            },
            s5: {
                title: 'FINALIDAD DEL TRATAMIENTO DE LOS DATOS',
                body: `<p>Los datos personales recolectados serán tratados para las siguientes finalidades:</p>
                        <ul>
                            <li>Atender solicitudes, consultas, peticiones o cotizaciones realizadas por los usuarios</li>
                            <li>Prestar los servicios de desarrollo de software, automatización y servicios tecnológicos ofrecidos por PalmiSoft</li>
                            <li>Mantener comunicación con clientes, proveedores y usuarios</li>
                            <li>Enviar información comercial, técnica o informativa relacionada con los servicios</li>
                            <li>Cumplir obligaciones legales, contractuales y administrativas</li>
                            <li>Gestionar la relación comercial y mejorar la calidad de los servicios</li>
                        </ul>`
            },
            s6: {
                title: 'AUTORIZACIÓN DEL TITULAR',
                body: `<p>La recolección y tratamiento de los datos personales se realiza previa autorización libre, expresa e informada del titular, la cual se obtiene mediante formularios físicos, electrónicos, mensajes digitales o a través del uso del sitio web de PalmiSoft.</p>
                        <p>El titular manifiesta que la información suministrada es veraz y actualizada.</p>`
            },
            s7: {
                title: 'DERECHOS DEL TITULAR DE LOS DATOS',
                body: `<p>De conformidad con la ley, el titular tiene derecho a:</p>
                        <ul class="rights-list">
                            <li><i class="fas fa-check"></i> Conocer, actualizar y rectificar sus datos personales</li>
                            <li><i class="fas fa-check"></i> Solicitar prueba de la autorización otorgada</li>
                            <li><i class="fas fa-check"></i> Ser informado sobre el uso dado a sus datos</li>
                            <li><i class="fas fa-check"></i> Presentar quejas ante la Superintendencia de Industria y Comercio</li>
                            <li><i class="fas fa-check"></i> Revocar la autorización y/o solicitar la supresión de los datos cuando no exista un deber legal o contractual</li>
                            <li><i class="fas fa-check"></i> Acceder de forma gratuita a sus datos personales</li>
                        </ul>`
            },
            s8: {
                title: 'PROCEDIMIENTO PARA EJERCER LOS DERECHOS',
                body: `<p>El titular podrá ejercer sus derechos enviando una solicitud al siguiente correo electrónico:</p>
                        <div class="contact-box">
                            <i class="fas fa-envelope"></i>
                            <a href="mailto:contacto@palmisoft.com.co">contacto@palmisoft.com.co</a>
                        </div>
                        <p>La solicitud deberá contener:</p>
                        <ul>
                            <li>Nombre completo del titular</li>
                            <li>Documento de identidad</li>
                            <li>Descripción clara de la solicitud</li>
                            <li>Datos de contacto</li>
                        </ul>
                        <p><strong>Los plazos de respuesta serán:</strong></p>
                        <ul>
                            <li><strong>Consultas:</strong> hasta diez (10) días hábiles</li>
                            <li><strong>Reclamos:</strong> hasta quince (15) días hábiles</li>
                        </ul>`
            },
            s9: {
                title: 'MEDIDAS DE SEGURIDAD DE LA INFORMACIÓN',
                body: `<p>PalmiSoft adopta medidas técnicas, administrativas y humanas razonables para proteger los datos personales contra pérdida, acceso no autorizado, uso indebido, alteración o divulgación.</p>`
            },
            s10: {
                title: 'TRANSFERENCIA Y TRANSMISIÓN DE DATOS PERSONALES',
                body: `<p>Los datos personales no serán vendidos, cedidos ni compartidos con terceros, salvo cuando:</p>
                        <ul>
                            <li>Sea requerido por autoridad competente</li>
                            <li>Sea necesario para el cumplimiento de una obligación legal o contractual</li>
                            <li>Exista autorización expresa del titular</li>
                        </ul>`
            },
            s11: {
                title: 'VIGENCIA DEL TRATAMIENTO',
                body: `<p>La presente política entra en vigencia a partir de su publicación en el sitio web.</p>
                        <p>Los datos personales serán tratados durante el tiempo necesario para cumplir con las finalidades descritas o mientras exista una relación legal o contractual.</p>`
            },
            s12: {
                title: 'MODIFICACIONES A LA POLÍTICA',
                body: `<p>PalmiSoft se reserva el derecho de modificar la presente Política de Privacidad y Tratamiento de Datos Personales en cualquier momento.</p>
                        <p>Cualquier cambio será publicado oportunamente en el sitio web.</p>`
            },
            contactSection: {
                title: '¿Tienes dudas sobre esta política?',
                desc: 'Si tienes preguntas sobre nuestra Política de Privacidad o deseas ejercer tus derechos, contáctanos:',
                emailBtn: 'Enviar correo',
                formBtn: 'Formulario de contacto'
            },
            back: 'Volver al inicio'
        },
        webs: {
            page: {
                title: 'Páginas Web con Pago Mensual en Colombia | PalmiSoft',
                crumb: 'Páginas web'
            },
            hero: {
                title: 'Páginas web con pago mensual para tu negocio',
                desc: 'Diseñamos tu página, la publicamos y la mantenemos funcionando por una cuota mensual en pesos colombianos. Tú atiendes tu negocio y nosotros nos encargamos de la parte técnica.',
                cta: 'Solicitar cotización',
                whatsapp: 'Escribir por WhatsApp'
            },
            inc: {
                title: 'Qué incluye tu página',
                desc: 'Todo lo necesario para que tus clientes te encuentren y te escriban',
                i1: {
                    title: 'Diseño con tu marca',
                    desc: 'Usamos tu logo, tus colores y tus fotos para que la página se reconozca como tuya.'
                },
                i2: {
                    title: 'Se ve bien en el celular',
                    desc: 'Adaptamos cada sección a celulares, tabletas y computadores.'
                },
                i3: {
                    title: 'Contacto por WhatsApp',
                    desc: 'Un botón abre la conversación contigo, y un formulario recibe las solicitudes por correo.'
                },
                i4: {
                    title: 'Alojamiento y certificado SSL',
                    desc: 'Tu página queda publicada con conexión segura (https), sin que contrates el servidor aparte.'
                },
                i5: {
                    title: 'Lista para Google',
                    desc: 'Configuramos títulos, descripciones y mapa del sitio para que los buscadores la puedan leer.'
                },
                i6: {
                    title: 'Mantenimiento y soporte',
                    desc: 'Cuidamos la parte técnica y hacemos los cambios de contenido incluidos en tu plan.'
                }
            },
            plans: {
                title: 'Planes y precios de páginas web',
                desc: 'Elige el plan que mejor se adapta a tu negocio',
                featured: 'Recomendado',
                month: '/mes',
                cta: 'Me interesa',
                note: 'Precios mensuales en pesos colombianos (COP). La inversión en anuncios se paga aparte, directamente a Google.',
                quote: 'A cotizar',
                quoteCta: 'Cotizar mi tienda',
                p1: {
                    name: 'Plan Esencial',
                    desc: 'Para tener presencia en internet y recibir mensajes.',
                    f1: 'Sitio de 1 página',
                    f2: 'Diseño adaptable a celulares',
                    f3: 'Blog',
                    f4: 'SEO básico',
                    f5: 'Perfil de tu negocio en Google',
                    f6: 'Alojamiento y certificado SSL',
                    f7: 'Soporte por correo y WhatsApp'
                },
                p2: {
                    name: 'Plan Pro',
                    desc: 'Para explicar tus servicios y mejorar en buscadores.',
                    f1: 'Todo lo del Plan Esencial',
                    f2: 'Hasta 5 páginas',
                    f3: 'Optimización de tu perfil en Google',
                    f4: 'Reporte SEO mensual',
                    f5: '1 revisión de diseño al mes'
                },
                p3: {
                    name: 'Plan Business',
                    desc: 'Para atraer clientes con SEO y anuncios.',
                    f1: 'Todo lo del Plan Pro',
                    f2: 'Hasta 10 páginas',
                    f3: 'Contenido SEO para tu blog',
                    f4: 'SEO completo y optimización continua',
                    f5: 'Gestión de Google Ads',
                    f6: 'Revisiones de diseño ilimitadas',
                    f7: 'Soporte prioritario por WhatsApp y teléfono'
                },
                p4: {
                    name: 'Plan Negocio',
                    desc: 'Para vender y cobrar en línea.',
                    f1: 'Tienda en línea con carrito de compras',
                    f2: 'Catálogo de productos',
                    f3: 'Integración con pasarela de pagos',
                    f4: 'Pedidos con aviso a tu correo',
                    f5: 'Alojamiento y certificado SSL'
                }
            },
            steps: {
                title: 'Cómo trabajamos',
                desc: 'De la primera conversación a tu página publicada',
                s1: {
                    title: 'Nos cuentas de tu negocio',
                    desc: 'Definimos qué ofreces, a quién y qué debe hacer un cliente al entrar.'
                },
                s2: {
                    title: 'Diseñamos la propuesta',
                    desc: 'Te mostramos cómo se verá la página y ajustamos contigo textos e imágenes.'
                },
                s3: {
                    title: 'Publicamos',
                    desc: 'Conectamos tu dominio, probamos en celular y computador, y la dejamos en línea.'
                },
                s4: {
                    title: 'La mantenemos al día',
                    desc: 'Seguimos a cargo del funcionamiento y de los cambios incluidos en tu plan.'
                }
            },
            faq: {
                title: 'Preguntas frecuentes',
                q1: {
                    q: '¿Cómo funciona el pago mensual?',
                    a: 'Pagas una cuota fija cada mes por el servicio de tu página: alojamiento, certificado SSL, mantenimiento y soporte. Las condiciones quedan escritas antes de empezar.'
                },
                q6: {
                    q: '¿Cuánto cuesta una página web con pago mensual?',
                    a: 'El Plan Esencial cuesta $99.900 al mes, el Plan Pro $199.900 y el Plan Business $349.900, en pesos colombianos. Las tiendas en línea se cotizan según tus productos y la forma de pago que necesites.'
                },
                q2: {
                    q: '¿Puedo usar un dominio que ya tengo?',
                    a: 'Sí. Conectamos tu dominio actual, sea .com, .co o .com.co. Si todavía no tienes uno, te ayudamos a elegirlo y registrarlo.'
                },
                q3: {
                    q: 'Ya tengo una página, ¿la pueden rediseñar?',
                    a: 'Sí. Revisamos lo que tienes, conservamos el contenido que sirve y te proponemos una versión nueva.'
                },
                q4: {
                    q: '¿Qué necesito para empezar?',
                    a: 'Tu logo, algunas fotos y una lista de lo que vendes. Si te falta algo, lo resolvemos contigo durante el diseño.'
                },
                q5: {
                    q: '¿Puedo agregar un chatbot a mi página?',
                    a: 'Sí. El chatbot se cotiza como un servicio adicional y puede atender en tu página y en WhatsApp.'
                },
                q7: {
                    q: '¿Atienden negocios de Palmira, Cali y otras ciudades?',
                    a: 'Sí. Estamos en Palmira, Valle del Cauca, y atendemos de forma virtual a negocios de Cali y de cualquier ciudad de Colombia.'
                }
            },
            cta: {
                title: 'Cuéntanos qué negocio tienes',
                desc: 'Te ayudamos a elegir el plan que te conviene',
                btn: 'Solicitar cotización'
            }
        },
        androidApps: {
            page: {
                title: 'Desarrollo de Apps Android en Colombia | PalmiSoft',
                crumb: 'Apps Android'
            },
            hero: {
                title: 'Desarrollo de apps Android para tu empresa',
                desc: 'Creamos la aplicación que tus clientes o tu equipo llevan en el celular: la diseñamos, la desarrollamos, la conectamos con tus sistemas y te acompañamos a publicarla en Google Play.',
                cta: 'Cotizar mi app',
                whatsapp: 'Escribir por WhatsApp'
            },
            inc: {
                title: 'Qué apps podemos crear',
                desc: 'Partimos de una tarea concreta que tu app debe resolver',
                i1: {
                    title: 'Pedidos y domicilios',
                    desc: 'Tus clientes ven el catálogo, piden y siguen el estado de su pedido.'
                },
                i2: {
                    title: 'Citas y reservas',
                    desc: 'Agenda disponible desde el celular, con recordatorios para tus clientes.'
                },
                i3: {
                    title: 'Trabajo en campo',
                    desc: 'Tu equipo registra visitas, fotos y ubicación, incluso cuando se queda sin señal.'
                },
                i4: {
                    title: 'Ventas e inventario',
                    desc: 'Consulta existencias y registra ventas con los datos de tu sistema.'
                },
                i5: {
                    title: 'Fidelización de clientes',
                    desc: 'Puntos, promociones y notificaciones para que tus clientes regresen.'
                },
                i6: {
                    title: 'Televisores y tabletas',
                    desc: 'Apps para otros equipos Android, como tabletas de atención y Android TV.'
                }
            },
            steps: {
                title: 'Cómo desarrollamos tu app',
                desc: 'Ves avances en tu celular antes de la entrega final',
                s1: {
                    title: 'Definimos el alcance',
                    desc: 'Acordamos qué hará la primera versión y qué puede esperar.'
                },
                s2: {
                    title: 'Diseñamos las pantallas',
                    desc: 'Revisas el recorrido completo antes de que empecemos a programar.'
                },
                s3: {
                    title: 'Desarrollamos y probamos',
                    desc: 'Instalas versiones de prueba en tu celular y nos dices qué ajustar.'
                },
                s4: {
                    title: 'Publicamos en Google Play',
                    desc: 'Preparamos la ficha, las imágenes y los requisitos de la tienda.'
                }
            },
            faq: {
                title: 'Preguntas frecuentes',
                q1: {
                    q: '¿Cuánto cuesta desarrollar una app Android?',
                    a: 'Depende de las pantallas, los usuarios y los sistemas con los que se conecte. Primero definimos el alcance contigo y después te entregamos una cotización en pesos colombianos.'
                },
                q2: {
                    q: '¿Qué necesito para publicarla en Google Play?',
                    a: 'Una cuenta de desarrollador de Google Play, que tiene un pago único de registro que cobra Google, y una política de privacidad. Te guiamos para crear la cuenta a nombre de tu empresa.'
                },
                q3: {
                    q: '¿La app puede conectarse con mi sistema actual?',
                    a: 'Sí, si tu sistema permite el intercambio de datos. Lo revisamos al definir el alcance y, si hace falta, desarrollamos el servicio de conexión.'
                },
                q4: {
                    q: '¿Una app o una página web?',
                    a: 'Si quieres que te encuentren y te escriban, empieza por una página web. Una app conviene cuando las mismas personas la usan seguido, o cuando necesitas cámara, ubicación, notificaciones o trabajo sin conexión.'
                },
                q5: {
                    q: '¿Atienden negocios de Palmira, Cali y otras ciudades?',
                    a: 'Sí. Estamos en Palmira, Valle del Cauca, y atendemos de forma virtual a negocios de Cali y de cualquier ciudad de Colombia.'
                }
            },
            cta: {
                title: '¿Qué debería resolver tu app?',
                desc: 'Descríbenos la tarea y te decimos cómo la abordaríamos',
                btn: 'Cotizar mi app'
            }
        },
        customSoft: {
            page: {
                title: 'Aplicaciones y Software a la Medida en Colombia | PalmiSoft',
                crumb: 'Aplicaciones a la medida'
            },
            hero: {
                title: 'Software y aplicaciones a la medida para tu empresa',
                desc: 'Cuando un programa genérico te obliga a trabajar en hojas de cálculo aparte, desarrollamos un sistema web que sigue tus procesos, tus reglas y tus reportes.',
                cta: 'Contar mi proyecto',
                whatsapp: 'Escribir por WhatsApp'
            },
            inc: {
                title: 'Sistemas que desarrollamos',
                desc: 'Algunos puntos de partida, que ajustamos a tu forma de trabajar',
                i1: {
                    title: 'Gestión de clientes',
                    desc: 'Contactos, cotizaciones y seguimiento comercial en un solo lugar.'
                },
                i2: {
                    title: 'Inventarios y pedidos',
                    desc: 'Entradas, salidas y existencias por bodega o sede.'
                },
                i3: {
                    title: 'Órdenes de servicio',
                    desc: 'Asignación de trabajos, estados y evidencia de lo realizado.'
                },
                i4: {
                    title: 'Portales para clientes',
                    desc: 'Tus clientes consultan documentos, pagos o solicitudes por su cuenta.'
                },
                i5: {
                    title: 'Reportes y tableros',
                    desc: 'Los indicadores de tu negocio con datos tomados de tu operación.'
                },
                i6: {
                    title: 'Integración entre sistemas',
                    desc: 'Conectamos programas que hoy obligan a digitar la información dos veces.'
                }
            },
            steps: {
                title: 'Cómo trabajamos',
                desc: 'Entregamos por etapas para que empieces a usar lo más importante primero',
                s1: {
                    title: 'Entendemos tu proceso',
                    desc: 'Vemos cómo trabajan hoy y dónde se pierde tiempo o información.'
                },
                s2: {
                    title: 'Proponemos y cotizamos',
                    desc: 'Recibes el alcance por etapas, con el valor de cada una.'
                },
                s3: {
                    title: 'Desarrollamos por entregas',
                    desc: 'Pruebas cada avance con datos reales y corregimos sobre la marcha.'
                },
                s4: {
                    title: 'Capacitamos y damos soporte',
                    desc: 'Acompañamos a tu equipo en el arranque y en las mejoras siguientes.'
                }
            },
            faq: {
                title: 'Preguntas frecuentes',
                q1: {
                    q: '¿Cuándo conviene un software a la medida?',
                    a: 'Cuando tu proceso es distinto a lo que ofrecen los programas del mercado, o cuando pagas varios y ninguno se comunica con el otro. Si una solución existente te sirve, también te lo diremos.'
                },
                q2: {
                    q: '¿Cuánto cuesta?',
                    a: 'Depende del número de procesos, usuarios e integraciones. Lo dividimos en etapas y cotizamos cada una en pesos colombianos.'
                },
                q3: {
                    q: '¿Puedo pasar la información que tengo en Excel?',
                    a: 'Sí. Revisamos tus archivos, los organizamos y los cargamos en el nuevo sistema.'
                },
                q4: {
                    q: '¿Funciona en el celular?',
                    a: 'Sí. Los sistemas web que desarrollamos se usan desde el navegador del computador, la tableta o el celular. Si necesitas una app instalada, también la desarrollamos para Android.'
                },
                q5: {
                    q: '¿Atienden negocios de Palmira, Cali y otras ciudades?',
                    a: 'Sí. Estamos en Palmira, Valle del Cauca, y atendemos de forma virtual a negocios de Cali y de cualquier ciudad de Colombia.'
                }
            },
            cta: {
                title: 'Cuéntanos qué proceso quieres mejorar',
                desc: 'Lo revisamos contigo y te proponemos por dónde empezar',
                btn: 'Contar mi proyecto'
            }
        },
        chatbots: {
            page: {
                title: 'ChatBots para Empresas',
                subtitle: 'Automatiza la atención al cliente y escala tu negocio con chatbots inteligentes y personalizados',
                crumb: 'ChatBots'
            },
            queEs: {
                title: '¿Qué es un ChatBot?',
                p1: 'Un chatbot es un programa informático que simula conversaciones humanas mediante inteligencia artificial y reglas de negocio configurables. Integrado en tu sitio web, aplicación o canales de mensajería, actúa como un asistente virtual disponible en todo momento.',
                p2: 'Responde consultas, guía a tus clientes en sus procesos, recopila información y automatiza tareas repetitivas, todo sin intervención humana y con la consistencia y velocidad que tu negocio necesita.'
            },
            benefits: {
                title: 'Beneficios para tu Empresa',
                desc: 'Descubre cómo un chatbot transforma la operación de tu negocio',
                b1: { title: 'Atención 24/7', desc: 'Tu negocio nunca cierra. Atiende clientes cualquier día y a cualquier hora sin costos adicionales de personal.' },
                b2: { title: 'Reducción de Costos', desc: 'Automatiza hasta el 80% de las consultas frecuentes y libera a tu equipo para tareas de mayor valor.' },
                b3: { title: 'Respuestas Instantáneas', desc: 'Elimina los tiempos de espera. Tus clientes obtienen respuestas inmediatas, mejorando su experiencia.' },
                b4: { title: 'Escalabilidad', desc: 'Atiende cientos de conversaciones simultáneas sin necesidad de ampliar tu equipo de soporte.' },
                b5: { title: 'Personalización Total', desc: 'Chatbots entrenados con el lenguaje, tono y procesos específicos de tu empresa y sector.' },
                b6: { title: 'Multi-canal', desc: 'Despliega tu chatbot en sitio web, WhatsApp, Telegram y otros canales donde están tus clientes.' }
            },
            service: {
                title: 'Nuestro Servicio de ChatBots Personalizados',
                p1: 'En PalmiSoft diseñamos y desarrollamos chatbots a la medida, entrenados con la información específica de tu negocio. Analizamos tus procesos, identificamos los puntos de mayor demanda y construimos un asistente virtual que realmente trabaja para ti.',
                p2: 'Nos especializamos en chatbots para empresas colombianas, con soporte completo en español, integración con los sistemas que ya utilizas y acompañamiento permanente después de la entrega.',
                f1: 'Análisis de procesos y diseño de flujos conversacionales',
                f2: 'Entrenamiento con datos y contenido de tu empresa',
                f3: 'Integración con CRM, ERP y bases de datos existentes',
                f4: 'Panel de administración para actualizar respuestas',
                f5: 'Soporte técnico y mantenimiento continuo',
                f6: 'Reportes y métricas de uso y eficiencia'
            },
            useCases: {
                title: '¿Para qué tipo de empresas?',
                desc: 'Nuestros chatbots se adaptan a cualquier sector empresarial',
                u1: { title: 'Comercio y Retail', desc: 'Consultas de productos, estado de pedidos, soporte postventa y automatización del proceso de compra.' },
                u2: { title: 'Servicios Profesionales', desc: 'Agendamiento de citas, cotizaciones automáticas, consultas frecuentes y calificación de prospectos.' },
                u3: { title: 'Soporte Técnico', desc: 'Mesa de ayuda automatizada, diagnóstico inicial de problemas y escalamiento inteligente a tu equipo.' },
                u4: { title: 'Sector Educativo', desc: 'Orientación a estudiantes, información de programas, procesos de inscripción y soporte administrativo.' }
            },
            faq: {
                title: 'Preguntas frecuentes sobre chatbots',
                q1: { q: '¿Cuánto cuesta un chatbot para WhatsApp?', a: 'Depende de las conversaciones que deba resolver y de los sistemas con los que se conecte. Te cotizamos el desarrollo en pesos colombianos. Aparte, WhatsApp cobra los mensajes de su plataforma según el tipo y el país.' },
                q2: { q: '¿Puede pasar la conversación a una persona?', a: 'Sí. Definimos contigo en qué casos el chatbot debe entregar la conversación a alguien de tu equipo.' },
                q3: { q: '¿Funciona en mi página web y en WhatsApp?', a: 'Sí. Puede atender en tu sitio web, en WhatsApp, en Telegram y en otros canales.' },
                q4: { q: '¿Qué necesito para empezar?', a: 'Las preguntas que más te hacen tus clientes, sus respuestas y el número de WhatsApp que vas a usar. Con eso definimos la primera versión.' },
                q5: { q: '¿Atienden negocios de Palmira, Cali y otras ciudades?', a: 'Sí. Estamos en Palmira, Valle del Cauca, y atendemos de forma virtual a negocios de Cali y de cualquier ciudad de Colombia.' }
            },
            cta: {
                title: '¿Listo para automatizar tu atención al cliente?',
                desc: 'Conversemos sobre cómo un chatbot personalizado puede transformar la experiencia de tus clientes y mejorar la eficiencia de tu negocio',
                btn: 'Solicitar cotización'
            }
        },
        blog: {
            page: {
                title: 'Blog',
                subtitle: 'Guías sobre páginas web, apps, chatbots, software a la medida y sistemas POS para tu negocio',
                crumb: 'Blog',
                pagetitle: 'Blog | Páginas web, apps, chatbots y sistemas POS - PalmiSoft'
            },
            readMore: 'Leer artículo',
            minRead: 'min de lectura',
            toc: 'Contenido',
            related: 'Artículos relacionados',
            langNote: '',
            section: { title: 'Guías para decidir mejor', desc: 'Precios, comparaciones y preguntas que conviene hacer antes de contratar', all: 'Ver todos los artículos' },
            ctas: {
                screen: { title: '¿Quieres anunciar en el televisor de tu negocio?', desc: 'Con miPantalla subes imágenes y videos, programas los horarios y publicas desde la nube.', btn: 'Conocer miPantalla' },
                web: { title: '¿Necesitas una página web para tu negocio?', desc: 'Planes con pago mensual desde $99.900, con diseño, alojamiento, certificado SSL y soporte.', btn: 'Ver planes' },
                app: { title: '¿Tienes una idea para una app?', desc: 'Cuéntanos qué tarea debe resolver. Definimos el alcance contigo y te cotizamos en pesos.', btn: 'Conocer el servicio' },
                custom: { title: '¿Un proceso de tu empresa necesita orden?', desc: 'Lo revisamos contigo y te proponemos por dónde empezar, por etapas.', btn: 'Conocer el servicio' },
                bot: { title: '¿Quieres un chatbot para tu WhatsApp?', desc: 'Definimos contigo qué preguntas automatizar primero y cuándo debe responder una persona.', btn: 'Conocer el servicio' },
                all: { title: '¿No sabes por dónde empezar?', desc: 'Cuéntanos qué necesita tu negocio y te decimos qué solución te sirve.', btn: 'Ver servicios' }
            },
            cta: {
                title: '¿Buscas un software POS sencillo para tu negocio?',
                desc: 'miPOS es un punto de venta 100% web con inventario, dashboard de ventas y manejo de mesas. Planes desde $25.000 al mes.',
                btn: 'Conocer miPOS',
                contact: 'Solicitar información'
            }
        },
        apps: {
            page: {
                title: 'Nuestras Aplicaciones',
                subtitle: 'Soluciones listas para usar, desarrolladas por PalmiSoft para impulsar tu negocio',
                crumb: 'Aplicaciones',
                pagetitle: 'Aplicaciones para Negocios | miPOS y miPantalla - PalmiSoft'
            },
            section: {
                title: 'Nuestras Aplicaciones',
                desc: 'Aplicaciones desarrolladas por PalmiSoft, listas para que tu negocio empiece a usarlas hoy',
                all: 'Ver todas las aplicaciones'
            },
            card: {
                details: 'Ver detalles',
                visit: 'Visitar sitio',
                from: 'Desde',
                month: '/mes'
            },
            custom: {
                title: '¿Necesitas una aplicación a la medida?',
                desc: 'Si ninguna de nuestras aplicaciones se ajusta a tu negocio, desarrollamos una solución exclusiva para ti',
                btn: 'Hablemos de tu proyecto'
            },
            mipos: {
                category: 'Software POS · Punto de venta web',
                desc: 'Sistema de punto de venta web, sencillo y completo: dashboard de ventas, historial, inventario y versión para bares y restaurantes con manejo de mesas.',
                t1: 'Ventas',
                t2: 'Inventario',
                t3: 'Mesas',
                t4: 'Facturación electrónica',
                trial: '15 días de prueba gratis',
                trialCta: 'Solicitar'
            },
            mipantalla: {
                category: 'Pantallas publicitarias · Señalización digital',
                desc: 'Gestiona desde la nube la publicidad de tus televisores: sube imágenes o videos, vincula tu Android TV o TV stick, programa horarios y publica.',
                t1: 'Imágenes y videos',
                t2: 'Android TV',
                t3: 'Programación',
                t4: 'Varias pantallas',
                price: 'Planes a tu medida',
                demo: 'Demostración sin compromiso'
            }
        },
        mipos: {
            pagetitle: 'Sistema POS en Colombia | Software POS web miPOS - PalmiSoft',
            crumb: 'miPOS',
            hero: {
                title: 'Software de punto de venta (POS) 100% web para tu negocio',
                desc: 'miPOS es un sistema POS en la nube, sencillo y completo, para tiendas, bares y restaurantes en Colombia. Vende, controla tu inventario y consulta tus ventas desde el navegador, sin instalar nada.',
                plans: 'Ver planes',
                visit: 'Ir a mipos.com.co'
            },
            trial: {
                badge: 'Prueba miPOS gratis durante 15 días',
                cta: 'Solicitar prueba gratis',
                name: 'Prueba gratuita de 15 días',
                title: 'Pruébalo gratis durante 15 días',
                desc: 'Antes de elegir tu plan, usa miPOS en tu negocio durante 15 días sin costo. Solicita tu prueba y te ayudamos a empezar.'
            },
            features: {
                title: 'Funciones del software POS miPOS',
                desc: 'Herramientas sencillas para vender, controlar y crecer',
                f1: { title: 'Fácil de usar', desc: 'Una interfaz clara y sencilla: tu equipo aprende a usarla en minutos, sin capacitaciones complicadas.' },
                f2: { title: '100% Web', desc: 'Funciona desde el navegador en computador, tablet o celular. Nada que instalar ni actualizar.' },
                f3: { title: 'Dashboard de Ventas', desc: 'Visualiza el comportamiento de tus ventas de un vistazo y toma mejores decisiones.' },
                f4: { title: 'Historial de Ventas', desc: 'Consulta tus ventas anteriores cuando lo necesites, con toda la información a la mano.' },
                f5: { title: 'Manejo de Inventario', desc: 'Controla tus productos y existencias para saber siempre qué tienes disponible.' },
                f6: { title: 'Facturación Electrónica', desc: 'Disponible en el plan con facturación electrónica para cumplir con tus obligaciones.' }
            },
            versions: {
                title: 'Elige la versión para tu negocio',
                desc: 'miPOS se adapta al tipo de negocio que tienes',
                v1: {
                    title: 'POS Sencillo',
                    desc: 'Para tiendas, minimercados y comercios que necesitan vender rápido y llevar el control de su negocio.',
                    f1: 'Venta rápida en mostrador',
                    f2: 'Dashboard e historial de ventas',
                    f3: 'Control de inventario'
                },
                v2: {
                    title: 'POS Bares y Restaurantes',
                    desc: 'Para bares, restaurantes y cafeterías que atienden a sus clientes en mesas.',
                    f1: 'Manejo de mesas',
                    f2: 'Dashboard e historial de ventas',
                    f3: 'Control de inventario'
                }
            },
            plans: {
                title: 'Precios del software POS miPOS',
                desc: 'Elige el plan que mejor se adapta a tu negocio',
                month: '/mes',
                from: 'Desde',
                featured: 'Recomendado',
                cta: 'Me interesa',
                p1: {
                    name: 'Plan POS',
                    desc: 'Todo lo esencial para vender y controlar tu negocio.',
                    f1: 'Punto de venta web',
                    f2: 'Dashboard de ventas',
                    f3: 'Historial de ventas',
                    f4: 'Manejo de inventario'
                },
                p2: {
                    name: 'Plan POS + Facturación Electrónica',
                    desc: 'Todo el Plan POS más facturación electrónica.',
                    f1: 'Todo lo del Plan POS',
                    f2: 'Facturación electrónica',
                    extra: '+ $100.000 anuales por la implementación de la facturación electrónica'
                },
                note: 'Precios en pesos colombianos (COP).'
            },
            business: {
                title: 'Software POS para todo tipo de negocio',
                desc: 'Un sistema POS sencillo que se adapta a la forma en que vendes',
                b1: { title: 'Tiendas y minimercados', desc: 'Registra ventas rápido en el mostrador y lleva el control de tus productos e inventario.' },
                b2: { title: 'Bares', desc: 'Maneja tus mesas y lleva el registro de cada venta de la noche.' },
                b3: { title: 'Restaurantes', desc: 'Atiende por mesas y consulta en el dashboard cómo van tus ventas del día.' },
                b4: { title: 'Cafeterías y comidas rápidas', desc: 'Agiliza la atención con una caja sencilla que tu equipo aprende a usar en minutos.' },
                b5: { title: 'Panaderías y pastelerías', desc: 'Vende y controla tu inventario de productos desde cualquier dispositivo.' },
                b6: { title: 'Comercio en general', desc: 'Papelerías, misceláneas, tiendas de ropa y cualquier negocio que necesite un punto de venta.' }
            },
            faq: {
                title: 'Preguntas frecuentes sobre miPOS',
                desc: 'Resolvemos las dudas más comunes sobre nuestro software POS',
                q1: { q: '¿Qué es un software POS?', a: 'Un software POS (del inglés Point of Sale, punto de venta) es el sistema con el que un negocio registra sus ventas, cobra a sus clientes y controla su inventario. miPOS es un software POS web desarrollado por PalmiSoft en Palmira, Colombia.' },
                q2: { q: '¿Necesito instalar algún programa para usar miPOS?', a: 'No. miPOS funciona 100% web: solo necesitas un navegador y conexión a internet para usarlo desde un computador, una tablet o un celular.' },
                q3: { q: '¿Cuánto cuesta miPOS?', a: 'El Plan POS cuesta $25.000 al mes. El Plan POS + Facturación Electrónica cuesta desde $35.000 al mes, más un pago anual de $100.000 por la implementación de la facturación electrónica. Los precios están en pesos colombianos (COP).' },
                q4: { q: '¿miPOS sirve para bares y restaurantes?', a: 'Sí. miPOS tiene una versión para bares y restaurantes con manejo de mesas, además de la versión POS sencilla para tiendas y comercios.' },
                q5: { q: '¿miPOS incluye facturación electrónica?', a: 'Sí, en el Plan POS + Facturación Electrónica. El Plan POS no incluye facturación electrónica.' },
                q6: { q: '¿Puedo controlar el inventario y ver mis ventas?', a: 'Sí. miPOS incluye manejo de inventario, historial de ventas y un dashboard para ver el comportamiento de tus ventas.' },
                q7: { q: '¿Cómo empiezo a usar miPOS?', a: 'Solicita tu prueba gratuita de 15 días desde el formulario de contacto o visita mipos.com.co. Te ayudamos a configurarlo y a elegir el plan adecuado para tu negocio.' },
                q8: { q: '¿miPOS funciona en mi ciudad?', a: 'Sí. Como miPOS es 100% web, puedes usarlo en cualquier ciudad de Colombia: Palmira, Cali, Bogotá, Medellín, Barranquilla, Bucaramanga o donde esté tu negocio. PalmiSoft tiene su sede en Palmira, Valle del Cauca.' },
                q9: { q: '¿Puedo probar miPOS gratis?', a: 'Sí. Puedes solicitar una prueba gratuita de 15 días para usar miPOS en tu negocio antes de elegir un plan. Escríbenos desde el formulario de contacto y te habilitamos la prueba.' }
            },
            blogSection: {
                title: 'Aprende más sobre software POS',
                desc: 'Guías para elegir y sacar el máximo provecho al sistema POS de tu negocio'
            },
            cta: {
                title: '¿Quieres conocer miPOS?',
                desc: 'Solicita tu prueba gratuita de 15 días y empieza a vender con miPOS',
                btn: 'Solicitar información',
                visit: 'Visitar mipos.com.co'
            }
        },
        mipantalla: {
            pagetitle: 'Pantallas Publicitarias y Menú Digital en TV | miPantalla',
            crumb: 'miPantalla',
            hero: {
                title: 'Software para gestionar las pantallas publicitarias de tu negocio',
                desc: 'Con miPantalla conviertes cualquier televisor con Android TV en una pantalla publicitaria. Sube tus imágenes y videos, programa cuándo se muestran y publícalos desde la nube, sin cables ni memorias USB.',
                badge: 'Funciona con Smart TV Android y TV stick',
                how: 'Ver cómo funciona'
            },
            demo: {
                cta: 'Solicitar demostración',
                name: 'Demostración'
            },
            steps: {
                title: 'Cómo funciona miPantalla',
                desc: 'Tu pantalla publicitaria lista en 5 pasos sencillos',
                label1: 'Paso 1',
                label2: 'Paso 2',
                label3: 'Paso 3',
                label4: 'Paso 4',
                label5: 'Paso 5',
                s1: { title: 'Crea tu cuenta', desc: 'Regístrate en miPantalla y entra a tu panel de administración desde el navegador de tu computador o celular.' },
                s2: { title: 'Configura tu imagen o video', desc: 'Sube tus promociones, menús o anuncios y define cuánto tiempo se muestra cada uno.' },
                s3: { title: 'Instala la app en tu Android TV', desc: 'Instala la app miPantalla en tu Smart TV con Android TV o en un TV stick conectado al puerto HDMI de cualquier televisor.' },
                s4: { title: 'Vincula el dispositivo', desc: 'Abre la app en el televisor y escribe en tu panel el código que aparece en pantalla. Listo: el televisor queda vinculado a tu cuenta.' },
                s5: { title: 'Programa y publica', desc: 'Elige qué se muestra en cada pantalla, en qué días y horarios, y publícalo. Los cambios llegan al televisor sin que tengas que tocarlo.' }
            },
            sample: {
                title: 'Así se ve tu publicidad en pantalla',
                desc: 'Un ejemplo de lista de reproducción: tus contenidos rotan solos en el televisor',
                s1: { kicker: 'Promoción del día', text: 'en café y postres' },
                s2: { kicker: 'Menú del día', text: 'Sopa, plato fuerte y jugo natural' },
                s3: { kicker: 'Nuevo horario', big: '7 a. m. – 9 p. m.', text: 'De lunes a sábado' },
                screen: 'Pantalla Caja',
                online: 'En línea · Lunes a viernes, 7:00 a 18:00',
                p1: 'Promoción 2x1 · Imagen · 10 s',
                p2: 'Menú del día · Video · 10 s',
                p3: 'Nuevo horario · Imagen · 10 s',
                note: 'Cambia el orden, la duración o el horario desde tu panel y la pantalla se actualiza sola.'
            },
            features: {
                title: 'Funciones de miPantalla',
                desc: 'Todo lo que necesitas para manejar tus pantallas publicitarias',
                f1: { title: 'Gestión desde la nube', desc: 'Administra tus pantallas desde el navegador, estés en el negocio o fuera de él.' },
                f2: { title: 'Imágenes y videos', desc: 'Muestra promociones, menús, catálogos o videos de tu marca en tus televisores.' },
                f3: { title: 'Programación por horarios', desc: 'Define qué se muestra cada día y a qué hora: desayunos en la mañana, almuerzos al mediodía.' },
                f4: { title: 'Varias pantallas, una cuenta', desc: 'Gestiona una o varias pantallas, cada una con su propio contenido y horario.' },
                f5: { title: 'Vinculación con código', desc: 'Conecta un televisor a tu cuenta en segundos con un código, sin configuraciones técnicas.' },
                f6: { title: 'Cambios sin tocar el televisor', desc: 'Actualiza un precio o una promoción desde tu panel y publícalo en tus pantallas, sin memorias USB.' }
            },
            req: {
                title: '¿Qué necesitas para empezar?',
                desc: 'Equipos que seguramente ya tienes o consigues fácilmente',
                r1: { title: 'Un televisor con Android TV', desc: 'Un Smart TV con Android TV o Google TV. Si tu televisor no es Android, conecta un TV stick con Android al puerto HDMI.' },
                r2: { title: 'Conexión a internet', desc: 'Wifi o cable de red en el lugar donde está la pantalla, para recibir tus contenidos.' },
                r3: { title: 'Tu cuenta miPantalla', desc: 'Y tus imágenes o videos. Si no tienes contenido, te orientamos para crearlo.' }
            },
            business: {
                title: 'Pantallas publicitarias para todo tipo de negocio',
                desc: 'Donde haya un televisor y clientes mirando, miPantalla trabaja por ti',
                b1: { title: 'Restaurantes y cafeterías', desc: 'Menú digital, platos del día y combos que cambian según la hora.' },
                b2: { title: 'Tiendas y supermercados', desc: 'Ofertas, productos nuevos y promociones cerca de la caja.' },
                b3: { title: 'Farmacias y droguerías', desc: 'Campañas de temporada, servicios y productos destacados.' },
                b4: { title: 'Gimnasios', desc: 'Horarios de clases, planes y mensajes para tus usuarios.' },
                b5: { title: 'Clínicas y salas de espera', desc: 'Información útil y servicios mientras tus pacientes esperan.' },
                b6: { title: 'Centros comerciales y oficinas', desc: 'Anuncios, comunicados internos y publicidad de terceros.' }
            },
            faq: {
                title: 'Preguntas frecuentes sobre miPantalla',
                desc: 'Resolvemos las dudas más comunes sobre nuestras pantallas publicitarias',
                q1: { q: '¿Qué es miPantalla?', a: 'miPantalla es un software de señalización digital (digital signage) desarrollado por PalmiSoft en Palmira, Colombia. Te permite gestionar desde la nube el contenido que se muestra en las pantallas publicitarias de tu negocio.' },
                q2: { q: '¿Qué televisor necesito para usar miPantalla?', a: 'Un Smart TV con Android TV o Google TV. Si tu televisor no es Android, puedes conectar un TV stick con Android al puerto HDMI e instalar ahí la app miPantalla.' },
                q3: { q: '¿Qué contenido puedo mostrar en mis pantallas?', a: 'Imágenes y videos: promociones, menús, catálogos de productos, avisos para tus clientes o videos de tu marca.' },
                q4: { q: '¿Puedo manejar varias pantallas con una sola cuenta?', a: 'Sí. Desde tu panel puedes vincular varias pantallas y asignarle a cada una su propio contenido y horario.' },
                q5: { q: '¿Puedo programar qué se muestra según el día y la hora?', a: 'Sí. Defines los días y horarios en que se muestra cada contenido, por ejemplo el menú de desayunos en la mañana y el de almuerzos al mediodía.' },
                q6: { q: '¿Cómo vinculo un televisor a mi cuenta?', a: 'Abre la app miPantalla en el televisor: aparece un código de vinculación. Escríbelo en tu panel y la pantalla queda conectada a tu cuenta, sin cables ni configuraciones técnicas.' },
                q7: { q: '¿Cuánto cuesta miPantalla?', a: 'Escríbenos desde el formulario de contacto y te compartimos los planes disponibles según la cantidad de pantallas de tu negocio. También puedes solicitar una demostración sin compromiso.' },
                q8: { q: '¿miPantalla funciona en mi ciudad?', a: 'Sí. miPantalla se gestiona desde la nube, así que funciona en cualquier ciudad de Colombia donde tu pantalla tenga conexión a internet: Palmira, Cali, Bogotá, Medellín, Barranquilla o donde esté tu negocio.' }
            },
            blogSection: { title: 'Aprende más sobre pantallas publicitarias', desc: 'Guías para usar el televisor de tu negocio y vender más en el local' },
            cta: {
                title: '¿Listo para encender tu publicidad?',
                desc: 'Solicita una demostración de miPantalla y te ayudamos a configurar tu primera pantalla',
                btn: 'Solicitar información'
            }
        }
    },

    // ============================================================
    en: {
        nav: {
            home: 'Home',
            services: 'Services',
            web: 'Websites',
            android: 'Android apps',
            custom: 'Custom software',
            chatbots: 'ChatBots',
            technologies: 'Technologies',
            apps: 'Apps',
            contact: 'Contact'
        },
        hero: {
            announce: {
                tag: 'New',
                text: 'Try miPOS, our POS software, free for 15 days'
            },
            title: 'Custom Software that Drives Your Business',
            subtitle: 'We transform ideas into innovative technology solutions. Automation, web development and enterprise applications in Palmira, Colombia.',
            cta: {
                quote: 'Request a Quote',
                services: 'Explore Services'
            },
            stat: {
                projects: 'Completed Projects',
                clients: 'Satisfied Clients',
                quality: 'Quality Code'
            }
        },
        about: {
            title: 'About PalmiSoft',
            p1: 'We are a software development company based in Palmira, Colombia, specialized in creating tailored technology solutions that adapt to the specific needs of each business.',
            p2: 'With expertise in multiple programming languages and modern technologies, we help businesses automate processes, develop robust applications and optimize their operations through technology.',
            f1: 'Tailored Solutions',
            f2: 'Modern Technologies',
            f3: 'Continuous Support',
            f4: 'Timely Delivery'
        },
        services: {
            title: 'Our Services',
            desc: 'We offer comprehensive technology solutions to drive the growth of your company',
            s1: {
                title: 'Custom Software Development',
                desc: 'We create custom applications that perfectly adapt to the processes and specific needs of your business.',
                f1: 'Requirements analysis',
                f2: 'Scalable architecture',
                f3: 'Agile development',
                f4: 'Continuous maintenance',
                cta: 'Learn more'
            },
            s2: {
                title: 'Automation & RPA',
                desc: 'We automate repetitive processes to increase efficiency, reduce errors and free up valuable time for your team.',
                f1: 'Process analysis',
                f2: 'Intelligent bots',
                f3: 'System integration',
                f4: 'Monitoring and optimization'
            },
            s3: {
                title: 'Database Management',
                desc: 'Design, implementation and optimization of robust databases to ensure the integrity and availability of your information.',
                f1: 'Oracle Database',
                f2: 'PostgreSQL',
                f3: 'MySQL',
                f4: 'Query optimization'
            },
            s4: {
                title: 'Android App Development',
                desc: 'Apps for phones, tablets and Android TV: design, development, connection to your systems and publishing on Google Play.',
                f1: 'Screen design',
                f2: 'Connection to your systems',
                f3: 'Notifications and location',
                f4: 'Publishing on Google Play',
                cta: 'Learn more'
            },
            s5: {
                title: 'ChatBot Creation',
                desc: 'We improve customer service with intelligent chatbots that automate responses, reduce wait times and operate 24 hours a day.',
                f1: '24/7 customer service',
                f2: 'Automated responses',
                f3: 'Reduced operating costs',
                f4: 'Integration with your systems',
                cta: 'Learn more'
            },
            s6: {
                title: 'Monthly-Payment Websites',
                desc: 'We design, publish and maintain your business website from $99,900 COP per month.',
                f1: 'Design with your brand',
                f2: 'Hosting and SSL certificate',
                f3: 'WhatsApp contact',
                f4: 'Maintenance and support',
                cta: 'Learn more'
            }
        },
        tech: {
            title: 'Technologies We Master',
            desc: 'We work with the most modern and reliable technologies on the market',
            cat1: 'Programming Languages',
            cat2: 'Frameworks & Libraries',
            cat3: 'Databases',
            cat4: 'Tools & DevOps'
        },
        cta: {
            title: 'Ready to Transform Your Business?',
            desc: "Let's talk about your project and discover how we can help you achieve your goals",
            quote: 'Request a Quote',
            call: 'Call Now'
        },
        footer: {
            desc: 'Innovative technology solutions that drive the growth of your business.',
            services: 'Services',
            company: 'Company',
            contact: 'Contact',
            links: {
                web: 'Websites',
                s1: 'Software Development',
                s2: 'Automation & RPA',
                s3: 'Databases',
                s4: 'Android Apps',
                s5: 'ChatBots',
                pos: 'miPOS POS Software',
                screens: 'miPantalla Advertising Screens',
                about: 'About Us',
                tech: 'Technologies',
                apps: 'Apps',
                blog: 'Blog',
                contact: 'Contact',
                privacy: 'Privacy Policy'
            },
            rights: '© 2026 PalmiSoft - All rights reserved.',
            legal: {
                privacy: 'Privacy Policy',
                data: 'Data Processing'
            }
        },
        whatsapp: {
            tooltip: 'Chat with us!',
            aria: 'Contact via WhatsApp'
        },
        // Contact page
        contact: {
            page: {
                title: 'Contact Us',
                subtitle: "We're ready to help with your project"
            },
            info: {
                title: 'Contact Information',
                desc: 'Have a project in mind? Let\'s talk about how we can help you achieve your technology goals.'
            },
            location: 'Location',
            phone: 'Phone',
            email: 'Email',
            hours: {
                title: 'Business Hours',
                text: 'Monday - Friday: 8:00 AM - 6:00 PM<br>Saturdays: 9:00 AM - 1:00 PM'
            },
            follow: 'Follow Us',
            form: {
                title: 'Send Us a Message',
                desc: 'Fill out the form and we will get in touch with you as soon as possible.'
            }
        },
        form: {
            nombre: { label: 'Full name', placeholder: 'Ex: John Smith' },
            email: { label: 'Email address', placeholder: 'Ex: you@email.com' },
            telefono: { label: 'Phone', placeholder: 'Ex: +57 314 874 5722' },
            empresa: { label: 'Company / Organization', placeholder: 'Your company name (optional)' },
            asunto: {
                label: 'Subject',
                default: 'Select a subject',
                opt1: 'Quote request',
                opt2: 'Software development',
                opt3: 'Automation / RPA',
                opt4: 'Technical support',
                opt5: 'General inquiry',
                opt6: 'Other',
                opt7: 'App information',
                opt8: 'Websites',
                opt9: 'Android apps',
                opt10: 'ChatBots'
            },
            interest: {
                label: 'App of interest:',
                message: "Hi, I'm interested in the {app} app{plan}. I'd like to receive more information."
            },
            serviceInterest: {
                label: 'Service of interest:',
                message: 'Hi, I\'m interested in your {servicio} service{plan}. I\'d like to receive more information.',
                web: 'website',
                android: 'Android app development',
                medida: 'custom application',
                chatbots: 'chatbot'
            },
            mensaje: { label: 'Message', placeholder: 'Tell us about your project or need...' },
            privacy: {
                text: 'I have read and accept the <a href="privacidad.html" target="_blank">Privacy Policy and Data Processing</a> <span class="required">*</span>'
            },
            captcha: {
                label: 'Security verification',
                placeholder: 'Your answer',
                question: 'How much is',
                refreshTitle: 'New question',
                refreshAria: 'Generate new question'
            },
            submit: 'Send message',
            sending: 'Sending...'
        },
        success: {
            title: 'Message Sent Successfully!',
            text: 'Thank you for contacting us. We have received your message and will get back to you as soon as possible.',
            another: 'Send Another Message'
        },
        map: {
            title: 'Our Location'
        },
        errors: {
            nombre: {
                submit: 'Please enter your full name (minimum 3 characters)',
                validate: 'Minimum 3 characters'
            },
            email: {
                submit: 'Please enter a valid email address',
                validate: 'Invalid email address'
            },
            telefono: {
                submit: 'Please enter a valid phone number',
                validate: 'Invalid phone number'
            },
            asunto: {
                submit: 'Please select a subject',
                validate: 'Select a subject'
            },
            mensaje: {
                submit: 'Please enter a message (minimum 10 characters)',
                validate: 'Minimum 10 characters'
            },
            privacidad: {
                submit: 'You must accept the privacy policy to continue',
                validate: 'You must accept the policy'
            },
            captcha: {
                empty: 'Please answer the verification question',
                wrong: 'Wrong answer. Please try again'
            },
            sendFail: 'There was an error sending the message. Please try again or contact us directly via <strong>WhatsApp</strong>.'
        },
        // Privacy page
        privacy: {
            title: 'Privacy Policy and Personal Data Processing',
            subtitle: 'Last updated: January 2026',
            disclaimer: '<i class="fas fa-info-circle"></i> <strong>Note:</strong> The legally binding version of this policy is in Spanish, as it is governed by Colombian law (Ley 1581 de 2012). This English translation is provided for informational purposes only.',
            s1: {
                title: 'IDENTIFICATION OF THE DATA CONTROLLER',
                body: `<ul class="info-list">
                            <li><strong>Company name:</strong> PalmiSoft</li>
                            <li><strong>Registered address:</strong> Palmira, Valle del Cauca – Colombia</li>
                            <li><strong>Address:</strong> Palmira, Valle del Cauca</li>
                            <li><strong>Email:</strong> <a href="mailto:contacto@palmisoft.com.co">contacto@palmisoft.com.co</a></li>
                        </ul>
                        <p>Hereinafter referred to as <strong>PALMISOFT</strong>, acting as the Data Controller.</p>`
            },
            s2: {
                title: 'LEGAL FRAMEWORK',
                body: `<p>This Privacy and Personal Data Processing Policy is governed by:</p>
                        <ul>
                            <li>Article 15 of the Political Constitution of Colombia</li>
                            <li>Law 1581 of 2012</li>
                            <li>Decree 1377 of 2013</li>
                            <li>Decree 1074 of 2015</li>
                            <li>Any other regulations that may modify, add to or replace them</li>
                        </ul>`
            },
            s3: {
                title: 'DEFINITIONS',
                body: `<dl class="definition-list">
                            <dt>Personal Data:</dt>
                            <dd>Any information linked to or that can be associated with a specific or identifiable natural person.</dd>
                            <dt>Data Subject:</dt>
                            <dd>The natural person whose personal data is being processed.</dd>
                            <dt>Processing:</dt>
                            <dd>Any operation performed on personal data, such as collection, storage, use, circulation or deletion.</dd>
                            <dt>Data Controller:</dt>
                            <dd>The natural or legal person who decides on the database and the processing of the data.</dd>
                        </dl>`
            },
            s4: {
                title: 'PERSONAL DATA SUBJECT TO PROCESSING',
                body: `<p>PALMISOFT collects and processes only non-sensitive personal data, such as:</p>
                        <ul>
                            <li>Full name</li>
                            <li>Type and number of identification document</li>
                            <li>Physical address</li>
                            <li>Phone number</li>
                            <li>Email address</li>
                            <li>Information provided through contact forms, service requests or digital communications</li>
                        </ul>
                        <p class="highlight-text">
                            <i class="fas fa-info-circle"></i>
                            PALMISOFT does not collect sensitive data or data from minors.
                        </p>`
            },
            s5: {
                title: 'PURPOSE OF DATA PROCESSING',
                body: `<p>The personal data collected will be processed for the following purposes:</p>
                        <ul>
                            <li>Handling requests, inquiries, petitions or quotes made by users</li>
                            <li>Providing software development, automation and technology services offered by PalmiSoft</li>
                            <li>Maintaining communication with clients, suppliers and users</li>
                            <li>Sending commercial, technical or informational content related to our services</li>
                            <li>Fulfilling legal, contractual and administrative obligations</li>
                            <li>Managing the commercial relationship and improving service quality</li>
                        </ul>`
            },
            s6: {
                title: 'AUTHORIZATION OF THE DATA SUBJECT',
                body: `<p>The collection and processing of personal data is carried out with the prior free, express and informed authorization of the data subject, which is obtained through physical or electronic forms, digital messages or through the use of the PalmiSoft website.</p>
                        <p>The data subject confirms that the information provided is truthful and up to date.</p>`
            },
            s7: {
                title: 'RIGHTS OF THE DATA SUBJECT',
                body: `<p>In accordance with the law, the data subject has the right to:</p>
                        <ul class="rights-list">
                            <li><i class="fas fa-check"></i> Know, update and rectify their personal data</li>
                            <li><i class="fas fa-check"></i> Request proof of the authorization granted</li>
                            <li><i class="fas fa-check"></i> Be informed about how their data is used</li>
                            <li><i class="fas fa-check"></i> File complaints with the Superintendencia de Industria y Comercio</li>
                            <li><i class="fas fa-check"></i> Revoke authorization and/or request deletion of data when there is no legal or contractual obligation</li>
                            <li><i class="fas fa-check"></i> Access their personal data free of charge</li>
                        </ul>`
            },
            s8: {
                title: 'PROCEDURE TO EXERCISE RIGHTS',
                body: `<p>The data subject may exercise their rights by sending a request to the following email address:</p>
                        <div class="contact-box">
                            <i class="fas fa-envelope"></i>
                            <a href="mailto:contacto@palmisoft.com.co">contacto@palmisoft.com.co</a>
                        </div>
                        <p>The request must include:</p>
                        <ul>
                            <li>Full name of the data subject</li>
                            <li>Identity document</li>
                            <li>Clear description of the request</li>
                            <li>Contact information</li>
                        </ul>
                        <p><strong>Response time frames:</strong></p>
                        <ul>
                            <li><strong>Inquiries:</strong> up to ten (10) business days</li>
                            <li><strong>Claims:</strong> up to fifteen (15) business days</li>
                        </ul>`
            },
            s9: {
                title: 'INFORMATION SECURITY MEASURES',
                body: `<p>PalmiSoft adopts reasonable technical, administrative and human measures to protect personal data against loss, unauthorized access, misuse, alteration or disclosure.</p>`
            },
            s10: {
                title: 'TRANSFER AND TRANSMISSION OF PERSONAL DATA',
                body: `<p>Personal data will not be sold, transferred or shared with third parties, except when:</p>
                        <ul>
                            <li>Required by a competent authority</li>
                            <li>Necessary for the fulfillment of a legal or contractual obligation</li>
                            <li>Explicit authorization from the data subject exists</li>
                        </ul>`
            },
            s11: {
                title: 'DURATION OF PROCESSING',
                body: `<p>This policy takes effect from the date of its publication on the website.</p>
                        <p>Personal data will be processed for as long as necessary to fulfill the purposes described or while a legal or contractual relationship exists.</p>`
            },
            s12: {
                title: 'MODIFICATIONS TO THE POLICY',
                body: `<p>PalmiSoft reserves the right to modify this Privacy and Personal Data Processing Policy at any time.</p>
                        <p>Any changes will be published promptly on the website.</p>`
            },
            contactSection: {
                title: 'Have questions about this policy?',
                desc: 'If you have questions about our Privacy Policy or wish to exercise your rights, contact us:',
                emailBtn: 'Send email',
                formBtn: 'Contact form'
            },
            back: 'Back to Home'
        },
        webs: {
            page: {
                title: 'Monthly-Payment Websites in Colombia | PalmiSoft',
                crumb: 'Websites'
            },
            hero: {
                title: 'Monthly-payment websites for your business',
                desc: 'We design your website, publish it and keep it running for a monthly fee in Colombian pesos. You take care of your business and we take care of the technical side.',
                cta: 'Request a quote',
                whatsapp: 'Message us on WhatsApp'
            },
            inc: {
                title: 'What your website includes',
                desc: 'Everything your customers need to find you and write to you',
                i1: {
                    title: 'Design with your brand',
                    desc: 'We use your logo, colors and photos so the site is recognizably yours.'
                },
                i2: {
                    title: 'Looks right on phones',
                    desc: 'We adapt every section to phones, tablets and computers.'
                },
                i3: {
                    title: 'WhatsApp contact',
                    desc: 'A button opens a chat with you, and a form sends requests to your email.'
                },
                i4: {
                    title: 'Hosting and SSL certificate',
                    desc: 'Your site is published over a secure connection (https), with no separate server to hire.'
                },
                i5: {
                    title: 'Ready for Google',
                    desc: 'We set up titles, descriptions and a sitemap so search engines can read it.'
                },
                i6: {
                    title: 'Maintenance and support',
                    desc: 'We look after the technical side and make the content changes included in your plan.'
                }
            },
            plans: {
                title: 'Website plans and pricing',
                desc: 'Choose the plan that best fits your business',
                featured: 'Recommended',
                month: '/month',
                cta: 'I\'m interested',
                note: 'Monthly prices in Colombian pesos (COP). Ad spend is paid separately, directly to Google.',
                quote: 'Custom quote',
                quoteCta: 'Get a quote for my store',
                p1: {
                    name: 'Esencial Plan',
                    desc: 'To get online and receive messages.',
                    f1: '1-page website',
                    f2: 'Mobile-friendly design',
                    f3: 'Blog',
                    f4: 'Basic SEO',
                    f5: 'Your business profile on Google',
                    f6: 'Hosting and SSL certificate',
                    f7: 'Email and WhatsApp support'
                },
                p2: {
                    name: 'Pro Plan',
                    desc: 'To explain your services and improve in search engines.',
                    f1: 'Everything in the Esencial Plan',
                    f2: 'Up to 5 pages',
                    f3: 'Optimization of your Google profile',
                    f4: 'Monthly SEO report',
                    f5: '1 design revision per month'
                },
                p3: {
                    name: 'Business Plan',
                    desc: 'To attract customers with SEO and ads.',
                    f1: 'Everything in the Pro Plan',
                    f2: 'Up to 10 pages',
                    f3: 'SEO content for your blog',
                    f4: 'Full SEO and ongoing optimization',
                    f5: 'Google Ads management',
                    f6: 'Unlimited design revisions',
                    f7: 'Priority support by WhatsApp and phone'
                },
                p4: {
                    name: 'Negocio Plan',
                    desc: 'To sell and get paid online.',
                    f1: 'Online store with shopping cart',
                    f2: 'Product catalog',
                    f3: 'Payment gateway integration',
                    f4: 'Orders with a notice to your email',
                    f5: 'Hosting and SSL certificate'
                }
            },
            steps: {
                title: 'How we work',
                desc: 'From the first conversation to your published site',
                s1: {
                    title: 'You tell us about your business',
                    desc: 'We define what you offer, to whom, and what a customer should do on arrival.'
                },
                s2: {
                    title: 'We design the proposal',
                    desc: 'We show you how the site will look and adjust text and images with you.'
                },
                s3: {
                    title: 'We publish',
                    desc: 'We connect your domain, test on phone and computer, and put it online.'
                },
                s4: {
                    title: 'We keep it up to date',
                    desc: 'We stay in charge of keeping it running and of the changes included in your plan.'
                }
            },
            faq: {
                title: 'Frequently asked questions',
                q1: {
                    q: 'How does the monthly payment work?',
                    a: 'You pay a fixed fee each month for your website service: hosting, SSL certificate, maintenance and support. The terms are put in writing before we start.'
                },
                q6: {
                    q: 'How much does a monthly-payment website cost?',
                    a: 'The Esencial Plan costs $99,900 per month, the Pro Plan $199,900 and the Business Plan $349,900, in Colombian pesos. Online stores are quoted based on your products and the payment method you need.'
                },
                q2: {
                    q: 'Can I use a domain I already own?',
                    a: 'Yes. We connect your current domain, whether .com, .co or .com.co. If you do not have one yet, we help you choose and register it.'
                },
                q3: {
                    q: 'I already have a website. Can you redesign it?',
                    a: 'Yes. We review what you have, keep the content that works and propose a new version.'
                },
                q4: {
                    q: 'What do I need to get started?',
                    a: 'Your logo, some photos and a list of what you sell. If something is missing, we work it out with you during the design.'
                },
                q5: {
                    q: 'Can I add a chatbot to my website?',
                    a: 'Yes. The chatbot is quoted as an additional service and can answer on your website and on WhatsApp.'
                },
                q7: {
                    q: 'Do you serve businesses in Palmira, Cali and other cities?',
                    a: 'Yes. We are based in Palmira, Valle del Cauca, and serve businesses in Cali and any other city in Colombia online.'
                }
            },
            cta: {
                title: 'Tell us about your business',
                desc: 'We will help you choose the plan that suits you',
                btn: 'Request a quote'
            }
        },
        androidApps: {
            page: {
                title: 'Android App Development in Colombia | PalmiSoft',
                crumb: 'Android apps'
            },
            hero: {
                title: 'Android app development for your business',
                desc: 'We create the app your customers or your team carry on their phones: we design it, develop it, connect it to your systems and help you publish it on Google Play.',
                cta: 'Get a quote for my app',
                whatsapp: 'Message us on WhatsApp'
            },
            inc: {
                title: 'Apps we can create',
                desc: 'We start from a specific task your app must solve',
                i1: {
                    title: 'Orders and deliveries',
                    desc: 'Your customers browse the catalog, order and follow their order status.'
                },
                i2: {
                    title: 'Appointments and bookings',
                    desc: 'A schedule available on the phone, with reminders for your customers.'
                },
                i3: {
                    title: 'Field work',
                    desc: 'Your team records visits, photos and location, even without a signal.'
                },
                i4: {
                    title: 'Sales and inventory',
                    desc: 'Check stock and record sales with data from your own system.'
                },
                i5: {
                    title: 'Customer loyalty',
                    desc: 'Points, promotions and notifications to bring your customers back.'
                },
                i6: {
                    title: 'TVs and tablets',
                    desc: 'Apps for other Android devices, such as service tablets and Android TV.'
                }
            },
            steps: {
                title: 'How we develop your app',
                desc: 'You see progress on your phone before final delivery',
                s1: {
                    title: 'We define the scope',
                    desc: 'We agree on what the first version will do and what can wait.'
                },
                s2: {
                    title: 'We design the screens',
                    desc: 'You review the whole flow before we start coding.'
                },
                s3: {
                    title: 'We develop and test',
                    desc: 'You install test versions on your phone and tell us what to adjust.'
                },
                s4: {
                    title: 'We publish on Google Play',
                    desc: 'We prepare the listing, the images and the store requirements.'
                }
            },
            faq: {
                title: 'Frequently asked questions',
                q1: {
                    q: 'How much does it cost to develop an Android app?',
                    a: 'It depends on the screens, the users and the systems it connects to. We first define the scope with you and then give you a quote in Colombian pesos.'
                },
                q2: {
                    q: 'What do I need to publish it on Google Play?',
                    a: 'A Google Play developer account, which has a one-time registration fee charged by Google, and a privacy policy. We guide you to create the account in your company’s name.'
                },
                q3: {
                    q: 'Can the app connect to my current system?',
                    a: 'Yes, if your system allows data exchange. We check this when defining the scope and, if needed, we develop the connection service.'
                },
                q4: {
                    q: 'An app or a website?',
                    a: 'If you want to be found and contacted, start with a website. An app makes sense when the same people use it often, or when you need the camera, location, notifications or offline work.'
                },
                q5: {
                    q: 'Do you serve businesses in Palmira, Cali and other cities?',
                    a: 'Yes. We are based in Palmira, Valle del Cauca, and serve businesses in Cali and any other city in Colombia online.'
                }
            },
            cta: {
                title: 'What should your app solve?',
                desc: 'Describe the task and we will tell you how we would approach it',
                btn: 'Get a quote for my app'
            }
        },
        customSoft: {
            page: {
                title: 'Custom Apps and Software in Colombia | PalmiSoft',
                crumb: 'Custom applications'
            },
            hero: {
                title: 'Custom software and applications for your business',
                desc: 'When a generic program forces you to keep separate spreadsheets, we develop a web system that follows your processes, your rules and your reports.',
                cta: 'Tell us your project',
                whatsapp: 'Message us on WhatsApp'
            },
            inc: {
                title: 'Systems we develop',
                desc: 'Some starting points, which we adjust to the way you work',
                i1: {
                    title: 'Customer management',
                    desc: 'Contacts, quotes and sales follow-up in one place.'
                },
                i2: {
                    title: 'Inventory and orders',
                    desc: 'Incoming, outgoing and current stock by warehouse or branch.'
                },
                i3: {
                    title: 'Service orders',
                    desc: 'Job assignment, statuses and evidence of the work done.'
                },
                i4: {
                    title: 'Customer portals',
                    desc: 'Your customers check documents, payments or requests on their own.'
                },
                i5: {
                    title: 'Reports and dashboards',
                    desc: 'Your business indicators, with data taken from your operation.'
                },
                i6: {
                    title: 'System integration',
                    desc: 'We connect programs that today force you to enter information twice.'
                }
            },
            steps: {
                title: 'How we work',
                desc: 'We deliver in stages so you can start using the most important parts first',
                s1: {
                    title: 'We learn your process',
                    desc: 'We look at how you work today and where time or information is lost.'
                },
                s2: {
                    title: 'We propose and quote',
                    desc: 'You receive the scope in stages, with the price of each one.'
                },
                s3: {
                    title: 'We develop in deliveries',
                    desc: 'You try each delivery with real data and we correct as we go.'
                },
                s4: {
                    title: 'We train and support',
                    desc: 'We support your team at launch and through later improvements.'
                }
            },
            faq: {
                title: 'Frequently asked questions',
                q1: {
                    q: 'When does custom software make sense?',
                    a: 'When your process differs from what off-the-shelf programs offer, or when you pay for several and none of them talk to each other. If an existing solution works for you, we will tell you that too.'
                },
                q2: {
                    q: 'How much does it cost?',
                    a: 'It depends on the number of processes, users and integrations. We split it into stages and quote each one in Colombian pesos.'
                },
                q3: {
                    q: 'Can I bring over the information I have in Excel?',
                    a: 'Yes. We review your files, organize them and load them into the new system.'
                },
                q4: {
                    q: 'Does it work on phones?',
                    a: 'Yes. The web systems we develop run in the browser on a computer, tablet or phone. If you need an installed app, we also develop it for Android.'
                },
                q5: {
                    q: 'Do you serve businesses in Palmira, Cali and other cities?',
                    a: 'Yes. We are based in Palmira, Valle del Cauca, and serve businesses in Cali and any other city in Colombia online.'
                }
            },
            cta: {
                title: 'Tell us which process you want to improve',
                desc: 'We review it with you and suggest where to start',
                btn: 'Tell us your project'
            }
        },
        chatbots: {
            page: {
                title: 'ChatBots for Business',
                subtitle: 'Automate customer service and scale your business with intelligent, custom chatbots',
                crumb: 'ChatBots'
            },
            queEs: {
                title: 'What is a ChatBot?',
                p1: 'A chatbot is a computer program that simulates human conversations through artificial intelligence and configurable business rules. Integrated into your website, app or messaging channels, it acts as a virtual assistant available at all times.',
                p2: 'It answers inquiries, guides your customers through their processes, collects information and automates repetitive tasks — all without human intervention and with the consistency and speed your business needs.'
            },
            benefits: {
                title: 'Benefits for Your Business',
                desc: 'Discover how a chatbot transforms your business operations',
                b1: { title: '24/7 Availability', desc: 'Your business never closes. Serve customers any day, at any time, without additional staffing costs.' },
                b2: { title: 'Cost Reduction', desc: 'Automate up to 80% of frequent inquiries and free your team for higher-value tasks.' },
                b3: { title: 'Instant Responses', desc: 'Eliminate wait times. Your customers get immediate answers, improving their experience.' },
                b4: { title: 'Scalability', desc: 'Handle hundreds of simultaneous conversations without expanding your support team.' },
                b5: { title: 'Full Personalization', desc: "Chatbots trained with your company's specific language, tone and processes." },
                b6: { title: 'Multi-channel', desc: 'Deploy your chatbot on website, WhatsApp, Telegram and other channels where your customers are.' }
            },
            service: {
                title: 'Our Custom ChatBot Service',
                p1: "At PalmiSoft we design and develop custom chatbots, trained with your business's specific information. We analyze your processes, identify the highest-demand touchpoints and build a virtual assistant that truly works for you.",
                p2: 'We specialize in chatbots for Colombian businesses, with full Spanish support, integration with your existing systems and ongoing support after delivery.',
                f1: 'Process analysis and conversational flow design',
                f2: "Training with your company's data and content",
                f3: 'Integration with existing CRM, ERP and databases',
                f4: 'Admin panel to update responses',
                f5: 'Technical support and continuous maintenance',
                f6: 'Usage and efficiency reports and metrics'
            },
            useCases: {
                title: 'What Type of Businesses?',
                desc: 'Our chatbots adapt to any business sector',
                u1: { title: 'Commerce & Retail', desc: 'Product inquiries, order status, after-sales support and purchase process automation.' },
                u2: { title: 'Professional Services', desc: 'Appointment scheduling, automatic quotes, FAQs and prospect qualification.' },
                u3: { title: 'Technical Support', desc: 'Automated help desk, initial problem diagnosis and intelligent escalation to your team.' },
                u4: { title: 'Education Sector', desc: 'Student guidance, program information, enrollment processes and administrative support.' }
            },
            faq: {
                title: 'Frequently asked questions about chatbots',
                q1: { q: 'How much does a WhatsApp chatbot cost?', a: 'It depends on the conversations it must handle and the systems it connects to. We quote the development in Colombian pesos. Separately, WhatsApp charges for messages on its platform by type and country.' },
                q2: { q: 'Can it hand the conversation over to a person?', a: 'Yes. We define with you when the chatbot should pass the conversation to someone on your team.' },
                q3: { q: 'Does it work on my website and on WhatsApp?', a: 'Yes. It can serve customers on your website, WhatsApp, Telegram and other channels.' },
                q4: { q: 'What do I need to get started?', a: 'The questions your customers ask most, their answers and the WhatsApp number you will use. With that we define the first version.' },
                q5: { q: 'Do you serve businesses in Palmira, Cali and other cities?', a: 'Yes. We are based in Palmira, Valle del Cauca, and serve businesses in Cali and any other city in Colombia online.' }
            },
            cta: {
                title: 'Ready to Automate Your Customer Service?',
                desc: "Let's talk about how a custom chatbot can transform your customers' experience and improve your business efficiency",
                btn: 'Request a Quote'
            }
        },
        blog: {
            page: {
                title: 'Blog',
                subtitle: 'Guides on websites, apps, chatbots, custom software and POS systems for your business',
                crumb: 'Blog',
                pagetitle: 'Blog | Websites, apps, chatbots and POS systems - PalmiSoft'
            },
            readMore: 'Read article',
            minRead: 'min read',
            toc: 'Contents',
            related: 'Related articles',
            langNote: 'This article is available in Spanish only.',
            section: { title: 'Guides to help you decide', desc: 'Prices, comparisons and questions worth asking before you hire', all: 'See all articles' },
            ctas: {
                screen: { title: 'Want to advertise on the TV in your business?', desc: 'With miPantalla you upload images and videos, schedule them and publish from the cloud.', btn: 'Discover miPantalla' },
                web: { title: 'Need a website for your business?', desc: 'Monthly plans from $99.900 COP, including design, hosting, SSL certificate and support.', btn: 'See plans' },
                app: { title: 'Have an idea for an app?', desc: 'Tell us what task it should solve. We define the scope with you and quote it in Colombian pesos.', btn: 'See the service' },
                custom: { title: 'Does a process in your company need order?', desc: 'We review it with you and suggest where to start, in stages.', btn: 'See the service' },
                bot: { title: 'Want a chatbot for your WhatsApp?', desc: 'We define with you which questions to automate first and when a person should answer.', btn: 'See the service' },
                all: { title: 'Not sure where to start?', desc: 'Tell us what your business needs and we\'ll tell you which solution fits.', btn: 'See services' }
            },
            cta: {
                title: 'Looking for simple POS software for your business?',
                desc: 'miPOS is a 100% web point of sale with inventory, sales dashboard and table management. Plans from $25.000 per month.',
                btn: 'Discover miPOS',
                contact: 'Request information'
            }
        },
        apps: {
            page: {
                title: 'Our Apps',
                subtitle: 'Ready-to-use solutions built by PalmiSoft to power your business',
                crumb: 'Apps',
                pagetitle: 'Business Apps | miPOS and miPantalla - PalmiSoft'
            },
            section: {
                title: 'Our Apps',
                desc: 'Apps built by PalmiSoft, ready for your business to start using today',
                all: 'See all apps'
            },
            card: {
                details: 'See details',
                visit: 'Visit website',
                from: 'From',
                month: '/month'
            },
            custom: {
                title: 'Need a Custom App?',
                desc: "If none of our apps fits your business, we'll build an exclusive solution for you",
                btn: "Let's talk about your project"
            },
            mipos: {
                category: 'POS software · Web point of sale',
                desc: 'A simple yet complete web point of sale: sales dashboard, history, inventory and a bar & restaurant version with table management.',
                t1: 'Sales',
                t2: 'Inventory',
                t3: 'Tables',
                t4: 'E-invoicing',
                trial: '15-day free trial',
                trialCta: 'Request'
            },
            mipantalla: {
                category: 'Advertising screens · Digital signage',
                desc: 'Manage the ads on your TVs from the cloud: upload images or videos, pair your Android TV or TV stick, schedule and publish.',
                t1: 'Images & videos',
                t2: 'Android TV',
                t3: 'Scheduling',
                t4: 'Multiple screens',
                price: 'Plans that fit you',
                demo: 'No-commitment demo'
            }
        },
        mipos: {
            pagetitle: 'Web POS Software in Colombia | miPOS - PalmiSoft',
            crumb: 'miPOS',
            hero: {
                title: '100% web point of sale (POS) software for your business',
                desc: 'miPOS is a simple yet complete cloud POS system for shops, bars and restaurants in Colombia. Sell, track your inventory and check your sales from the browser, with nothing to install.',
                plans: 'See plans',
                visit: 'Go to mipos.com.co'
            },
            trial: {
                badge: 'Try miPOS free for 15 days',
                cta: 'Request free trial',
                name: '15-day free trial',
                title: 'Try It Free for 15 Days',
                desc: 'Before choosing your plan, use miPOS in your business for 15 days at no cost. Request your trial and we will help you get started.'
            },
            features: {
                title: 'miPOS POS Software Features',
                desc: 'Simple tools to sell, manage and grow',
                f1: { title: 'Easy to Use', desc: 'A clean, simple interface: your team learns it in minutes, with no complicated training.' },
                f2: { title: '100% Web', desc: 'Works in the browser on a computer, tablet or phone. Nothing to install or update.' },
                f3: { title: 'Sales Dashboard', desc: 'See how your sales are performing at a glance and make better decisions.' },
                f4: { title: 'Sales History', desc: 'Look up past sales whenever you need, with all the information at hand.' },
                f5: { title: 'Inventory Management', desc: 'Keep track of your products and stock so you always know what is available.' },
                f6: { title: 'Electronic Invoicing', desc: 'Available in the e-invoicing plan to help you meet your obligations.' }
            },
            versions: {
                title: 'Choose the Version for Your Business',
                desc: 'miPOS adapts to the kind of business you run',
                v1: {
                    title: 'Simple POS',
                    desc: 'For shops, convenience stores and retailers that need to sell fast and keep their business under control.',
                    f1: 'Fast counter sales',
                    f2: 'Sales dashboard and history',
                    f3: 'Inventory control'
                },
                v2: {
                    title: 'Bar & Restaurant POS',
                    desc: 'For bars, restaurants and cafés that serve their customers at tables.',
                    f1: 'Table management',
                    f2: 'Sales dashboard and history',
                    f3: 'Inventory control'
                }
            },
            plans: {
                title: 'miPOS POS Software Pricing',
                desc: 'Choose the plan that best fits your business',
                month: '/month',
                from: 'From',
                featured: 'Recommended',
                cta: "I'm interested",
                p1: {
                    name: 'POS Plan',
                    desc: 'Everything you need to sell and manage your business.',
                    f1: 'Web point of sale',
                    f2: 'Sales dashboard',
                    f3: 'Sales history',
                    f4: 'Inventory management'
                },
                p2: {
                    name: 'POS + E-Invoicing Plan',
                    desc: 'The full POS Plan plus electronic invoicing.',
                    f1: 'Everything in the POS Plan',
                    f2: 'Electronic invoicing',
                    extra: '+ $100.000 per year for e-invoicing setup'
                },
                note: 'Prices in Colombian pesos (COP).'
            },
            business: {
                title: 'POS Software for Every Kind of Business',
                desc: 'A simple POS system that adapts to the way you sell',
                b1: { title: 'Shops & Convenience Stores', desc: 'Ring up sales fast at the counter and keep track of your products and inventory.' },
                b2: { title: 'Bars', desc: 'Manage your tables and keep a record of every sale of the night.' },
                b3: { title: 'Restaurants', desc: 'Serve by table and check the dashboard to see how the day\'s sales are going.' },
                b4: { title: 'Cafés & Fast Food', desc: 'Speed up service with a simple checkout your team learns in minutes.' },
                b5: { title: 'Bakeries & Pastry Shops', desc: 'Sell and track your product inventory from any device.' },
                b6: { title: 'Retail in General', desc: 'Stationery stores, variety stores, clothing stores and any business that needs a point of sale.' }
            },
            faq: {
                title: 'miPOS Frequently Asked Questions',
                desc: 'Answers to the most common questions about our POS software',
                q1: { q: 'What is POS software?', a: 'POS (Point of Sale) software is the system a business uses to record sales, charge customers and control inventory. miPOS is a web-based POS developed by PalmiSoft in Palmira, Colombia.' },
                q2: { q: 'Do I need to install anything to use miPOS?', a: 'No. miPOS is 100% web-based: all you need is a browser and an internet connection to use it on a computer, tablet or phone.' },
                q3: { q: 'How much does miPOS cost?', a: 'The POS Plan costs $25.000 per month. The POS + E-Invoicing Plan starts at $35.000 per month, plus a yearly payment of $100.000 for the e-invoicing setup. Prices are in Colombian pesos (COP).' },
                q4: { q: 'Does miPOS work for bars and restaurants?', a: 'Yes. miPOS has a bar & restaurant version with table management, as well as the simple POS version for shops and retailers.' },
                q5: { q: 'Does miPOS include electronic invoicing?', a: 'Yes, in the POS + E-Invoicing Plan. The POS Plan does not include electronic invoicing.' },
                q6: { q: 'Can I track inventory and see my sales?', a: 'Yes. miPOS includes inventory management, sales history and a dashboard to see how your sales are performing.' },
                q7: { q: 'How do I get started with miPOS?', a: 'Request your 15-day free trial through the contact form or visit mipos.com.co. We will help you set it up and choose the right plan for your business.' },
                q8: { q: 'Does miPOS work in my city?', a: 'Yes. Since miPOS is 100% web-based, you can use it in any city in Colombia: Palmira, Cali, Bogotá, Medellín, Barranquilla, Bucaramanga or wherever your business is. PalmiSoft is based in Palmira, Valle del Cauca.' },
                q9: { q: 'Can I try miPOS for free?', a: 'Yes. You can request a 15-day free trial to use miPOS in your business before choosing a plan. Write to us through the contact form and we will set up your trial.' }
            },
            blogSection: {
                title: 'Learn More About POS Software',
                desc: 'Guides to choose and get the most out of your business POS system'
            },
            cta: {
                title: 'Want to Get to Know miPOS?',
                desc: 'Request your 15-day free trial and start selling with miPOS',
                btn: 'Request information',
                visit: 'Visit mipos.com.co'
            }
        },
        mipantalla: {
            pagetitle: 'Advertising Screens and Digital Menus on TV | miPantalla',
            crumb: 'miPantalla',
            hero: {
                title: "Software to manage your business's advertising screens",
                desc: 'miPantalla turns any Android TV into an advertising screen. Upload your images and videos, schedule when they play and publish them from the cloud, with no cables or USB drives.',
                badge: 'Works with Android Smart TVs and TV sticks',
                how: 'See how it works'
            },
            demo: {
                cta: 'Request a demo',
                name: 'Demo'
            },
            steps: {
                title: 'How miPantalla Works',
                desc: 'Your advertising screen ready in 5 simple steps',
                label1: 'Step 1',
                label2: 'Step 2',
                label3: 'Step 3',
                label4: 'Step 4',
                label5: 'Step 5',
                s1: { title: 'Create your account', desc: 'Sign up for miPantalla and open your admin panel from the browser on your computer or phone.' },
                s2: { title: 'Set up your image or video', desc: 'Upload your promotions, menus or ads and choose how long each one is shown.' },
                s3: { title: 'Install the app on your Android TV', desc: 'Install the miPantalla app on your Android TV Smart TV or on a TV stick plugged into the HDMI port of any TV.' },
                s4: { title: 'Pair the device', desc: 'Open the app on the TV and type the code it shows into your panel. Done: the TV is paired with your account.' },
                s5: { title: 'Schedule and publish', desc: 'Choose what plays on each screen, on which days and at what times, and publish it. Changes reach the TV without you touching it.' }
            },
            sample: {
                title: 'This Is How Your Ads Look on Screen',
                desc: 'A sample playlist: your content rotates on the TV by itself',
                s1: { kicker: 'Deal of the day', text: 'on coffee and desserts' },
                s2: { kicker: 'Lunch special', text: 'Soup, main course and fresh juice' },
                s3: { kicker: 'New hours', big: '7 a.m. – 9 p.m.', text: 'Monday to Saturday' },
                screen: 'Checkout screen',
                online: 'Online · Monday to Friday, 7:00 to 18:00',
                p1: '2-for-1 deal · Image · 10 s',
                p2: 'Lunch special · Video · 10 s',
                p3: 'New hours · Image · 10 s',
                note: 'Change the order, duration or schedule from your panel and the screen updates by itself.'
            },
            features: {
                title: 'miPantalla Features',
                desc: 'Everything you need to run your advertising screens',
                f1: { title: 'Cloud management', desc: 'Manage your screens from the browser, whether you are at the business or away.' },
                f2: { title: 'Images and videos', desc: 'Show promotions, menus, catalogs or brand videos on your TVs.' },
                f3: { title: 'Time-based scheduling', desc: 'Choose what plays each day and at what time: breakfast in the morning, lunch at noon.' },
                f4: { title: 'Many screens, one account', desc: 'Manage one or several screens, each with its own content and schedule.' },
                f5: { title: 'Pairing by code', desc: 'Connect a TV to your account in seconds with a code, no technical setup needed.' },
                f6: { title: 'Updates without touching the TV', desc: 'Update a price or a promotion from your panel and publish it to your screens, no USB drives.' }
            },
            req: {
                title: 'What Do You Need to Get Started?',
                desc: 'Equipment you probably already have or can easily get',
                r1: { title: 'A TV with Android TV', desc: 'A Smart TV with Android TV or Google TV. If your TV is not Android, plug an Android TV stick into its HDMI port.' },
                r2: { title: 'Internet connection', desc: 'Wi-Fi or a network cable where the screen is, to receive your content.' },
                r3: { title: 'Your miPantalla account', desc: "Plus your images or videos. If you don't have content yet, we'll guide you in creating it." }
            },
            business: {
                title: 'Advertising Screens for Every Kind of Business',
                desc: 'Wherever there is a TV and customers watching, miPantalla works for you',
                b1: { title: 'Restaurants and cafés', desc: 'Digital menu, daily specials and combos that change with the time of day.' },
                b2: { title: 'Stores and supermarkets', desc: 'Deals, new products and promotions near the checkout.' },
                b3: { title: 'Pharmacies and drugstores', desc: 'Seasonal campaigns, services and featured products.' },
                b4: { title: 'Gyms', desc: 'Class schedules, memberships and messages for your members.' },
                b5: { title: 'Clinics and waiting rooms', desc: 'Useful information and services while your patients wait.' },
                b6: { title: 'Malls and offices', desc: 'Announcements, internal communications and third-party ads.' }
            },
            faq: {
                title: 'miPantalla FAQ',
                desc: 'Answers to the most common questions about our advertising screens',
                q1: { q: 'What is miPantalla?', a: 'miPantalla is digital signage software developed by PalmiSoft in Palmira, Colombia. It lets you manage from the cloud the content shown on your business\'s advertising screens.' },
                q2: { q: 'What TV do I need to use miPantalla?', a: 'A Smart TV with Android TV or Google TV. If your TV is not Android, you can plug an Android TV stick into the HDMI port and install the miPantalla app there.' },
                q3: { q: 'What content can I show on my screens?', a: 'Images and videos: promotions, menus, product catalogs, notices for your customers or brand videos.' },
                q4: { q: 'Can I manage several screens with one account?', a: 'Yes. From your panel you can pair several screens and give each one its own content and schedule.' },
                q5: { q: 'Can I schedule what plays by day and time?', a: 'Yes. You set the days and times each piece of content is shown, for example the breakfast menu in the morning and the lunch menu at noon.' },
                q6: { q: 'How do I pair a TV with my account?', a: 'Open the miPantalla app on the TV: a pairing code appears. Type it into your panel and the screen is connected to your account, with no cables or technical setup.' },
                q7: { q: 'How much does miPantalla cost?', a: 'Write to us through the contact form and we will share the available plans based on how many screens your business has. You can also request a no-commitment demo.' },
                q8: { q: 'Does miPantalla work in my city?', a: 'Yes. miPantalla is managed from the cloud, so it works in any city in Colombia where your screen has an internet connection: Palmira, Cali, Bogotá, Medellín, Barranquilla or wherever your business is.' }
            },
            blogSection: { title: 'Learn more about advertising screens', desc: 'Guides to use the TV in your business and sell more on site' },
            cta: {
                title: 'Ready to Switch On Your Ads?',
                desc: 'Request a miPantalla demo and we will help you set up your first screen',
                btn: 'Request information'
            }
        }
    }
};

// ============= I18N ENGINE =============
window.PalmiI18n = {
    currentLang: 'es',

    /**
     * Initialize: detect language from localStorage or browser preference.
     * Default is always Spanish; auto-switches to English only if the browser
     * language is English AND no explicit preference has been saved yet.
     */
    init() {
        const saved = localStorage.getItem('palmisoft-lang');
        if (saved && translations[saved]) {
            // Explicit preference previously saved by the user — respect it, no re-save needed.
            this.apply(saved, false);
        } else {
            // First visit: default to Spanish, auto-switch to English for EN browsers.
            const browserLang = (navigator.language || navigator.userLanguage || 'es').toLowerCase();
            // Search engine crawlers report an English browser (Googlebot: 'en-US');
            // keep them on Spanish so the Spanish content and titles get indexed.
            const isCrawler = /bot|crawl|spider|slurp|Google-InspectionTool|facebookexternalhit|WhatsApp/i.test(navigator.userAgent);
            const detected = !isCrawler && browserLang.startsWith('en') ? 'en' : 'es';
            // Persist the detected language so it survives page navigation.
            this.apply(detected, true);
        }
    },

    /**
     * Apply translations for a given language code
     * @param {string} lang - 'es' or 'en'
     * @param {boolean} save - whether to save to localStorage (default true)
     */
    apply(lang, save = true) {
        if (!translations[lang]) return;
        this.currentLang = lang;
        if (save) localStorage.setItem('palmisoft-lang', lang);

        // Update <html lang>
        document.documentElement.lang = lang;

        // Text content
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const val = this._get(lang, el.getAttribute('data-i18n'));
            if (val !== undefined) el.textContent = val;
        });

        // innerHTML (for content containing HTML tags)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const val = this._get(lang, el.getAttribute('data-i18n-html'));
            if (val !== undefined) el.innerHTML = val;
        });

        // Placeholder attributes
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const val = this._get(lang, el.getAttribute('data-i18n-placeholder'));
            if (val !== undefined) el.placeholder = val;
        });

        // Title / tooltip attributes
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const val = this._get(lang, el.getAttribute('data-i18n-title'));
            if (val !== undefined) el.title = val;
        });

        // aria-label attributes
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const val = this._get(lang, el.getAttribute('data-i18n-aria'));
            if (val !== undefined) el.setAttribute('aria-label', val);
        });

        // <select> options with data-i18n
        document.querySelectorAll('option[data-i18n]').forEach(el => {
            const val = this._get(lang, el.getAttribute('data-i18n'));
            if (val !== undefined) el.textContent = val;
        });

        // <document.title> via the <html data-i18n-pagetitle> attribute
        const pageTitleKey = document.documentElement.getAttribute('data-i18n-pagetitle');
        if (pageTitleKey) {
            const val = this._get(lang, pageTitleKey);
            if (val) document.title = val;
        }

        // Update active state of lang switcher buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            const isActive = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive.toString());
        });

        // Handle privacy page disclaimer visibility
        const disclaimer = document.getElementById('privacy-disclaimer');
        if (disclaimer) {
            const val = this._get(lang, 'privacy.disclaimer');
            disclaimer.style.display = val ? 'block' : 'none';
            if (val) disclaimer.innerHTML = val;
        }

        // Re-generate CAPTCHA question in the new language
        if (typeof generateCaptcha === 'function') {
            generateCaptcha();
        }

        // Notify other scripts (e.g. contact form app-interest prefill)
        document.dispatchEvent(new CustomEvent('palmi:langchange', { detail: { lang } }));
    },

    /**
     * Translate a key using the current language (fallback to es)
     * @param {string} key - dot-notation key e.g. 'hero.title'
     * @returns {string}
     */
    t(key) {
        return this._get(this.currentLang, key) ?? this._get('es', key) ?? key;
    },

    /**
     * Retrieve a value from a translation dict by dot-notation key
     */
    _get(lang, key) {
        const parts = key.split('.');
        let obj = translations[lang];
        for (const part of parts) {
            if (obj == null) return undefined;
            obj = obj[part];
        }
        return obj;
    }
};

// ============= BOOT =============
document.addEventListener('DOMContentLoaded', () => {
    // Wire up language switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            window.PalmiI18n.apply(btn.getAttribute('data-lang'));
        });
    });

    // Initialize language
    window.PalmiI18n.init();
});
