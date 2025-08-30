import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

//crear un registro en un formulario con los atributos para nombre, correo y contrasena
const RegisterUser = () => {
    const [nombre, setNombre] = useState<string>("");
    const [correo, setCorreo] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [error, setError] = useState<string>("");
    const navegar = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { nombre, correo, contrasena };

        await toast.promise(
            (async () => {
                const res = await fetch("http://localhost:3077/api/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });

                if (!res.ok) {
                    // intenta leer el error del backend
                    let msg = "Error al registrar usuario";
                    try {
                        const data = await res.json();
                        msg = data?.message || msg;
                    } catch (e) {
                        console.error("Error al parsear la respuesta del servidor:", e);
                    }
                    throw new Error(msg);
                }

                // opcional: si tu API devuelve JSON úsalo aquí
                const data = await res.json();

                return data;
            })(),
            {
                pending: "Creando cuenta…",
                success: "✅ Registro exitoso",
                error: {
                    render({ data }: any) {
                        // data es el Error lanzado arriba
                        return `❌ ${data?.message || "Error al registrar"}`;
                    },
                },
            }
        );

        // Espera breve para que el usuario vea el toast y luego navega
        setTimeout(() => {
            navegar("/inicio");
        }, 1200);
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h2 className="card-title text-center mb-4">Registrarse</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Nombre</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Correo electrónico</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={correo}
                                        onChange={(e) => setCorreo(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Contraseña</label>
                                    <input
                                        type="password"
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
                                    Registrarse
                                </button>
                                <div className="mt-3">
                                    <a href="/login">¿Ya tienes una cuenta? Inicia sesión</a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterUser;
