import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth"

//elementos a expandir para todas as rotas
export default function FrontOffice() {

    const { logout, user } = useAuth();

    return <>
        <nav className="nav">
            <Link className="nav-link" to={"/"}>Homepage</Link>
            <Link className="nav-link" to={"/menu"}>Menu</Link>

            {!user ? (
                <div>
                    <Link className="btn-outline theme-accent" to="/login">Login</Link> <br />
                </div>
            ) : (
                <div className="d-flex">
                        <button className="btn-outline theme-accent" onClick={logout}>Logout</button>
                    {(user.role == 'admin') &&
                        <>
                            <Link className="nav-link" to="/add-meals">Adicionar Pratos</Link> <br />
                        </>
                    }
                </div>
            )}


        </nav>
        <Outlet />
        <p>Rodapé</p>
    </>
}