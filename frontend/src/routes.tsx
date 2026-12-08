import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";

// Route-level code splitting: each page becomes its own chunk and is fetched
// on demand. The Suspense boundary lives in AppShell so the chrome (header,
// sidebar) renders immediately while the page chunk loads.
const FinanceOverview = lazy(() =>
  import("./pages/finance/Overview").then((m) => ({ default: m.FinanceOverview })),
);
const Sales = lazy(() =>
  import("./pages/finance/Sales").then((m) => ({ default: m.Sales })),
);
const Revenue = lazy(() =>
  import("./pages/finance/Revenue").then((m) => ({ default: m.Revenue })),
);
const WorkingCapital = lazy(() =>
  import("./pages/finance/WorkingCapital").then((m) => ({ default: m.WorkingCapital })),
);
const ApprovedBudget = lazy(() =>
  import("./pages/finance/ApprovedBudget").then((m) => ({ default: m.ApprovedBudget })),
);
const Profitability = lazy(() =>
  import("./pages/finance/Profitability").then((m) => ({ default: m.Profitability })),
);
const VesselProfitability = lazy(() =>
  import("./pages/finance/VesselProfitability").then((m) => ({ default: m.VesselProfitability })),
);
const BatchDetail = lazy(() =>
  import("./pages/finance/BatchDetail").then((m) => ({ default: m.BatchDetail })),
);
const DebtorsOverview = lazy(() =>
  import("./pages/finance/DebtorsOverview").then((m) => ({ default: m.DebtorsOverview })),
);
const InventoryDays = lazy(() =>
  import("./pages/finance/InventoryDays").then((m) => ({ default: m.InventoryDays })),
);
const InsuranceStatus = lazy(() =>
  import("./pages/finance/InsuranceStatus").then((m) => ({ default: m.InsuranceStatus })),
);
const Aging = lazy(() =>
  import("./pages/finance/Aging").then((m) => ({ default: m.Aging })),
);
const DebtorsTable = lazy(() =>
  import("./pages/finance/DebtorsTable").then((m) => ({ default: m.DebtorsTable })),
);
const InventoryShell = lazy(() =>
  import("./pages/inventory/InventoryShell").then((m) => ({ default: m.InventoryShell })),
);
const IndexPage = lazy(() =>
  import("./pages/inventory/IndexPage").then((m) => ({ default: m.IndexPage })),
);
const InventoryOverviewPage = lazy(() =>
  import("./pages/inventory/OverviewPage").then((m) => ({ default: m.OverviewPage })),
);
const MarketingIndexMovement = lazy(() =>
  import("./pages/marketing/IndexMovementPage").then((m) => ({ default: m.IndexMovementPage })),
);
const MarketingMarketShare = lazy(() =>
  import("./pages/marketing/MarketSharePage").then((m) => ({ default: m.MarketSharePage })),
);
const MarketingOceanFreight = lazy(() =>
  import("./pages/marketing/OceanFreightPage").then((m) => ({ default: m.OceanFreightPage })),
);
const MarketingTarget = lazy(() =>
  import("./pages/marketing/TargetAbove2Page").then((m) => ({ default: m.TargetAbove2Page })),
);
const MarketingIiaBilling = lazy(() =>
  import("./pages/marketing/IiaBillingPage").then((m) => ({ default: m.IiaBillingPage })),
);
const MarketingQuality = lazy(() =>
  import("./pages/marketing/QualityPage").then((m) => ({ default: m.QualityPage })),
);
const LegalPage = lazy(() =>
  import("./pages/legal/LegalPage").then((m) => ({ default: m.LegalPage })),
);
const LogisticsPage = lazy(() =>
  import("./pages/logistics/LogisticsPage").then((m) => ({ default: m.LogisticsPage })),
);
const ContractsOverview = lazy(() =>
  import("./pages/commercialOps/ContractsOverview").then((m) => ({ default: m.ContractsOverview })),
);
const ContractDetails = lazy(() =>
  import("./pages/commercialOps/ContractDetails").then((m) => ({ default: m.ContractDetails })),
);
const PlotRentPage = lazy(() =>
  import("./pages/commercialOps/PlotRentPage").then((m) => ({ default: m.PlotRentPage })),
);
const Placeholder = lazy(() =>
  import("./pages/Placeholder").then((m) => ({ default: m.Placeholder })),
);
const NotFound = lazy(() =>
  import("./pages/Placeholder").then((m) => ({ default: m.NotFound })),
);

// Factory so the same routes work standalone (basename "/") and federated
// (basename "/irm" or whatever the host mounts us under).
export const createAppRouter = (basename: string = "/") =>
  createBrowserRouter(
    [
      {
        path: "/",
        element: <AppShell />,
        children: [
          { index: true, element: <Navigate to="/finance/overview" replace /> },
          { path: "finance", element: <Navigate to="/finance/overview" replace /> },
          { path: "finance/overview", element: <FinanceOverview /> },
          { path: "finance/overview/profitability", element: <Profitability /> },
          { path: "finance/overview/profitability/vessels", element: <VesselProfitability /> },
          { path: "finance/overview/profitability/vessels/sales/:batchId", element: <BatchDetail mode="sales" /> },
          { path: "finance/overview/profitability/vessels/handling/:batchId", element: <BatchDetail mode="handling" /> },
          { path: "finance/sales", element: <Sales /> },
          { path: "finance/overview/revenue", element: <Revenue /> },
          { path: "finance/working-capital", element: <WorkingCapital /> },
          { path: "finance/approved-budget", element: <ApprovedBudget /> },
          { path: "finance/inventory-days", element: <InventoryDays /> },
          { path: "finance/debtors", element: <DebtorsOverview /> },
          { path: "finance/debtors/table", element: <DebtorsTable /> },
          { path: "finance/insurance-status", element: <InsuranceStatus /> },
          { path: "finance/aging", element: <Aging /> },
          {
            path: "inventory",
            element: <InventoryShell />,
            children: [
              { index: true, element: <Navigate to="/inventory/index" replace /> },
              { path: "index", element: <IndexPage /> },
              { path: "inventory", element: <InventoryOverviewPage /> },
            ],
          },
          { path: "logistics", element: <LogisticsPage /> },
          { path: "marketing", element: <Navigate to="/marketing/index-movement" replace /> },
          { path: "marketing/index-movement", element: <MarketingIndexMovement /> },
          { path: "marketing/market-share", element: <MarketingMarketShare /> },
          { path: "marketing/ocean-freight", element: <MarketingOceanFreight /> },
          { path: "marketing/target", element: <MarketingTarget /> },
          { path: "marketing/iia-billing", element: <MarketingIiaBilling /> },
          { path: "marketing/quality", element: <MarketingQuality /> },
          { path: "legal", element: <LegalPage /> },
          { path: "planning", element: <Placeholder title="Planning" /> },
          { path: "sourcing", element: <Placeholder title="Sourcing" /> },
          { path: "customs", element: <Placeholder title="Customs" /> },
          { path: "commercial-ops", element: <Navigate to="/commercial-ops/contracts" replace /> },
          { path: "commercial-ops/contracts", element: <ContractsOverview /> },
          { path: "commercial-ops/contracts/details", element: <ContractDetails /> },
          { path: "commercial-ops/plot-rent", element: <PlotRentPage /> },
          { path: "commercial", element: <Placeholder title="Commercial" /> },
          { path: "settings", element: <Placeholder title="Settings" /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
    { basename },
  );

// Standalone default (basename "/"). Federated mounts call createAppRouter
// with the host-allocated basename instead.
export const router = createAppRouter("/");
