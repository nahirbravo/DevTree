import { Routes, Route, BrowserRouter } from "react-router-dom";
import LoginViews from "./views/LoginViews";
import { RegisterViews } from "./views/RegisterViews";
import { AuthLayout } from "./layouts/AuthLayout";
import AppLayout from "./layouts/AppLayout";

import ProfileViews from "./views/ProfileViews";
import LinkTreeViews from "./views/LinkTreeViews";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/auth/login" element={<LoginViews />} />
          <Route path="/auth/register" element={<RegisterViews />} />
        </Route>

        <Route element={<AppLayout />} path="/admin">
          <Route index={true} element={<LinkTreeViews />} />
          <Route path="profile" element={<ProfileViews />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
