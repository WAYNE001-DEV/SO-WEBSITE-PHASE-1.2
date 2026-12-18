import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';
import VentureCard from '../components/VentureCard.jsx';
import { ventures } from '../ventures/ventureData.js';

export default function Ecosystem() {
  return (
    <>
      <PageHead eyebrow="Ecosystem" title="One ecosystem. Dedicated ventures." intro="Shared identity, navigation, support and analytics, with a dedicated module for each venture." />
      <Section><div className="grid">{ventures.map((v) => <VentureCard key={v.slug} venture={v} />)}</div></Section>
    </>
  );
}
