import DefaultTheme from 'vitepress/theme'
import './custom.css'
import Layout from './Layout.vue'

// Импортируем каждый компонент с уникальным именем
import SimulatorCards from '../components/SimulatorCards.vue'
import BrandCards from '../components/BrandCards.vue'
import FeaturesGrid from '../components/FeaturesGrid.vue'
import InstrumentsGrid from '../components/InstrumentsGrid.vue'
import InfoCardsPro from '../components/InfoCardsPro.vue'
import ValueCards from '../components/ValueCards.vue'
import PricingTable from '../components/PricingTable.vue'
import MembershipCards from '../components/MembershipCards.vue'
import TariffFeatures from '../components/TariffFeatures.vue'
import TariffFeaturesFree from '../components/TariffFeaturesFree.vue'
import TariffFeaturesInsider from '../components/TariffFeaturesInsider.vue'
import TariffFeaturesLeader from '../components/TariffFeaturesLeader.vue'
import LeadersTable from '../components/LeadersTable.vue'
import YooKassaPayment from '../components/YooKassaPayment.vue'
import FreeForm from '../components/FreeForm.vue'
import InsiderForm from '../components/InsiderForm.vue'
import PartnerForm from '../components/PartnerForm.vue'
import IndexSMR from '../components/IndexSMR.vue'
import PriceCalculator from '../components/PriceCalculator.vue'
import SimulatorTabs from '../components/SimulatorTabs.vue'
import DialogTables from '../components/DialogTables.vue'
import IndexSMRTest from '../components/IndexSMR_test.vue'
import CoffeeGlossaryTabs from '../components/CoffeeGlossaryTabs.vue'
import GrowthIndexMethod from '../components/GrowthIndexMethod.vue'
import IndexGuide from '../components/IndexGuide.vue'
import IndexPlans from '../components/IndexPlans.vue'
import TariffFeaturesCalc from '../components/TariffFeaturesCalc.vue'
import BrewFirst30Days from '../components/BrewFirst30Days.vue'
import ReviewsWidget from '../components/ReviewsWidget.vue'
import RadarApproach from '../components/RadarApproach.vue'
import GrowthPotentialMethod from '../components/GrowthPotentialMethod.vue'
import RadarHowItWorks from '../components/RadarHowItWorks.vue'
import RadarSpecs from '../components/RadarSpecs.vue'
import ResultsChoice from '../components/ResultsChoice.vue'
import CheckupProblemsAccordion from '../components/CheckupProblemsAccordion.vue'
import PrepTwoCards from '../components/PrepTwoCards.vue'
import PayAsYouGo from '../components/PayAsYouGo.vue'
import CheckupHowWorks from '../components/CheckupHowWorks.vue'
import CheckupOverviewTabs from '../components/CheckupOverviewTabs.vue'
import RadarTestDrive2Cards from '../components/RadarTestDrive2Cards.vue'
import BumbastikABC from '../components/BumbastikABC.vue'
import OptimaSpaceCalculator from '../optima-calculator/OptimaSpaceCalculator.vue'
import BookMyLaunch from '../components/BookMyLaunch.vue'
import AktivLanding from '../aktiv/AktivLanding.vue'
import AktivLaunches from '../aktiv/AktivLaunches.vue'

// Main Page компоненты
import MRHero from '../main-page/MRHero.vue'
import InstrumentPanel from '../main-page/InstrumentPanel.vue'
import MRTeams from '../main-page/MRTeams.vue'
import MRRunscale404 from '../main-page/MRRunscale404.vue'
import MRProtocol from '../main-page/MRProtocol.vue'
import MRFooter from '../main-page/MRFooter.vue'
import ModulRostaPage from '../main-page/ModulRostaPage.vue'
import MRSneakPeek from '../main-page/MRSneakPeek.vue'
import MRLaunchPanel from '../main-page/MRLaunchPanel.vue'
import DigitalSupremacyHero from '../main-page/DigitalSupremacyHero.vue'
import MRRadarBadge from '../main-page/MRRadarBadge.vue'
import LaunchTerminal from '../main-page/LaunchTerminal.vue'
import ProductSlider from '../main-page/ProductSlider.vue'


// Launches компоненты
import MRHistory from '../launches/MRHistory.vue'
import LaunchesPage from '../launches/LaunchesPage.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('SimulatorCards', SimulatorCards)
    app.component('BrandCards', BrandCards)
    app.component('FeaturesGrid', FeaturesGrid)
    app.component('InstrumentsGrid', InstrumentsGrid)
    app.component('InfoCardsPro', InfoCardsPro)
    app.component('ValueCards', ValueCards)
    app.component('PricingTable', PricingTable)
    app.component('MembershipCards', MembershipCards)
    app.component('TariffFeatures', TariffFeatures)
    app.component('TariffFeaturesFree', TariffFeaturesFree)
    app.component('TariffFeaturesInsider', TariffFeaturesInsider)
    app.component('TariffFeaturesLeader', TariffFeaturesLeader)
    app.component('LeadersTable', LeadersTable)
    app.component('YooKassaPayment', YooKassaPayment)
    app.component('FreeForm', FreeForm)
    app.component('InsiderForm', InsiderForm)
    app.component('PartnerForm', PartnerForm)
    app.component('IndexSMR', IndexSMR)
    app.component('PriceCalculator', PriceCalculator)
    app.component('SimulatorTabs', SimulatorTabs)
    app.component('DialogTables', DialogTables)
    app.component('IndexSMRTest', IndexSMRTest)
    app.component('CoffeeGlossaryTabs', CoffeeGlossaryTabs)
    app.component('GrowthIndexMethod', GrowthIndexMethod)
    app.component('IndexGuide', IndexGuide)
    app.component('IndexPlans', IndexPlans)
    app.component('TariffFeaturesCalc', TariffFeaturesCalc)
    app.component('BrewFirst30Days', BrewFirst30Days)
    app.component('ReviewsWidget', ReviewsWidget)
    app.component('RadarApproach', RadarApproach)
    app.component('GrowthPotentialMethod', GrowthPotentialMethod)
    app.component('RadarHowItWorks', RadarHowItWorks)
    app.component('RadarSpecs', RadarSpecs)
    app.component('ResultsChoice', ResultsChoice)
    app.component('CheckupProblemsAccordion', CheckupProblemsAccordion)
    app.component('PrepTwoCards', PrepTwoCards)
    app.component('PayAsYouGo', PayAsYouGo)
    app.component('CheckupHowWorks', CheckupHowWorks)
    app.component('CheckupOverviewTabs', CheckupOverviewTabs)
    app.component('RadarTestDrive2Cards', RadarTestDrive2Cards)
    app.component('BumbastikABC', BumbastikABC)
    app.component('OptimaSpaceCalculator', OptimaSpaceCalculator)
    app.component('BookMyLaunch', BookMyLaunch)
    app.component('AktivLanding', AktivLanding)
    app.component('AktivLaunches', AktivLaunches)
    
    
    // Модуль Роста — Main Page
    app.component('MRHero', MRHero)
    app.component('InstrumentPanel', InstrumentPanel)
    app.component('MRTeams', MRTeams)
    app.component('MRRunscale404', MRRunscale404)
    app.component('MRProtocol', MRProtocol)
    app.component('MRHistory', MRHistory)
    app.component('MRFooter', MRFooter)
    app.component('ModulRostaPage', ModulRostaPage)
    app.component('LaunchesPage', LaunchesPage)
    app.component('MRSneakPeek', MRSneakPeek)
    app.component('MRLaunchPanel', MRLaunchPanel)
    app.component('DigitalSupremacyHero', DigitalSupremacyHero)
    app.component('MRRadarBadge', MRRadarBadge)   
    app.component('LaunchTerminal', LaunchTerminal)
    app.component('ProductSlider', ProductSlider)   
    
  }
}
