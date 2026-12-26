
/* Dates du bandeau « Prochains concerts » sur smartphone.
   Modifier uniquement les quatre entrées ci-dessous.
*/

const prochainsConcerts = [
  { date: '09/01/27', lieu: 'CHOISEY (39)', salle: 'Pub Le Callahan', horaire: '20h – 23h' },
  { date: '29/01/27', lieu: 'BESANCON (25)', salle: 'MJC Palente', horaire: 'En soirée' },
  { date: '12/02/27', lieu: 'LONS-LE-S. (39)', salle: 'Le Cygne Noir', horaire: '19h – 00h' },
  { date: '13/03/27', lieu: 'DOLE (39)', salle: 'Au Détour', horaire: '19h30 - 22h' }
  ]

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.td-mobile-dates-list').forEach(liste => {
    liste.replaceChildren();

    prochainsConcerts.forEach(concert => {
      const lien = document.createElement('a');
      lien.className = 'td-mobile-date';
      lien.href = 'dates.html';

      const date = document.createElement('strong');
      date.textContent = concert.date;

      const details = document.createElement('span');

      [concert.lieu, concert.salle, concert.horaire].forEach((ligne, i) => {
        if (i) details.appendChild(document.createElement('br'));
        details.appendChild(document.createTextNode(ligne));
      });

      lien.append(date, details);
      liste.appendChild(lien);
    });
  });
});
