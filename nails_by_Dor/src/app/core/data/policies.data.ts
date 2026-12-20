export interface Policy {
    id: string;
    title: string;
    content: string;
}

export const POLICIES: Policy[]=[

    {
        id:'puntualidad',
        title:'Puntualidad',
        content: 'Se otorga un margen máximo de 15 minutos de espera. Pasado ese tiempo, la cita podrá ser cancelada para no afectar a la siguiente clienta.'
    },

     {
        id:'repro_cancel',
        title:'Reprogramación y cancelaciones',
        content: 'Avisa con al menos 12 horas de anticipación si necesitas mover o cancelar tu cita para liberar el cupo.'
    },

     {
        id:'acompa',
        title:'Acompañantes',
        content: 'Por espacio y comodidad en el estudio, te pedimos asistir sin acompañantes (salvo casos puntuales previamente consultados).'
    },

     {
        id:'retiros',
        title:'Retiros y sistemas externos',
        content: 'Si llegas con esmaltado o sistema de otro espacio, indícalo al agendar para evaluar el retiro y su costo adicional.'
    },

     {
        id:'higiene_salud',
        title:'Higiene y Salud',
        content: 'No se realizan servicios sobre uñas con signos de infección, hongos o lesiones abiertas; en esos casos se pospone hasta contar con alta.'
    },

     {
        id:'garantia',
        title:'Garantía',
        content: 'Cualquier desprendimiento o detalle atribuible a la aplicación se revisa dentro de los primeros 3 días posteriores al servicio..'
    }

    
]