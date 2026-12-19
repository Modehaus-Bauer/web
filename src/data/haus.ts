/**
 * The story on /das-haus/, told as one continuous text.
 * `lead` opens the text; `story` is read top to bottom: text sections and photos.
 * Facts: from the family, and confirmed by them (Bonfeld/tailor 1925, pedestrian zone 1967).
 */
import ownersImage from '../assets/images/geschichte-familie.jpg';
import teamImage from '../assets/images/team.jpg';
import sketchImage from '../assets/images/hero-haus-skizze.png';

type Block =
  | { kind: 'text'; heading?: string; paragraphs: string[] }
  | { kind: 'image'; image: ImageMetadata; alt: string; caption: string; position?: string };

export const haus = {
  eyebrow: 'Das Haus',
  title: 'Das Haus Bauer.',
  titleAccent: 'Seit 1925.',
  intro:
    'Seit über 100 Jahren gehört das Modehaus Bauer zu Bad Rappenau. Eine Familie, ein Ort und die Freude an guter Mode: Das ist unsere Geschichte.',
  sketch: sketchImage,
  sketchAlt: 'Gezeichnete Ansicht des Modehaus Bauer am Kirchplatz',
  lead:
    'Manche Geschäfte gehören so selbstverständlich zu einem Ort, dass man sich die Straße ohne sie kaum vorstellen kann. Für viele in Bad Rappenau ist das Modehaus Bauer so ein Ort. Seine Geschichte beginnt allerdings nicht am Kirchplatz, sondern ein paar Kilometer weiter, in einer Schneiderwerkstatt in Bonfeld.',
  story: [
    {
      kind: 'text',
      heading: 'Eine Werkstatt in Bonfeld',
      paragraphs: [
        '1925 macht sich Ferdinand Bauer dort als Schneidermeister selbstständig. Er fertigt Kleidung nach Maß, mit gutem Stoff, sauberer Arbeit und dem Anspruch, dass ein Stück lange getragen wird. Aus dieser kleinen Werkstatt ist alles Weitere gewachsen, und die Haltung dahinter hat sich bis heute kaum verändert.',
      ],
    },
    {
      kind: 'text',
      heading: 'Mitten in der Stadt',
      paragraphs: [
        'Mit den Jahren wird aus der Schneiderei ein Geschäft für Mode, und das Geschäft zieht nach Bad Rappenau. 1967 bezieht es das Haus am Kirchplatz, in dem es bis heute zu finden ist. Die Innenstadt, wie man sie heute kennt, ist in ihrem Kern um das Modehaus herum entstanden. Heute liegt es mitten in der Fußgängerzone und ist für viele schlicht ein Teil des Stadtbilds.',
      ],
    },
    {
      kind: 'text',
      heading: 'Frank und Karin Bauer',
      paragraphs: [
        'Später übernimmt Frank Bauer, der Sohn des Gründers, das Geschäft und führt es gemeinsam mit Karin Bauer. Unter den beiden ist daraus ein Modehaus für Damen und Herren auf mehr als 1.000 Quadratmetern geworden, mit Marken, die sie mit viel Gespür auswählen. Woran sie nichts geändert haben, ist die Art, wie hier beraten wird: mit Zeit, mit Ehrlichkeit und mit dem Wissen, dass ein Kleidungsstück zu dem Menschen passen muss, der es trägt.',
      ],
    },
    {
      kind: 'image',
      image: ownersImage,
      alt: 'Karin und Frank Bauer',
      caption: 'Karin und Frank Bauer',
      position: 'center 20%',
    },
    {
      kind: 'text',
      heading: 'Hundert Jahre',
      paragraphs: [
        'Dass es ein Geschäft über hundert Jahre gibt, liegt an den Menschen, die es tragen: an einem Team, das viele Kundinnen und Kunden seit Jahren kennt, und an Kundinnen und Kunden, die dem Haus oft über Generationen verbunden sind.',
      ],
    },
    {
      kind: 'image',
      image: teamImage,
      alt: 'Das Team des Modehaus Bauer zum 100-jährigen Jubiläum',
      caption: 'Das Team des Modehaus Bauer',
      position: 'center 12%',
    },
    {
      kind: 'text',
      heading: 'Die dritte Generation',
      paragraphs: [
        'Im Februar 2027 kommt Antonia Bauer ins Unternehmen, die Enkelin des Gründers. Mit ihr ist die dritte Generation im Haus. Der Anspruch bleibt derselbe, mit dem Ferdinand Bauer 1925 in Bonfeld angefangen hat: gute Kleidung und ehrliche Beratung.',
      ],
    },
  ] satisfies Block[] as Block[],
  closing: {
    title: 'Kommen Sie vorbei',
    text: 'Am Kirchplatz 16, mitten in Bad Rappenau. Wir freuen uns auf Sie.',
    label: 'Öffnungszeiten, Anfahrt und Kontakt',
  },
};
