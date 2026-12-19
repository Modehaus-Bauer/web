/**
 * The story on /das-haus/. Each chapter is one step on the timeline.
 * ENTWURF: only facts from the family are used so far; add details (years, what was sold,
 * rebuilds of the house) here when they are confirmed.
 */
import ownersImage from '../assets/images/geschichte-familie.jpg';
import teamImage from '../assets/images/team.jpg';
import sketchImage from '../assets/images/hero-haus-skizze.png';

export const haus = {
  eyebrow: 'Das Haus',
  title: 'Das Haus Bauer.',
  titleAccent: 'Seit 1925.',
  intro:
    'Seit fast einem Jahrhundert gehört das Modehaus Bauer zu Bad Rappenau. Eine Familie, ein Ort und die Freude an guter Mode: Das ist unsere Geschichte.',
  sketch: sketchImage,
  sketchAlt: 'Gezeichnete Ansicht des Modehaus Bauer am Kirchplatz',
  chapters: [
    {
      marker: '1925',
      title: 'Der Anfang',
      text: [
        'Im Jahr 1925 gründet Ferdinand Bauer in Bad Rappenau sein eigenes Geschäft. Damit beginnt eine Geschichte, die bis heute in der Familie weitergeschrieben wird.',
        'Von Anfang an steht dabei im Mittelpunkt, was uns bis heute wichtig ist: gute Ware, ehrliche Beratung und Kundinnen und Kunden, die man beim Namen kennt.',
      ],
    },
    {
      marker: 'Über Generationen',
      title: 'Ein Familienunternehmen',
      text: [
        'Aus dem Geschäft des Gründers wird über die Jahrzehnte ein Modehaus. Die Mode ändert sich, die Wünsche der Kundschaft auch, und das Haus geht mit der Zeit.',
        'Was bleibt, ist der Gedanke eines Familienbetriebs: kurze Wege, persönliche Verantwortung und der Anspruch, dass man sich bei uns wohlfühlt.',
      ],
    },
    {
      marker: 'Zweite Generation',
      title: 'Frank Bauer übernimmt',
      text: [
        'Mit Frank Bauer übernimmt die nächste Generation der Familie die Verantwortung. Gemeinsam mit Karin Bauer führt er das Haus in die Gegenwart: mit einem Sortiment, das über den Standard hinausgeht, und einem Team, das sich Zeit für jede Kundin und jeden Kunden nimmt. Bis heute prägen die beiden das Modehaus mit ihrem Gespür für Mode und ihrer Nähe zu den Kundinnen und Kunden.',
      ],
      image: ownersImage,
      imageAlt: 'Karin und Frank Bauer im Modehaus Bauer',
      imagePosition: 'center 20%',
    },
    {
      marker: 'Heute',
      title: 'Mehr als 1.000 m² Mode',
      text: [
        'Heute präsentieren wir auf über 1.000 m² ein sorgfältig ausgewähltes Sortiment für Damen und Herren, dazu kommt eine Franchise-Filiale nur wenige Meter vom Haupthaus entfernt.',
        'Ein Team aus 15 bis 18 Mitarbeitern berät mit Erfahrung und Herz. Mit Events wie dem Mode-Frühstück, dem VIP-Abend oder der Langen Einkaufsnacht ist das Haus auch ein Ort der Begegnung.',
      ],
    },
    {
      marker: '100 Jahre',
      title: 'Zuhause in Bad Rappenau',
      text: [
        'Hundert Jahre Modehaus Bauer: ein Jubiläum, auf das wir als Familie und als Team stolz sind. Allen Kundinnen und Kunden, die uns über so viele Jahre die Treue halten, sagen wir von Herzen Danke.',
      ],
      image: teamImage,
      imageAlt: 'Das Team des Modehaus Bauer zum 100-jährigen Jubiläum',
      imagePosition: 'center 12%',
    },
    {
      marker: 'Ab 2027',
      title: 'Die nächste Generation',
      text: [
        'Im Februar 2027 kommt mit Antonia Bauer die dritte Generation ins Haus. So geht die Geschichte weiter, mit frischen Ideen und mit dem, was das Modehaus Bauer seit 1925 ausmacht.',
      ],
    },
  ],
  cta: {
    title: 'Kommen Sie vorbei',
    text: 'Die schönste Art, unser Haus kennenzulernen, ist ein Besuch am Kirchplatz. Wir freuen uns auf Sie.',
    label: 'Besuch & Kontakt',
  },
};
