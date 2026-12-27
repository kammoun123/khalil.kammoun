// Index de la bonne réponse pour chacune des 12 questions
const reponses = [0, 1, 0, 1, 0, 1, 0, 2, 1, 0, 0, 1];

const quizz = document.getElementById('quizz');
const resultat = document.getElementById('resultat');

function effacer() {
  quizz.querySelectorAll('label').forEach(l => l.classList.remove('ok', 'ko'));
  resultat.innerHTML = '';
}

function corriger() {
  effacer();
  let note = 0;
  const liste = document.createElement('ul');
  liste.className = 'corrections';

  reponses.forEach((bonne, i) => {
    const options = quizz.querySelectorAll(`input[name="q${i}"]`);
    const choix = quizz.querySelector(`input[name="q${i}"]:checked`);
    const juste = choix !== null && Number(choix.value) === bonne;
    if (juste) note++;
    else if (choix) choix.parentElement.classList.add('ko');
    options[bonne].parentElement.classList.add('ok');

    const ligne = document.createElement('li');
    ligne.className = juste ? 'ok' : 'ko';
    // textContent affiche <nav> comme du texte, pas comme une balise
    ligne.textContent = `${i + 1}. ${juste ? 'Correct' : 'Réponse correcte'} : ` +
      options[bonne].parentElement.textContent.trim();
    liste.append(ligne);
  });

  const titre = document.createElement('h2');
  titre.textContent = `Votre note : ${note} / ${reponses.length}`;
  resultat.append(titre, liste);
  resultat.scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('valider').addEventListener('click', corriger);
quizz.addEventListener('reset', effacer);
