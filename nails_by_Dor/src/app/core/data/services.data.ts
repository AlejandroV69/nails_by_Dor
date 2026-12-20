export interface NailsService{
    id: string;
    name: string;
    description: string;
    price: string;
}

export const NAILS_SERVICES:NailsService [] = [
    {
        id: 'mani_semipermanente',
        name:'Manicura Semipermanente',
        description: 'Limpieza profunda de cutícula, limado, preparación de la uña y esmaltado en gel de larga duración con brillo espejo.',
        price: '13€',
    },

    {
        id: 'pedi_semipermanente',
        name:'Pedicura Semipermanente',
        description: 'Limpieza profunda de cutículas, exfoliación e hidratación de pies con esmaltado en gel de larga duración.',
        price: '15€',
    },

    {
        id: 'nivelacion',
        name:'Nivelación',
        description: 'Refuerzo con base rubber o gel para corregir imperfecciones, dar estructura y proteger la uña natural con acabado semipermanente.',
        price: '15€',
    },

    {
        id: 'jelly_tips',
        name:'Jelly Tips',
        description: 'Extensiones ligeras y flexibles de gel adheridas por completo a la uña natural para un largo uniforme y aspecto estilizado.',
        price: '15€',
    },

    {
        id: 'mani_cab',
        name:'Manicura Caballeros',
        description: 'Limpieza profunda de cutícula, corte, limado e hidratación de manos para un acabado prolijo y natural.',
        price: '10€',
    },

    {
        id: 'retiros',
        name:'Retiros',
        description: 'Retiro cuidadoso y seguro de sistemas anteriores (semipermanente, nivelación o jelly tips) sin dañar la lámina ungueal, con hidratación.',
        price: '3/4/5€',
    }
];