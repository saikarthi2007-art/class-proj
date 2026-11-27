import { Link, Outlet } from "react-router-dom";

function Admin() {
    return (  
        <div>
            <nav>
                <Link to={"/admin/dashboard"}>Dashboard</Link>
                <Link to={"/admin/details"}>Details</Link>
                <Link to={"/admin/settings"}>settings</Link>
            </nav>
            <Outlet/>
        </div>
    );
}

export default Admin;