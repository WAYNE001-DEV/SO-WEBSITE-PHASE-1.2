import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import StatusLabel from '../components/StatusLabel.jsx';

export default function SoFresh() {
  return (
    <>
      <PageHead eyebrow="SO Farming" title="SO FRESH" intro="Packing, fulfilment and delivery." />
      <Section>
        <StatusLabel status="PLANNED" />
        <p>Consumer ordering, delivery-area validation and payments open only after reliable fulfilment is proven. Delivery areas, fees, cut-off times and refund rules will be published here before checkout is enabled.</p>
        <div className="notice">Online checkout is not available yet.</div>
      </Section>
    </>
  );
}
