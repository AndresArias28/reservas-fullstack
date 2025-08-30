import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { setToken } from "../service/auth";

const Login = () => {
    const [correo, setCorreo] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [error, setError] = useState<string>("");
    const navegar = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            const response = await fetch("http://localhost:3077/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ correo, contrasena }),
            });
            if (!response.ok) {
                const { message } = await response.json().catch(() => ({ message: "Error al iniciar sesión" }));
                toast.error(`❌ ${message}`);
                return;
            }
            const data = await response.json();               // espera { token, user? }
            if (!data?.token) {
                toast.error("❌ El servidor no devolvió token");
                return;
            }

            setToken(data.token);
            toast.success("✅ Inicio de sesión exitoso");
            navegar("/inicio");
        } catch (err: any) {
            setError(err.message || "Error al iniciar sesión");
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h2 className="card-title text-center mb-4">Iniciar Sesión</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Correo electrónico</label>
                                    <input
                                        type="correo"
                                        className="form-control"
                                        value={correo}
                                        onChange={(e) => setCorreo(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Contraseña</label>
                                    <input
                                        type="contrasena"
                                        className="form-control"
                                        value={contrasena}
                                        onChange={(e) => setContrasena(e.target.value)}
                                        required
                                    />
                                </div>
                                {error && (
                                    <div className="alert alert-danger" role="alert">
                                        {error}
                                    </div>
                                )}
                                <button type="submit" className="btn btn-primary w-100">
                                    Ingresar
                                </button>
                                <div className="mt-3">
                                    <a href="/registro">¿No tienes una cuenta? Regístrate</a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
