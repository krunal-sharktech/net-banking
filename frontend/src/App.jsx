import './App.css'
import Header from './component/Header'
import Footer from './component/Footer'
import Home from './pages/Home'


import { BrowserRouter as Router, Routes, Route } from "react-router-dom"


import HomeTwo from './pages/HomeTwo'

// Credit Card Routes
import CreditCard from './pages/Creditcard'
import CreditCardOverview from './pages/Creditcardoverview'
import CreditCardDetails from './pages/Creditcarddetails';
import CreditCardApplyForm from './pages/Creditcardapply'
import TravelCardsPage from "./pages/TravelCardsPage";
import RewardsCardsPage from "./pages/RewardsCardsPage";
import CashBackCardsPage from "./pages/CashBackCardsPage";
import LowInterestCardsPage from "./pages/LowInterestCardsPage";
import NoAnnualFeeCardsPage from "./pages/NoAnnualFeeCardsPage";
import StudentCardsPage from "./pages/StudentCardsPage";
import BusinessCardsPage from "./pages/BusinessCardsPage";

// Banking Routes
import AtmLocator from './component/Atmlocator';
import BankingOverview from './pages/Bankingoverview';
import CheckingAccount from './component/CheckingAccount';
import SavingAccount from './component/SavingAccount'
import Certificate from './component/Certificate'
import SmallBusiness from './component/SmallBusiness';
import BankingIra from './component/Banking'

//mortgage
import ExploreMortgage from "./component/mortgage/Exploremortgage.jsx";
import MortgageRate from './component/mortgage/Moratgage.jsx'
import PaymentCalculator from './component/mortgage/Moratgagepaymentcalculator.jsx'
import MortgageOffers from './component/mortgage/Mortgageoffers.jsx'
import ApplyForMortgage from './component/mortgage/Applyformortgage.jsx'

//myaccount 
import MyAccount from './component/account/MyAccount.jsx'
import OpenAccount from './component/account/OpenAccount.jsx'

//PersonalLoan
import PersonalLoan from './component/personalloan/PersonalLoan.jsx'
import PersonalLoanApply from './component/personalloan/PersonalLoanApply.jsx'

//Pages
import About from './pages/About.jsx'; 
import Services from './pages/services/Services.jsx';
import ServiceDetails from './pages/services/ServiceDetails.jsx';
import CaseStudies from './pages/case/CaseStudies.jsx';
import SingleCaseStudy from './pages/case/SingleCaseStudy.jsx';
import Faq from './pages/Faq.jsx';
import News from './pages/News.jsx';
import NewsDetails from "./pages/NewsDetails"
import TermsSections from './pages/TermsSections.jsx';
import PrivacyPolicy from './pages/Privacypolicy.jsx';
import Error404Section from './pages/Error404Section.jsx'
import ContactPage from './pages/ContactPage.jsx';
import NewsPage from './pages/NewsPage.jsx';
import NewsDetailsPage from './pages/NewsDetailsPage.jsx';



function App() {
  return (
    <Router>

      <Header />

        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/home-two" element={<HomeTwo />} />

  
  {/* My Account */}
  <Route path="/my-account" element={<MyAccount/>} />
  <Route path="/open-account" element={<OpenAccount/>} />

  {/* Credit Card Routes */}
  <Route path="/credit-card" element={<CreditCardOverview />} />
  <Route path="/credit-card/view" element={<CreditCard />} />
  <Route path="/credit-card-details" element={<CreditCardDetails  />} />
  <Route path="/apply-card" element={<CreditCardApplyForm />} />
  <Route path="/travel-cards" element={<TravelCardsPage />} />
  <Route path="/reward-card" element={<RewardsCardsPage />} />
  <Route path="/cashback-card" element={<CashBackCardsPage />} />
  <Route path="/low-interest-card" element={<LowInterestCardsPage />} />
  <Route path="/no-annual-fee-card" element={<NoAnnualFeeCardsPage />} />
  <Route path="/student-card" element={<StudentCardsPage />} />
  <Route path="/business-card" element={<BusinessCardsPage />} />

  {/* Banking Routes */}
  <Route path = "/banking-over-view" element={<BankingOverview />} />
  <Route path= "/checking-account" element={< CheckingAccount/>} />
  <Route path ="/saving-account" element={<SavingAccount/>} />
  <Route path="/certificate-of-deposit" element={<Certificate />} />
  <Route path="/small-business-banking" element={<SmallBusiness />} />
  <Route path="/banking-irs" element={<BankingIra/>} />
  <Route path="/atm-locator" element={<AtmLocator />} />

  {/* mortgage */}
    <Route path="explore-mortgage" element={<ExploreMortgage/>} />
    <Route path="mortgage-rate" element={<MortgageRate/>} />
    <Route path="/mortgage-payment-calculator" element={<PaymentCalculator/>} />
    <Route path="/mortgage-offers" element={<MortgageOffers/>} />
    <Route path="/apply-mortgage" element={<ApplyForMortgage/>} />

  {/* PersonalLoan */}
  <Route path='personal-loan/'  element={<PersonalLoan/>} />
  <Route path="/personal-loan-application" element={<PersonalLoanApply/>} />

  {/* Pages */}
    <Route path="about-us" element={<About/>} /> 
    <Route path="/services" element={<Services/>} />
    <Route path="/services/:slug" element={<ServiceDetails />} />
    <Route path="/case-studies" element={<CaseStudies />} />
    <Route path="/news/:id" element={<NewsDetailsPage />} />
    <Route path="/news-details-page" element={<NewsDetailsPage/>} />
    <Route path="/case-study/:slug" element={<SingleCaseStudy />} />
    <Route path="/faq" element={<Faq/>} />
    <Route path="/newspaper" element={<NewsPage/>} />
    <Route path="/news" element={<News/>} />
    <Route path="/news/:slug" element={<NewsDetails />} />
    <Route path="/team" element={<TermsSections/>} />
    <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
    <Route path="/error" element={<Error404Section/>} />

    <Route path="/contact" element={<ContactPage/>} />

</Routes>



      <Footer />

    </Router>
  )
}

export default App
