
/* Dates du bandeau « Prochains concerts » sur smartphone.
   Modifier uniquement les quatre entrées ci-dessous.
*/

const prochainsConcerts = [
  { date: '15/12/26', lieu: 'YOUTUBE', salle: 'clip de "MEGASTOIRES"', horaire: '12h00' },
  { date: '16/12/26', lieu: 'Radio RCF DIJON', salle: 'Talk', horaire: '11h00 - 11h45' },
  { date: '09/01/27', lieu: 'CHOISEY (39)', salle: 'Pub Le Callahan', horaire: '19h30 – 23h' },
  { date: '29/01/27', lieu: 'BESANCON (25)', salle: 'MJC Palente', horaire: 'En soirée' }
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
