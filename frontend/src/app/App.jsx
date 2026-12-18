import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home.jsx';
import Ecosystem from '../pages/Ecosystem.jsx';
import Ventures from '../pages/Ventures.jsx';
import VenturePage from '../pages/VenturePage.jsx';
import Solutions from '../pages/Solutions.jsx';
import Applications from '../pages/Applications.jsx';
import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';
import Account from '../pages/Account.jsx';
import Support from '../pages/Support.jsx';
import Legal from '../pages/Legal.jsx';
import FarmingLayout from '../ventures/so-farming/components/FarmingLayout.jsx';
import FarmingOverview from '../ventures/so-farming/pages/Overview.jsx';
import FarmingProducts from '../ventures/so-farming/pages/Products.jsx';
import FarmingHow from '../ventures/so-farming/pages/HowWeWork.jsx';
import FarmingPartners from '../ventures/so-farming/pages/PartnerNetwork.jsx';
import FarmingRetail from '../ventures/so-farming/pages/Retail.jsx';
import FarmingFresh from '../ventures/so-farming/pages/SoFresh.jsx';
import FarmingQuality from '../ventures/so-farming/pages/Quality.jsx';
import FarmingContact from '../ventures/so-farming/pages/FarmingContact.jsx';
import PartnerPortal from '../ventures/so-farming/partner-portal/PartnerPortal.jsx';
import NotFound from '../pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="ecosystem" element={<Ecosystem />} />
        <Route path="ventures" element={<Ventures />} />
        <Route path="ventures/so-farming" element={<FarmingLayout />}>
          <Route index element={<FarmingOverview />} />
          <Route path="products" element={<FarmingProducts />} />
          <Route path="eggs" element={<FarmingProducts category="eggs" />} />
          <Route path="dairy" element={<FarmingProducts category="dairy" />} />
          <Route path="meat" element={<FarmingProducts category="meat" />} />
          <Route path="fresh" element={<FarmingProducts category="fresh" />} />
          <Route path="how-we-work" element={<FarmingHow />} />
          <Route path="partner-network" element={<FarmingPartners />} />
          <Route path="retail" element={<FarmingRetail />} />
          <Route path="so-fresh" element={<FarmingFresh />} />
          <Route path="quality" element={<FarmingQuality />} />
          <Route path="contact" element={<FarmingContact />} />
        </Route>
        <Route path="account/farming/partner" element={<PartnerPortal />} />
        <Route path="ventures/:slug" element={<VenturePage />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="applications" element={<Applications />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="account" element={<Account />} />
        <Route path="support" element={<Support />} />
        <Route path="legal/:doc" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
