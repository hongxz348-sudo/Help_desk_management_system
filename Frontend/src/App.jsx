import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Auth/Login";
import Dashboard from "./Layout/DashboardLayout";

import Ticket from "./Pages/dashboard/Tickets/Ticket";
import CreateTicket from "./Pages/dashboard/Tickets/CreateTicket";
import UpdateTicket from "./Pages/dashboard/Tickets/UpdateTicket";
import TicketDetail from "./Pages/dashboard/Tickets/TicketDetail";

import Overview from "./Pages/dashboard/Overview";
import CategoriesPage from "./Pages/dashboard/Categories/CategoryPage";

import IndexUser from "./Pages/dashboard/Users/Index";
import CreateUser from "./Pages/dashboard/Users/createUser";
import UpdateUser from "./Pages/dashboard/Users/UpdateUser";

import IndexRole from "./Pages/dashboard/Roles/index";
import RoleDetails from "./Pages/dashboard/Roles/RoleDetails";

import Unauthorized from "./Pages/Error/Unauthorized";

import ProtectedRoute from "./Components/security/ProtectRoute";


const App = () => {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Login/>} />

        <Route path="dashboard" element={<Dashboard/>}>

          <Route
            path="overview"
            element={
              <ProtectedRoute permission="view_overview">
                <Overview />
              </ProtectedRoute>
            }
          />

          <Route
            path="ticket"
            element={
              <ProtectedRoute permission={"view_ticket"}>
                <Ticket />
              </ProtectedRoute>
            }
          />

          <Route
            path="ticket/create"
            element={
              <ProtectedRoute permission={"create_ticket"}>
                <CreateTicket />
              </ProtectedRoute>
            }
          />

          <Route
            path="ticket/update/:id"
            element={
              <ProtectedRoute permission={"update_ticket"}>
                <UpdateTicket />
              </ProtectedRoute>
            }
          />
          <Route
            path="ticket/detail/:id"
            element={
              <ProtectedRoute permission={"detail_ticket"}>
                <TicketDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="category"
            element={
              <ProtectedRoute permission={"view_category"}>
                <CategoriesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="user"
            element={
              <ProtectedRoute permission={"view_user"}>
                <IndexUser />
              </ProtectedRoute>
            }
          />
          <Route
            path="user/create"
            element={
              <ProtectedRoute permission={"create_user"}>
                <CreateUser />
              </ProtectedRoute>
            }
          />
          <Route
            path="user/update/:id"
            element={
              <ProtectedRoute permission={"update_user"}>
                <UpdateUser />
              </ProtectedRoute>
            }
          />

          <Route
            path="role"
            element={
              <ProtectedRoute permission={"view_role"}>
                <IndexRole />
              </ProtectedRoute>
            }
          />
          <Route
            path="role/detail/:RoleId"
            element={
              <ProtectedRoute permission={"detail_role"}>
                <RoleDetails />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="/Unauthorized" element={<Unauthorized/>} />
      </Routes>
    </div>
  );
};

export default App;
