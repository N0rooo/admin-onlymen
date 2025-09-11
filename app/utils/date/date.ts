/**
 * Retourne une chaîne de caractères représentant le temps écoulé depuis une date donnée.
 * @param {Date} date - La date de référence à comparer avec la date actuelle.
 * @returns {string} - Une chaîne de caractères indiquant le temps écoulé.
 */
export const getElapsedTime = (date: Date) => {
  const minutesElapsed = Math.floor(
    (new Date().getTime() - date.getTime()) / (1000 * 60)
  );

  if (minutesElapsed >= 1440) {
    // Plus de 24 heures
    const daysElapsed = Math.floor(minutesElapsed / 1440);
    return `Il y a ${daysElapsed} jours`;
  } else if (minutesElapsed >= 60) {
    // Plus de 60 minutes
    const hoursElapsed = Math.floor(minutesElapsed / 60);
    return `Il y a ${hoursElapsed} heures`;
  } else if (minutesElapsed >= 1) {
    // Moins de 60 minutes
    return `Il y a ${minutesElapsed} min`;
  } else {
    return `À l'instant`;
  }
};

/**
 *  Retourne une chaîne de caractères représentant la date au format "jj/mm/aaaa".
 * @param {string} dateString - La date à formater.
 * @returns {string} - La date formatée.
 * */

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  return date.toLocaleDateString('fr-FR', options);
};

/**
 * Retourne une chaîne de caractères représentant la date au format "jj/mm/aaaa".
 * @param {string} dateString - La date à formater.
 * @returns {string} - La date formatée.
 */

export const formatDateSlash = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  };
  return date.toLocaleDateString('fr-FR', options);
};

/**
 * Retourne une chaîne de caractères représentant l'heure au format "hh:mm".
 * @param {string} dateString - La date à formater.
 * @returns {string} - L'heure formatée.
 */

export const formatHour = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
  };
  return date.toLocaleTimeString('fr-FR', options);
};

/**
 * Retourne une chaîne de caractères représentant la date et l'heure au format "jj/mm/aaaa, hh:mm" ou "jj/mm/aaaa à hh:mm".
 * @param {string} dateString - La date à formater.
 * @param {boolean} a - Indique si l'heure doit être affichée avec "à" ou avec une virgule.
 * @returns {string} - La date et l'heure formatées.
 */

export const formatDateHour = (dateString: string, a?: boolean): string => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();
  const hour = date.getHours().toString().padStart(2, '0');
  const minute = date.getMinutes().toString().padStart(2, '0');
  if (a) {
    return `${day}/${month}/${year} à ${hour}h${minute}`;
  }
  return `${day}/${month}/${year}, ${hour}h${minute}`;
};

/**
 * Retourne une chaîne de caractères représentant la date et l'heure au format "aaaa-mm-jjThh:mm:ss.000Z".
 * @param {string} date - La date à formater.
 * @param {string} hour - L'heure à formater.
 * @returns {string} - La date et l'heure formatées.
 */

export const combineDateHour = (date: string, hour: string): string => {
  const date1 = new Date(date);
  const date2 = new Date(hour);
  const day = date1.getDate().toString().padStart(2, '0');
  const month = (date1.getMonth() + 1).toString().padStart(2, '0');
  const year = date1.getFullYear().toString();
  const hour1 = date2.getHours().toString().padStart(2, '0');
  const minute = date2.getMinutes().toString().padStart(2, '0');
  return `${year}-${month}-${day}T${hour1}:${minute}:00.000Z`;
};

/**
 * Retourne une chaîne de caractères représentant la date des jours proches au format "Hier", "Aujourd'hui" ou "Demain".
 * @param {string} dateString - La date à formater.
 * @returns {string} - La date formatée.
 */

export const formatDateNear = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (date.toDateString() === today.toDateString()) {
    return "Aujourd'hui";
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Hier';
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return 'Demain';
  }
  return formatDate(dateString);
};
