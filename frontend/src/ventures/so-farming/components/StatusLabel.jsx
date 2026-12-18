import { statusLabels } from '../catalogue/farmingData.js';

export default function StatusLabel({ status }) {
  return <span className="badge farm-badge">{statusLabels[status] || status}</span>;
}
