import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import TraceLookup from '../traceability/TraceLookup.jsx';

export default function Quality() {
  return (
    <>
      <PageHead eyebrow="SO Farming" title="Traceability & quality" intro="Where the capability is active, each batch has a unique code linked to its product, source and handling records." />
      <Section>
        <p>Public pages show only approved fields: product name, batch code and packed or harvested date. Supplier verification, food-safety documents, veterinary and inspection records and temperature logs stay access-controlled.</p>
        <div className="notice">SO FARMING supports compliance. It does not itself certify food, replace official inspections or guarantee that a product is safe.</div>
        <TraceLookup />
      </Section>
    </>
  );
}
