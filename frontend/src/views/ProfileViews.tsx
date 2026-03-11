import { useForm } from "react-hook-form";
import { ErrorMessage } from "../components/ErrorMessage";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { ProfileFormValues, User } from "../types";
import { updateProfile, uploadImage } from "../api/DevTreeAPI";
import { toast } from "sonner";
import axios from "axios";

export default function ProfileViews() {
  const queryClient = useQueryClient();
  const data: User = queryClient.getQueryData(["user"])!;

  //console.log(data);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    defaultValues: { handle: data.handle, description: data.description },
  });

  const updateProfileMutation = useMutation({
    mutationFn: updateProfile,
    onError(error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.msg ?? "Error al actualizar el perfil",
        );
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      toast.success("Perfil actualizado correctamente");
    },
  });

  const uploadImageMutation = useMutation({
    mutationFn: uploadImage,
    onError(error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.msg ?? "Error al subir la imagen");
      }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], (prevData: User) => {
        return {
          ...prevData,
          image: data.image,
        };
      });
      toast.success("Imagen subida correctamente");
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      uploadImageMutation.mutate(e.target.files[0]);
    }
  };

  const handleSubmitProfileForm = (formData: ProfileFormValues) => {
    updateProfileMutation.mutate(formData);
  };

  return (
    <form
      className="bg-slate-600 p-10 rounded-lg space-y-5"
      onSubmit={handleSubmit(handleSubmitProfileForm)}
    >
      <legend className="text-2xl text-white text-center">
        Editar Información
      </legend>
      <div className="grid grid-cols-1 gap-2">
        <label htmlFor="handle" className="text-white">
          Handle:
        </label>
        <input
          type="text"
          className="border-none bg-slate-100 rounded-lg p-2"
          placeholder="handle o Nombre de Usuario"
          {...register("handle", {
            required: "El handle es obligatorio",
            minLength: {
              value: 3,
              message: "El handle debe tener al menos 3 caracteres",
            },
          })}
        />
        {errors.handle && <ErrorMessage>{errors.handle.message}</ErrorMessage>}
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label htmlFor="description" className="text-white">
          Descripción:
        </label>
        <textarea
          className="border-none bg-slate-100 rounded-lg p-2"
          placeholder="Tu Descripción"
          {...register("description", {
            required: "la description es obligatoria",
            minLength: {
              value: 6,
              message: "la description debe tener al menos 6 caracteres",
            },
          })}
        />
        {errors.description && (
          <ErrorMessage>{errors.description.message}</ErrorMessage>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label htmlFor="handle" className="text-white">
          Imagen:
        </label>
        <input
          id="image"
          type="file"
          name="handle"
          className="border-none bg-slate-100 rounded-lg p-2"
          accept="image/*"
          onChange={handleChange}
        />
      </div>

      <input
        type="submit"
        className="bg-cyan-400 p-2 text-lg w-full uppercase text-white rounded-lg font-bold cursor-pointer"
        value="Guardar Cambios"
      />
    </form>
  );
}
