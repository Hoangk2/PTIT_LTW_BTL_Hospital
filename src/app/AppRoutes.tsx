// router/index.ts
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "./AppLayout";
import LoginPage from "./auth/LoginPage";
import { RequireAuth } from "./auth/ProtectedRoute";

const DashboardLazy = lazy(() => import("./dashboard/Dashboard"));

import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { clinicRoutes } from "./categories/clinic/ClinicRoutes";
import { doctorRoutes } from "./categories/doctor/DoctorRoutes";
import { facilityRoutes } from "./categories/facility/FacilityRoutes";
import { invoiceRoutes } from "./categories/invoice/InvoiceRoutes";
import { medicalExamRoutes } from "./categories/medical-exam/MedicalExamRoutes";
import { medicalRecordRoutes } from "./categories/medical-record/MedicalRecordRoutes";
import { medicineRoutes } from "./categories/medicine/MedicineRoutes";
import { patientRoutes } from "./categories/patient/PatientRoutes";
import { paymentRoutes } from "./categories/payment/PaymentRoutes";
import { prescriptionDetailRoutes } from "./categories/prescription-detail/PrescriptionDetailRoutes";
import { prescriptionRoutes } from "./categories/prescription/PrescriptionRoutes";
import { staffRoutes } from "./categories/staff/StaffRoutes";
import { testCategoryRoutes } from "./categories/test-category/TestCategoryRoutes";
import { testOrderRoutes } from "./categories/test-order/TestOrderRoutes";
import { testResultRoutes } from "./categories/test-result/TestResultRoutes";

export const appRoutes = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "*",
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: (
          <Navigate
            to={`/${EAppRoute.dashboard}`}
            replace
          />
        ),
      },
      {
        path: "dashboard",
        element: <DashboardLazy />,
        handle: { breadcrumb: "Dashboard" },
      },
      ...facilityRoutes,
      ...clinicRoutes,
      ...doctorRoutes,
      ...staffRoutes,
      ...patientRoutes,
      ...medicalExamRoutes,
      ...invoiceRoutes,
      ...paymentRoutes,
      ...medicalRecordRoutes,
      ...testCategoryRoutes,
      ...testOrderRoutes,
      ...testResultRoutes,
      ...medicineRoutes,
      ...prescriptionRoutes,
      ...prescriptionDetailRoutes,
    ],
  },
]);
