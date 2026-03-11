import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import axios from "axios";
import { ErrorMessage } from "../components/ErrorMessage";
import type { LoginFormValues, LoginResponse } from "../types";
import api from "../config/axios";

export default function LoginViews() {
  const defaultValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  const handleLogin = async (formData: LoginFormValues) => {
    try {
      const { data } = await api.post<LoginResponse>("/auth/login", formData);
      localStorage.setItem("AUTH_TOKEN", data.token);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.msg ?? "Error al iniciar sesion");
      }
    }
  };

  return (
    <>
      <div>
        <h1 className="text-4xl text-white font-bold">Iniciar Sesión</h1>

        <form
          onSubmit={handleSubmit(handleLogin)}
          className="bg-slate-600 px-5 py-20 rounded-lg space-y-10 mt-10"
          noValidate
        >
          <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="email" className="text-2xl text-white">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email de Registro"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
              {...register("email", {
                required: "El Email es obligatorio",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "E-mail no válido",
                },
              })}
            />
            {errors.email && (
              <ErrorMessage>{errors.email.message}</ErrorMessage>
            )}
          </div>
          <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="password" className="text-2xl text-white">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Password de Registro"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
              {...register("password", {
                required: "El Password es obligatorio",
              })}
            />
            {errors.password && (
              <ErrorMessage>{errors.password.message}</ErrorMessage>
            )}
          </div>

          <input
            type="submit"
            className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
            value="Iniciar Sesión"
          />
        </form>

        <nav className="mt-10">
          <Link
            to="/auth/register"
            className="text-white text-center text-lg block"
          >
            No tienes cuenta? Registrate aqui
          </Link>
        </nav>
      </div>
    </>
  );
}
